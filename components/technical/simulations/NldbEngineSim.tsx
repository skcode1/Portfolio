"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  MetricCard,
  SimulationShell,
  ToggleGroup,
  type SimLogEntry,
  type SimNode,
} from "./SimulationShell";

const NODES: SimNode[] = [
  { id: "llm", label: "LLM Proposal", sublabel: "Untrusted SQL", layer: "ai" },
  { id: "regex", label: "Regex Guardrail", sublabel: "Deny keywords", layer: "security" },
  { id: "ast", label: "AST Validator", sublabel: "Structural check", layer: "security" },
  { id: "snapshot", label: "Snapshot + SHA-256", sublabel: "hash_v1 (lock-free)", layer: "data" },
  { id: "hitl", label: "Human Approval", sublabel: "Out-of-band review", layer: "client" },
  { id: "rehash", label: "Re-read & Re-hash", sublabel: "Compare hash_v2", layer: "security" },
  { id: "outcome", label: "Commit / Reject", sublabel: "Match or 409 Stale", layer: "application" },
];

export function NldbEngineSim() {
  const [sqlSafety, setSqlSafety] = useState<"safe" | "destructive">("safe");
  const [concurrentWrite, setConcurrentWrite] = useState<"clean" | "stale">("clean");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = useMemo<SimLogEntry[]>(() => {
    if (sqlSafety === "destructive") {
      return [
        {
          step: 1,
          label: "LLM Proposal",
          status: "warn",
          detail: 'Generated candidate: "DROP TABLE shipments; --"',
        },
        {
          step: 2,
          label: "Regex Guardrail",
          status: "error",
          detail: "BLOCKED before DB touch: matched forbidden DDL pattern (DROP TABLE).",
        },
      ];
    }

    return [
      {
        step: 1,
        label: "LLM Proposal",
        status: "info",
        detail: 'Generated candidate: "SELECT id, status FROM orders WHERE sla_risk > 0.7;"',
      },
      {
        step: 2,
        label: "Regex Guardrail",
        status: "ok",
        detail: "Passed deny-keyword scan (no DROP, TRUNCATE, ALTER, or stacked queries).",
      },
      {
        step: 3,
        label: "AST Validator",
        status: "ok",
        detail: "Parsed SQL AST; confirmed allowlisted read-only SELECT on permitted table.",
      },
      {
        step: 4,
        label: "Snapshot + SHA-256",
        status: "ok",
        detail: "Captured snapshot v1 (no DB lock held). hash_v1 = 9f84c2…e10b.",
      },
      {
        step: 5,
        label: "Human Approval",
        status: "info",
        detail:
          concurrentWrite === "stale"
            ? "Reviewer approved after 42s. (Note: concurrent writer mutated row during review!)"
            : "Reviewer approved plan with hash_v1 = 9f84c2…e10b.",
      },
      {
        step: 6,
        label: "Re-read & Re-hash",
        status: concurrentWrite === "stale" ? "error" : "ok",
        detail:
          concurrentWrite === "stale"
            ? "hash_v2 = 31a0d7…88c4 != hash_v1! Snapshot changed while waiting for HITL approval."
            : "hash_v2 = 9f84c2…e10b == hash_v1. Snapshot unchanged.",
      },
      {
        step: 7,
        label: "Commit / Reject",
        status: concurrentWrite === "stale" ? "error" : "ok",
        detail:
          concurrentWrite === "stale"
            ? "409 STALE_SNAPSHOT: Aborted execution cleanly and forced fresh re-review."
            : "200 OK: Executed approved query cleanly.",
      },
    ];
  }, [sqlSafety, concurrentWrite]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(-1);
  }, []);

  const stepForward = useCallback(() => {
    setStepIndex((prev) => {
      if (prev >= steps.length - 1) {
        setIsPlaying(false);
        return prev;
      }
      return prev + 1;
    });
  }, [steps.length]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(stepForward, 820);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, steps.length, stepForward]);

  const togglePlay = () => {
    if (stepIndex >= steps.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  return (
    <SimulationShell
      title="NLDB Engine Guardrails & Optimistic HITL Simulator"
      subtitle="Test destructive SQL blocking and concurrent writes arriving before human approval."
      controls={
        <>
          <ToggleGroup
            label="SQL Safety"
            value={sqlSafety}
            onChange={(v) => {
              setSqlSafety(v);
              reset();
            }}
            options={[
              { value: "safe", label: "Safe SELECT" },
              { value: "destructive", label: "Destructive DROP" },
            ]}
          />
          <ToggleGroup
            label="Concurrent Write"
            value={concurrentWrite}
            onChange={(v) => {
              setConcurrentWrite(v);
              reset();
            }}
            options={[
              { value: "clean", label: "Clean" },
              { value: "stale", label: "Stale Hash Mismatch" },
            ]}
          />
        </>
      }
      banner={
        <div className="rounded-[8px] border border-[#D97706]/40 bg-[#D97706]/10 px-3 py-2 font-mono text-[11px] text-[#D97706] dark:border-[#FBBF24]/40 dark:bg-[#FBBF24]/10 dark:text-[#FBBF24]">
          TOCTOU Correctness Note: Re-read + re-hash removes long DB locks during human think time, but a narrow TOCTOU race window remains between re-read and write unless guarded by a DB-level CAS version predicate.
        </div>
      }
      metrics={
        <>
          <MetricCard
            label="Guardrail Result"
            value={sqlSafety === "safe" ? "PASS" : "BLOCKED"}
            tone={sqlSafety === "safe" ? "good" : "bad"}
          />
          <MetricCard label="hash_v1" value={sqlSafety === "safe" ? "9f84c2…e10b" : "—"} />
          <MetricCard
            label="hash_v2"
            value={
              sqlSafety === "destructive"
                ? "—"
                : concurrentWrite === "stale"
                  ? "31a0d7…88c4"
                  : "9f84c2…e10b"
            }
            tone={concurrentWrite === "stale" && sqlSafety === "safe" ? "bad" : "neutral"}
          />
          <MetricCard
            label="HITL Outcome"
            value={
              sqlSafety === "destructive"
                ? "ABORTED"
                : concurrentWrite === "stale"
                  ? "409 STALE"
                  : "200 OK"
            }
            tone={sqlSafety === "safe" && concurrentWrite === "clean" ? "good" : "bad"}
          />
        </>
      }
      nodes={NODES}
      activeNodeId={stepIndex >= 0 ? NODES[stepIndex]?.id ?? null : null}
      visitedIds={stepIndex >= 0 ? NODES.slice(0, stepIndex + 1).map((n) => n.id) : []}
      errorNodeId={
        sqlSafety === "destructive"
          ? "regex"
          : concurrentWrite === "stale"
            ? "rehash"
            : null
      }
      isPlaying={isPlaying}
      onTogglePlay={togglePlay}
      onStep={stepForward}
      onReset={reset}
      canStep={stepIndex < steps.length - 1}
      logs={stepIndex >= 0 ? steps.slice(0, stepIndex + 1) : []}
      stepIndex={stepIndex}
      totalSteps={steps.length}
    />
  );
}

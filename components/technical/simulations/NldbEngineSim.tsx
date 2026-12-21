"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MetricCard, ToggleGroup } from "./SimulationShell";
import {
  IsoSlab,
  IsometricStage,
  type InspectorItem,
  type IsoLogEntry,
  type SimSpeed,
} from "./IsometricStage";

export function NldbEngineSim() {
  const [sqlSafety, setSqlSafety] = useState<"safe" | "destructive">("safe");
  const [concurrentWrite, setConcurrentWrite] = useState<"clean" | "stale">("clean");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const [selectedId, setSelectedId] = useState<string>("shields");

  const inspectorMap = useMemo<Record<string, InspectorItem>>(
    () => ({
      llm: {
        id: "llm",
        label: "LLM SQL Proposer Slab",
        layer: "ai",
        payload:
          sqlSafety === "destructive"
            ? `"DROP TABLE shipments; --"`
            : `"SELECT id, status FROM orders WHERE sla_risk > 0.7;"`,
        latency: "310 ms",
        stateChange: "Emitted untrusted SQL candidate",
        invariant: "All LLM output is untrusted until cleared by Regex + AST",
      },
      shields: {
        id: "shields",
        label: "Stacked Regex + AST Shield Planes",
        layer: "security",
        payload:
          sqlSafety === "destructive"
            ? `{ blocked: true, rule: "FORBIDDEN_DDL_DROP" }`
            : `{ regex: "PASS", ast: "READ_ONLY_SELECT" }`,
        latency: "3 ms",
        stateChange: sqlSafety === "destructive" ? "SHATTERED on AST/Regex shield" : "Cleared structural allowlist",
        invariant: "Destructive statements never reach the database driver",
        tone: sqlSafety === "destructive" ? "error" : "ok",
      },
      crystal: {
        id: "crystal",
        label: "SHA-256 Fingerprint Crystal (HITL)",
        layer: "data",
        payload:
          concurrentWrite === "stale"
            ? `{ hash_v1: "9f84c2…e10b", hash_v2: "31a0d7…88c4", match: false }`
            : `{ hash_v1: "9f84c2…e10b", hash_v2: "9f84c2…e10b", match: true }`,
        latency: "6 ms",
        stateChange:
          concurrentWrite === "stale"
            ? "409 STALE_SNAPSHOT — approval rejected"
            : "200 OK — snapshot unchanged, executed",
        invariant:
          "TOCTOU Note: micro-window exists between re-read & write without DB CAS version predicate",
        tone: concurrentWrite === "stale" ? "error" : "ok",
      },
    }),
    [sqlSafety, concurrentWrite]
  );

  const logs = useMemo<IsoLogEntry[]>(() => {
    if (sqlSafety === "destructive") {
      return [
        {
          step: 1,
          label: "LLM Proposal",
          layer: "ai",
          status: "warn",
          detail: 'Candidate SQL: "DROP TABLE shipments; --"',
        },
        {
          step: 2,
          label: "Regex + AST Shield",
          layer: "security",
          status: "error",
          detail: "BLOCKED & shattered at red shield before touching database.",
        },
      ];
    }
    return [
      {
        step: 1,
        label: "LLM Proposal",
        layer: "ai",
        status: "info",
        detail: "Emitted candidate SELECT query for review.",
      },
      {
        step: 2,
        label: "Regex + AST Shield",
        layer: "security",
        status: "ok",
        detail: "Passed deny-keyword regex + structural AST allowlist.",
      },
      {
        step: 3,
        label: "SHA-256 Crystal v1",
        layer: "data",
        status: "ok",
        detail: "Captured lock-free snapshot v1 (hash_v1 = 9f84c2…e10b). Sent for HITL approval.",
      },
      {
        step: 4,
        label: "Re-read & Verify v2",
        layer: "security",
        status: concurrentWrite === "stale" ? "error" : "ok",
        detail:
          concurrentWrite === "stale"
            ? "Concurrent write mutated row -> hash_v2 mismatch! 409 STALE_SNAPSHOT rejected."
            : "hash_v2 == hash_v1 -> 200 OK executed cleanly.",
      },
    ];
  }, [sqlSafety, concurrentWrite]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(-1);
  }, []);

  const stepForward = useCallback(() => {
    setStepIndex((prev) => {
      if (prev >= logs.length - 1) {
        setIsPlaying(false);
        return prev;
      }
      return prev + 1;
    });
  }, [logs.length]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= logs.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(stepForward, Math.round(980 / speed));
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, logs.length, speed, stepForward]);

  const togglePlay = () => {
    if (stepIndex >= logs.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const activeKey =
    stepIndex === 0
      ? "llm"
      : stepIndex === 1
        ? "shields"
        : stepIndex >= 2
          ? "crystal"
          : selectedId;

  return (
    <IsometricStage
      title="06 · NLDB Engine — Cryptographic State-Lock Vault"
      subtitle="Stacked Regex + AST shield planes and a glowing SHA-256 crystal verifying lock-free HITL approvals."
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
              { value: "clean", label: "Clean State" },
              { value: "stale", label: "Stale Hash Mismatch" },
            ]}
          />
        </>
      }
      metrics={
        <>
          <MetricCard
            label="Shield Gate"
            value={sqlSafety === "safe" ? "PASS" : "SHATTERED"}
            tone={sqlSafety === "safe" ? "good" : "bad"}
          />
          <MetricCard label="hash_v1" value={sqlSafety === "safe" ? "9f84c2…e10b" : "—"} />
          <MetricCard
            label="hash_v2"
            value={sqlSafety === "destructive" ? "—" : concurrentWrite === "stale" ? "31a0d7…88c4" : "9f84c2…e10b"}
            tone={concurrentWrite === "stale" && sqlSafety === "safe" ? "bad" : "neutral"}
          />
          <MetricCard
            label="Outcome"
            value={sqlSafety === "destructive" ? "BLOCKED" : concurrentWrite === "stale" ? "409 STALE" : "200 OK"}
            tone={sqlSafety === "safe" && concurrentWrite === "clean" ? "good" : "bad"}
          />
        </>
      }
      stepIndex={stepIndex}
      totalSteps={logs.length}
      isPlaying={isPlaying}
      speed={speed}
      onSpeedChange={setSpeed}
      onTogglePlay={togglePlay}
      onStep={stepForward}
      onReset={reset}
      canStep={stepIndex < logs.length - 1}
      inspectedItem={inspectorMap[activeKey] ?? inspectorMap.crystal}
      logs={stepIndex >= 0 ? logs.slice(0, stepIndex + 1) : []}
    >
      {({ zOffset, reducedMotion }) => (
        <div className="flex flex-col gap-3.5" style={{ transformStyle: "preserve-3d" }}>
          <IsoSlab
            label="LLM SQL Proposer"
            sublabel={sqlSafety === "destructive" ? "DROP TABLE" : "SELECT"}
            layer="ai"
            z={zOffset(54)}
            active={stepIndex === 0}
            onInspect={() => setSelectedId("llm")}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" style={{ transformStyle: "preserve-3d" }}>
            <IsoSlab
              label="Regex Shield Plane"
              sublabel={sqlSafety === "destructive" ? "BLOCKED" : "PASS"}
              layer="security"
              z={zOffset(34)}
              active={stepIndex === 1}
              tone={sqlSafety === "destructive" && stepIndex >= 1 ? "error" : "ok"}
              onInspect={() => setSelectedId("shields")}
            />
            <IsoSlab
              label="SQL AST Shield Plane"
              sublabel={sqlSafety === "destructive" ? "REJECTED" : "ALLOWLIST"}
              layer="security"
              z={zOffset(28)}
              active={stepIndex === 1}
              tone={sqlSafety === "destructive" && stepIndex >= 1 ? "error" : "ok"}
              onInspect={() => setSelectedId("shields")}
            />
          </div>

          <IsoSlab
            label="Database Vault & SHA-256 Fingerprint Crystal"
            sublabel={concurrentWrite === "stale" ? "MUTATED MID-FLIGHT" : "SNAPSHOT LOCK-FREE"}
            layer="data"
            z={zOffset(8)}
            active={stepIndex >= 2}
            tone={concurrentWrite === "stale" && stepIndex >= 3 ? "error" : stepIndex >= 3 ? "ok" : undefined}
            onInspect={() => setSelectedId("crystal")}
          >
            <div className="mt-2.5 flex items-center gap-3">
              <motion.div
                animate={!reducedMotion && stepIndex >= 2 ? { rotate: 45, scale: [1, 1.08, 1] } : { rotate: 45 }}
                transition={{ duration: 0.6 }}
                className={`h-6 w-6 rounded-[4px] border-2 ${
                  concurrentWrite === "stale" && stepIndex >= 3
                    ? "border-[#DC2626] bg-[#DC2626]/25"
                    : "border-[#0D9488] bg-[#0D9488]/25"
                }`}
              />
              <span className="font-mono text-[10px] text-[var(--muted)]">
                {concurrentWrite === "stale"
                  ? "v1 (9f84c2) ≠ v2 (31a0d7) — TOCTOU race caught before commit"
                  : "v1 (9f84c2) == v2 (9f84c2) — safe to execute"}
              </span>
            </div>
          </IsoSlab>
        </div>
      )}
    </IsometricStage>
  );
}

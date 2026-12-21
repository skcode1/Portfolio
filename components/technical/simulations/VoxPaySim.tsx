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
  { id: "voice", label: "Voice Intent", sublabel: "Prepare only", layer: "client" },
  { id: "prepare", label: "Prepare Draft", sublabel: "Expiring intent_id", layer: "application" },
  { id: "mfa", label: "PIN / MFA Gate", sublabel: "Non-voice factor", layer: "security" },
  { id: "idem", label: "Idempotency Key", sublabel: "Replay guard", layer: "data" },
  { id: "execute", label: "Execute Transfer", sublabel: "Mock / Sandbox", layer: "external" },
  { id: "webhook", label: "Signed Webhook", sublabel: "HMAC reconcile", layer: "security" },
  { id: "ledger", label: "Audit Ledger", sublabel: "Terminal state", layer: "data" },
];

export function VoxPaySim() {
  const [providerMode, setProviderMode] = useState<"mock" | "sandbox">("sandbox");
  const [authMode, setAuthMode] = useState<"mfa" | "voice-only">("mfa");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = useMemo<SimLogEntry[]>(() => {
    const start: SimLogEntry[] = [
      {
        step: 1,
        label: "Voice Intent",
        status: "info",
        detail: 'Captured transcript: "Send 25 USD to Alex." (untrusted trigger).',
      },
      {
        step: 2,
        label: "Prepare Draft",
        status: "ok",
        detail: "Created expiring DRAFT intent_id=vx_9042; balances untouched.",
      },
    ];

    if (authMode === "voice-only") {
      return [
        ...start,
        {
          step: 3,
          label: "PIN / MFA Gate",
          status: "error",
          detail: "BLOCKED (403 AUTH_FACTOR_REQUIRED): Voice alone cannot authorize payment execution.",
        },
      ];
    }

    return [
      ...start,
      {
        step: 3,
        label: "PIN / MFA Gate",
        status: "ok",
        detail: "Verified out-of-band PIN/MFA step-up token on trusted device.",
      },
      {
        step: 4,
        label: "Idempotency Key",
        status: "ok",
        detail: "Recorded unique Idempotency-Key=idem_7a1c3f to prevent double-charge on retry.",
      },
      {
        step: 5,
        label: "Execute Transfer",
        status: "info",
        detail:
          providerMode === "mock"
            ? "Simulated transfer in isolated Mock Mode (no external funds)."
            : "Submitted transfer to PayPal Sandbox API (non-production).",
      },
      {
        step: 6,
        label: "Signed Webhook",
        status: "ok",
        detail: "Verified provider webhook signature for PAYMENT.COMPLETED.",
      },
      {
        step: 7,
        label: "Audit Ledger",
        status: "ok",
        detail: "Reconciled status DRAFT -> SETTLED with immutable factor audit trail.",
      },
    ];
  }, [authMode, providerMode]);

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
      title="VoxPay Safe Payment Boundary Simulator"
      subtitle="Verify that voice can prepare a draft intent but is structurally blocked from executing without PIN/MFA."
      controls={
        <>
          <ToggleGroup
            label="Mode"
            value={providerMode}
            onChange={(v) => {
              setProviderMode(v);
              reset();
            }}
            options={[
              { value: "mock", label: "Mock Mode" },
              { value: "sandbox", label: "PayPal Sandbox" },
            ]}
          />
          <ToggleGroup
            label="Authorization"
            value={authMode}
            onChange={(v) => {
              setAuthMode(v);
              reset();
            }}
            options={[
              { value: "mfa", label: "PIN / MFA Confirmed" },
              { value: "voice-only", label: "Voice-Only Blocked" },
            ]}
          />
        </>
      }
      banner={
        authMode === "voice-only" ? (
          <div className="rounded-[8px] border border-[#DC2626]/40 bg-[#DC2626]/10 px-3 py-2 font-mono text-[11px] text-[#DC2626] dark:border-[#F87171]/40 dark:bg-[#F87171]/10 dark:text-[#F87171]">
            Security Gate Active: Voice alone cannot authorize execution. Phase 2 requires PIN/MFA proof.
          </div>
        ) : undefined
      }
      metrics={
        <>
          <MetricCard
            label="Environment"
            value={providerMode === "mock" ? "Mock Mode" : "PayPal Sandbox"}
          />
          <MetricCard
            label="Auth Outcome"
            value={authMode === "mfa" ? "ALLOWED" : "403 BLOCKED"}
            tone={authMode === "mfa" ? "good" : "bad"}
          />
          <MetricCard label="Idempotency" value="idem_7a1c3f" />
          <MetricCard
            label="Webhook"
            value={authMode === "mfa" ? "Signature Valid" : "Not Triggered"}
            tone={authMode === "mfa" ? "good" : "neutral"}
          />
        </>
      }
      nodes={NODES}
      activeNodeId={stepIndex >= 0 ? NODES[stepIndex]?.id ?? null : null}
      visitedIds={stepIndex >= 0 ? NODES.slice(0, stepIndex + 1).map((n) => n.id) : []}
      errorNodeId={authMode === "voice-only" ? "mfa" : null}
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

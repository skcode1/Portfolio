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

export function VoxPaySim() {
  const [providerMode, setProviderMode] = useState<"mock" | "sandbox">("sandbox");
  const [authMode, setAuthMode] = useState<"mfa" | "voice-only">("mfa");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const [selectedId, setSelectedId] = useState<string>("airlock");

  const blocked = authMode === "voice-only";

  const inspectorMap = useMemo<Record<string, InspectorItem>>(
    () => ({
      voice: {
        id: "voice",
        label: "Browser Web Speech Plane",
        layer: "client",
        payload: `{ transcript: "Send $25 to Alex", phase: "PREPARE" }`,
        latency: "42 ms",
        stateChange: "Parsed -> DRAFT intent_id=vx_9042",
        invariant: "Voice input can ONLY prepare drafts, never execute",
      },
      airlock: {
        id: "airlock",
        label: "Red PIN / MFA Security Airlock",
        layer: "security",
        payload: blocked
          ? `{ error: "403 AUTH_FACTOR_REQUIRED", reason: "voice_only" }`
          : `{ factor: "PIN+MFA", token: "verified_step_up", idempotency: "idem_7a1c" }`,
        latency: blocked ? "2 ms (REJECTED)" : "180 ms",
        stateChange: blocked ? "AIRLOCK SEALED — execution halted" : "AIRLOCK OPENED",
        invariant: "Non-voice factor is structurally mandatory",
        tone: blocked ? "error" : "ok",
      },
      provider: {
        id: "provider",
        label: providerMode === "mock" ? "Local Mock Provider" : "PayPal Sandbox (External)",
        layer: "external",
        payload: `{ mode: "${providerMode}", webhook: "PAYMENT.COMPLETED", sig: "VALID" }`,
        latency: providerMode === "mock" ? "10 ms" : "340 ms",
        stateChange: "Signed webhook returned for reconciliation",
        invariant: "Webhook HMAC signature verified before ledger update",
      },
      ledger: {
        id: "ledger",
        label: "SQLite Payment & Audit Ledger",
        layer: "data",
        payload: `{ intent: "vx_9042", status: "SETTLED", idempotencyKey: "idem_7a1c" }`,
        latency: "8 ms",
        stateChange: "DRAFT -> SETTLED (append-only audit)",
        invariant: "Idempotency key guarantees zero double-charge",
      },
    }),
    [blocked, providerMode]
  );

  const logs = useMemo<IsoLogEntry[]>(() => {
    const start: IsoLogEntry[] = [
      {
        step: 1,
        label: "Web Speech",
        layer: "client",
        status: "info",
        detail: 'Transcript captured: "Send $25 to Alex." Created expiring DRAFT intent.',
      },
      {
        step: 2,
        label: "PIN / MFA Airlock",
        layer: "security",
        status: blocked ? "error" : "ok",
        detail: blocked
          ? "BLOCKED (403): Voice-only packet halted at red security airlock."
          : "PIN/MFA verified -> airlock opened with unique idempotency key.",
      },
    ];
    if (blocked) return start;
    return [
      ...start,
      {
        step: 3,
        label: providerMode === "mock" ? "Mock Execute" : "PayPal Sandbox",
        layer: "external",
        status: "info",
        detail:
          providerMode === "mock"
            ? "Simulated settlement in isolated Mock Mode."
            : "Dispatched to PayPal Sandbox; signed webhook returned.",
      },
      {
        step: 4,
        label: "SQLite Ledger",
        layer: "data",
        status: "ok",
        detail: "Webhook signature verified; ledger reconciled DRAFT -> SETTLED.",
      },
    ];
  }, [blocked, providerMode]);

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
      ? "voice"
      : stepIndex === 1
        ? "airlock"
        : stepIndex === 2
          ? "provider"
          : stepIndex === 3
            ? "ledger"
            : selectedId;

  return (
    <IsometricStage
      title="04 · VoxPay — 3D Multi-Gate Security Airlock"
      subtitle="Voice transcript packets physically stop at the red PIN/MFA airlock before reaching execution."
      controls={
        <>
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
        </>
      }
      banner={
        blocked ? (
          <div className="rounded-[8px] border border-[#DC2626]/40 bg-[#DC2626]/10 px-3 py-2 font-mono text-[11px] text-[#DC2626] dark:border-[#F87171]/40 dark:bg-[#F87171]/10 dark:text-[#F87171]">
            Airlock Sealed: Voice alone cannot trigger fund transfers. Provide PIN/MFA to open execution gate.
          </div>
        ) : undefined
      }
      metrics={
        <>
          <MetricCard
            label="Airlock State"
            value={blocked ? "SEALED" : "OPEN"}
            tone={blocked ? "bad" : "good"}
          />
          <MetricCard
            label="Provider"
            value={providerMode === "mock" ? "Mock Mode" : "PayPal Sandbox"}
          />
          <MetricCard label="Idempotency" value="idem_7a1c" />
          <MetricCard
            label="Ledger"
            value={stepIndex === 3 && !blocked ? "SETTLED" : "DRAFT"}
            tone={stepIndex === 3 && !blocked ? "good" : "neutral"}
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
      inspectedItem={inspectorMap[activeKey] ?? inspectorMap.airlock}
      logs={stepIndex >= 0 ? logs.slice(0, stepIndex + 1) : []}
    >
      {({ zOffset, reducedMotion }) => (
        <div
          className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Left: Voice / Prepare Plane */}
          <IsoSlab
            label="Web Speech -> Flask Prepare"
            sublabel="DRAFT ONLY"
            layer="client"
            z={zOffset(30)}
            active={stepIndex === 0}
            onInspect={() => setSelectedId("voice")}
          >
            <div className="mt-2 font-mono text-[9.5px] text-[var(--muted)]">
              &quot;Send $25 to Alex&quot;
            </div>
            {stepIndex >= 0 && !reducedMotion && (
              <motion.div
                initial={{ x: 0, opacity: 0.9 }}
                animate={{ x: blocked && stepIndex >= 1 ? 38 : 68 }}
                transition={{ duration: 0.45 }}
                className="mt-2 inline-block rounded-full bg-[#2563EB] px-2 py-0.5 font-mono text-[9px] text-white"
              >
                intent vx_9042
              </motion.div>
            )}
          </IsoSlab>

          {/* Center: Red 3D Airlock Wall */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setSelectedId("airlock")}
            onMouseEnter={() => setSelectedId("airlock")}
            className={`flex min-w-[116px] cursor-pointer flex-col items-center justify-center rounded-[10px] border-2 px-3 py-3 text-center transition-all ${
              blocked
                ? "border-[#DC2626] bg-[#DC2626]/15 text-[#DC2626] dark:border-[#F87171] dark:text-[#F87171]"
                : "border-[#0D9488] bg-[#0D9488]/15 text-[#0D9488] dark:border-[#2DD4BF] dark:text-[#2DD4BF]"
            }`}
            style={{ transform: `translateZ(${zOffset(48)}px)` }}
          >
            <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.1em]">
              {blocked ? "GATE LOCKED" : "GATE OPEN"}
            </span>
            <span className="mt-1 font-sans text-xs font-semibold">
              PIN / MFA Airlock
            </span>
          </div>

          {/* Right: External Provider + SQLite Ledger */}
          <div className="flex flex-col gap-2.5" style={{ transformStyle: "preserve-3d" }}>
            <IsoSlab
              label={providerMode === "mock" ? "Mock Payment Engine" : "PayPal Sandbox"}
              sublabel={stepIndex >= 2 && !blocked ? "WEBHOOK SENT" : "STANDBY"}
              layer="external"
              z={zOffset(32)}
              active={stepIndex === 2 && !blocked}
              onInspect={() => setSelectedId("provider")}
            />
            <IsoSlab
              label="SQLite Audit Ledger"
              sublabel={stepIndex === 3 && !blocked ? "SETTLED" : "DRAFT"}
              layer="data"
              z={zOffset(10)}
              active={stepIndex === 3 && !blocked}
              tone={stepIndex === 3 && !blocked ? "ok" : undefined}
              onInspect={() => setSelectedId("ledger")}
            />
          </div>
        </div>
      )}
    </IsometricStage>
  );
}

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

type PortalRole = "ADMIN" | "OPERATOR" | "CUSTOMER" | "PUBLIC_RECEIVER";
type AuthPath = "mfa" | "oauth2" | "reuse";
type OsrmStatus = "healthy" | "open";
type DispatchPath = "pod" | "rto";

function seededMonteCarlo(seed: number, isFallback: boolean) {
  let state = (Math.floor(seed) || 1) >>> 0;
  const rand = () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const base = isFallback ? 52 : 38;
  const spread = isFallback ? 36 : 22;
  const samples = Array.from({ length: 200 }, () => Math.round(base + ((rand() + rand()) / 2) * spread)).sort((a, b) => a - b);
  return {
    p50: samples[100],
    p85: samples[170],
    p95: samples[190],
  };
}

export function VirexLogiHardenedSim() {
  const [role, setRole] = useState<PortalRole>("OPERATOR");
  const [authPath, setAuthPath] = useState<AuthPath>("mfa");
  const [osrm, setOsrm] = useState<OsrmStatus>("healthy");
  const [dispatchPath, setDispatchPath] = useState<DispatchPath>("pod");
  const [seed, setSeed] = useState<number>(42);
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const [selectedId, setSelectedId] = useState<string>("auth");

  const eta = useMemo(() => seededMonteCarlo(seed, osrm === "open"), [seed, osrm]);
  const correlationId = useMemo(
    () => `vl-${role.slice(0, 3).toLowerCase()}-${Math.abs(seed * 2654435761).toString(16).slice(0, 6).padStart(6, "0")}`,
    [seed, role]
  );

  const isPrivileged = role === "ADMIN" || role === "OPERATOR";
  const oauthBlocked = authPath === "oauth2" && isPrivileged;
  const tokenRevoked = authPath === "reuse" && role !== "PUBLIC_RECEIVER";
  const blocked = oauthBlocked || tokenRevoked;

  const inspectorMap = useMemo<Record<string, InspectorItem>>(
    () => ({
      portal: {
        id: "portal",
        label: `4-Portal Deck (${role})`,
        layer: "client",
        payload: `{ role: "${role}", correlationId: "${correlationId}" }`,
        latency: "4 ms",
        stateChange: role === "PUBLIC_RECEIVER" ? "Zero-PII /track/:uuid route" : "Tenant-scoped portal request",
        invariant: "No cross-portal UI or data exposure",
      },
      auth: {
        id: "auth",
        label: "Auth / RBAC / BOLA Security Plane",
        layer: "security",
        payload: tokenRevoked
          ? `{ error: "TOKEN_FAMILY_REVOKED", status: 401 }`
          : oauthBlocked
            ? `{ error: "OAUTH2_AUTO_LINK_BLOCKED", role: "${role}" }`
            : `{ jwt: "HS256 kid/jti/tokenVersion", tenantScope: "orgId+ownerId" }`,
        latency: "7 ms",
        stateChange: blocked ? "REJECTED at security plane" : "Authorized & tenant-scoped",
        invariant: "Privileged roles require TOTP MFA; OAuth2 restricted to CUSTOMER",
        tone: blocked ? "error" : "ok",
      },
      ledger: {
        id: "ledger",
        label: "@Version Optimistic Ledger + ETA",
        layer: "data",
        payload: `{ dispatch: "${dispatchPath.toUpperCase()}", seed: ${seed}, p50: ${eta.p50}, p85: ${eta.p85}, p95: ${eta.p95} }`,
        latency: osrm === "open" ? "3 ms (fallback)" : "52 ms",
        stateChange: dispatchPath === "rto" ? "RTO_COMPLETED (reconciled)" : "DELIVERED (POD)",
        invariant: "Concurrent updates fail safely via JPA @Version",
        tone: osrm === "open" ? "warn" : "ok",
      },
      audit: {
        id: "audit",
        label: "HMAC/SHA-256 Append-Only Audit Chain",
        layer: "security",
        payload: `{ prevHash: "8c1e…f0a2", sig: "HMAC_SHA256", action: "${dispatchPath === "rto" ? "RTO_COMPLETED" : "DELIVERED_POD"}" }`,
        latency: "5 ms",
        stateChange: "New block chained cryptographically to prior hash",
        invariant: "Tampering any past row invalidates downstream HMAC signatures",
      },
    }),
    [role, correlationId, tokenRevoked, oauthBlocked, blocked, dispatchPath, seed, eta, osrm]
  );

  const logs = useMemo<IsoLogEntry[]>(() => {
    const base: IsoLogEntry[] = [
      {
        step: 1,
        label: `${role} Portal`,
        layer: "client",
        status: "info",
        timestamp: "21:43:01.104",
        detail: `Incoming request with X-Correlation-ID=${correlationId}.`,
      },
      {
        step: 2,
        label: "Auth / RBAC / BOLA",
        layer: "security",
        status: blocked ? "error" : "ok",
        timestamp: "21:43:01.118",
        detail: tokenRevoked
          ? "Refresh token reuse detected — entire SHA-256 family revoked."
          : oauthBlocked
            ? `Google OAuth2 blocked for ${role} — TOTP MFA required.`
            : "Verified JWT, MFA/OAuth2 rule, CSRF, and tenant BOLA scope.",
      },
    ];
    if (blocked) return base;
    return [
      ...base,
      {
        step: 3,
        label: "@Version + ETA",
        layer: osrm === "open" ? "ai" : "data",
        status: osrm === "open" ? "warn" : "ok",
        timestamp: "21:43:01.164",
        detail: `${dispatchPath.toUpperCase()} lock verified · seeded Monte Carlo (seed=${seed}): p50=${eta.p50}m · p85=${eta.p85}m · p95=${eta.p95}m.`,
      },
      {
        step: 4,
        label: "HMAC Audit Chain",
        layer: "security",
        status: "ok",
        timestamp: "21:43:01.179",
        detail: "Appended tamper-evident OperationalAuditHistory block + pushed STOMP / zero-PII view.",
      },
    ];
  }, [role, correlationId, blocked, tokenRevoked, oauthBlocked, osrm, dispatchPath, seed, eta]);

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
      ? "portal"
      : stepIndex === 1
        ? "auth"
        : stepIndex === 2
          ? "ledger"
          : stepIndex === 3
            ? "audit"
            : selectedId;

  return (
    <IsometricStage
      title="08 · VIREX LOGI (Hardened) — 4-Portal Deck & HMAC Audit Chain"
      subtitle="Multi-portal isometric deck over red Auth/RBAC/BOLA plane, @Version ledger, and chained HMAC blocks."
      logTitle={`Live Execution Log · ${correlationId}`}
      controls={
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-3">
            <ToggleGroup
              label="Portal"
              value={role}
              onChange={(v) => {
                setRole(v);
                reset();
              }}
              options={[
                { value: "ADMIN", label: "ADMIN" },
                { value: "OPERATOR", label: "OPERATOR" },
                { value: "CUSTOMER", label: "CUSTOMER" },
                { value: "PUBLIC_RECEIVER", label: "PUBLIC_RECEIVER" },
              ]}
            />
            <ToggleGroup
              label="OSRM"
              value={osrm}
              onChange={(v) => {
                setOsrm(v);
                reset();
              }}
              options={[
                { value: "healthy", label: "Healthy" },
                { value: "open", label: "Breaker Open" },
              ]}
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ToggleGroup
              label="Auth"
              value={authPath}
              onChange={(v) => {
                setAuthPath(v);
                reset();
              }}
              options={[
                { value: "mfa", label: "TOTP MFA" },
                { value: "oauth2", label: "Google OAuth2" },
                { value: "reuse", label: "Token Reuse" },
              ]}
            />
            <ToggleGroup
              label="Dispatch"
              value={dispatchPath}
              onChange={(v) => {
                setDispatchPath(v);
                reset();
              }}
              options={[
                { value: "pod", label: "POD" },
                { value: "rto", label: "RTO" },
              ]}
            />
            <label className="flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--muted)]">
              <span>SEED</span>
              <input
                type="number"
                min={1}
                max={999999}
                value={seed}
                onChange={(e) => {
                  setSeed(Number(e.target.value) || 1);
                  reset();
                }}
                className="w-20 rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg)]"
              />
            </label>
          </div>
        </div>
      }
      metrics={
        <>
          <MetricCard label="Correlation ID" value={correlationId} />
          <MetricCard label="Security" value={blocked ? "DENIED" : "VERIFIED"} tone={blocked ? "bad" : "good"} />
          <MetricCard label={`ETA (seed=${seed})`} value={blocked ? "—" : `${eta.p50}/${eta.p85}/${eta.p95}m`} />
          <MetricCard label="Outcome" value={blocked ? "401 / 403" : dispatchPath === "rto" ? "RTO_COMPLETED" : "DELIVERED"} tone={blocked ? "bad" : "good"} />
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
      inspectedItem={inspectorMap[activeKey] ?? inspectorMap.auth}
      logs={stepIndex >= 0 ? logs.slice(0, stepIndex + 1) : []}
    >
      {({ zOffset }) => (
        <div className="flex flex-col gap-3.5" style={{ transformStyle: "preserve-3d" }}>
          {/* 4-Portal Deck */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" style={{ transformStyle: "preserve-3d" }}>
            {(["ADMIN", "OPERATOR", "CUSTOMER", "PUBLIC_RECEIVER"] as PortalRole[]).map((p) => (
              <IsoSlab
                key={p}
                label={p === "PUBLIC_RECEIVER" ? "PUBLIC" : p}
                sublabel={p === "PUBLIC_RECEIVER" ? "zero-PII" : "portal"}
                layer="client"
                z={zOffset(role === p ? 56 : 42)}
                active={role === p && stepIndex >= 0}
                onInspect={() => {
                  setRole(p);
                  setSelectedId("portal");
                }}
              />
            ))}
          </div>

          {/* Red Security Plane */}
          <IsoSlab
            label="Auth / RBAC / BOLA Security Plane"
            sublabel={blocked ? "DENIED" : "PASS"}
            layer="security"
            z={zOffset(28)}
            active={stepIndex === 1}
            tone={blocked ? "error" : stepIndex >= 1 ? "ok" : undefined}
            onInspect={() => setSelectedId("auth")}
          />

          {/* Ledger + Audit Chain */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" style={{ transformStyle: "preserve-3d" }}>
            <IsoSlab
              label={`@Version Ledger · ETA (p50 ${eta.p50}m)`}
              sublabel={dispatchPath.toUpperCase()}
              layer="data"
              z={zOffset(12)}
              active={stepIndex === 2 && !blocked}
              onInspect={() => setSelectedId("ledger")}
            >
              <div className="mt-2 flex h-9 items-end gap-2">
                {[eta.p50, eta.p85, eta.p95].map((v, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: blocked ? "8%" : `${Math.min(100, v)}%` }}
                    className={`flex-1 rounded-t-[3px] ${osrm === "open" ? "bg-[#D97706]" : "bg-[#0D9488]"}`}
                  />
                ))}
              </div>
            </IsoSlab>

            <IsoSlab
              label="HMAC/SHA-256 Audit Chain"
              sublabel="APPEND-ONLY"
              layer="security"
              z={zOffset(6)}
              active={stepIndex === 3 && !blocked}
              tone={stepIndex === 3 && !blocked ? "ok" : undefined}
              onInspect={() => setSelectedId("audit")}
            >
              <div className="mt-2 flex items-center gap-1.5 font-mono text-[9px]">
                {["#1a8f", "#4c2d", stepIndex === 3 && !blocked ? "#9e7b" : "…"].map((h, i) => (
                  <span
                    key={i}
                    className={`rounded-[4px] border px-1.5 py-0.5 ${
                      i === 2 && stepIndex === 3 && !blocked
                        ? "border-[#0D9488] bg-[#0D9488]/20 text-[#0D9488] dark:text-[#2DD4BF]"
                        : "border-[var(--line-strong)] bg-[var(--bg)] text-[var(--muted)]"
                    }`}
                  >
                    {h}
                  </span>
                ))}
              </div>
            </IsoSlab>
          </div>
        </div>
      )}
    </IsometricStage>
  );
}

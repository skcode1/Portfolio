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
  { id: "order", label: "Order Validate", sublabel: "Spring Boot API", layer: "security" },
  { id: "stock", label: "Stock Reserve", sublabel: "MySQL tx", layer: "data" },
  { id: "osrm", label: "OSRM Routing", sublabel: "Circuit breaker", layer: "external" },
  { id: "mc", label: "Monte Carlo ETA", sublabel: "p50 / p85 / p95", layer: "ai" },
  { id: "streams", label: "Redis Streams", sublabel: "Telemetry ingest", layer: "data" },
  { id: "mysql", label: "MySQL Persist", sublabel: "Ledger + pings", layer: "data" },
  { id: "stomp", label: "STOMP WS Push", sublabel: "React + Leaflet", layer: "client" },
];

export function VirexLogiSim() {
  const [inventory, setInventory] = useState<"available" | "backorder">("available");
  const [osrm, setOsrm] = useState<"healthy" | "open">("healthy");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const etaP50 = osrm === "healthy" ? "42m" : "49m";
  const etaP85 = osrm === "healthy" ? "54m" : "68m";
  const etaP95 = osrm === "healthy" ? "63m" : "84m";

  const steps = useMemo<SimLogEntry[]>(() => {
    const base: SimLogEntry[] = [
      {
        step: 1,
        label: "Order Validate",
        status: "ok",
        detail: "Validated SKU payload, destination coordinates, and SLA tier.",
      },
      {
        step: 2,
        label: "Stock Reserve",
        status: inventory === "available" ? "ok" : "warn",
        detail:
          inventory === "available"
            ? "Committed atomic MySQL reservation (no oversell under concurrency)."
            : "Insufficient stock — order placed in BACKORDER queue; dispatch paused.",
      },
    ];

    if (inventory === "backorder") {
      return base;
    }

    return [
      ...base,
      {
        step: 3,
        label: "OSRM Routing",
        status: osrm === "healthy" ? "ok" : "warn",
        detail:
          osrm === "healthy"
            ? "OSRM returned 28.4 km road route, baseline 41 mins."
            : "Circuit Breaker OPEN — degraded gracefully to haversine + historical corridor speed.",
      },
      {
        step: 4,
        label: "Monte Carlo ETA",
        status: osrm === "healthy" ? "ok" : "warn",
        detail: `Sampled transit variance (N=1,000 runs): p50=${etaP50}, p85=${etaP85}, p95=${etaP95}.`,
      },
      {
        step: 5,
        label: "Redis Streams",
        status: "info",
        detail: "Ingested vehicle GPS telemetry ping via XADD into buffered stream.",
      },
      {
        step: 6,
        label: "MySQL Persist",
        status: "ok",
        detail: "Consumer worker persisted shipment state and telemetry coordinates.",
      },
      {
        step: 7,
        label: "STOMP WS Push",
        status: "ok",
        detail: "Broadcast live marker & ETA band over /topic/fleet to React + Leaflet UI.",
      },
    ];
  }, [inventory, osrm, etaP50, etaP85, etaP95]);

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
      title="VIREX LOGI Dispatch & Telemetry Simulator"
      subtitle="Test inventory backorders and OSRM circuit-breaker degradation with Monte Carlo ETA percentiles."
      controls={
        <>
          <ToggleGroup
            label="Inventory"
            value={inventory}
            onChange={(v) => {
              setInventory(v);
              reset();
            }}
            options={[
              { value: "available", label: "Available" },
              { value: "backorder", label: "Backorder" },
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
              { value: "open", label: "Circuit Breaker Open" },
            ]}
          />
        </>
      }
      metrics={
        <>
          <MetricCard
            label="Order State"
            value={inventory === "available" ? "DISPATCHED" : "BACKORDER"}
            tone={inventory === "available" ? "good" : "warn"}
          />
          <MetricCard label="ETA p50" value={inventory === "available" ? etaP50 : "—"} />
          <MetricCard
            label="ETA p85"
            value={inventory === "available" ? etaP85 : "—"}
            tone={osrm === "open" ? "warn" : "neutral"}
          />
          <MetricCard
            label="ETA p95"
            value={inventory === "available" ? etaP95 : "—"}
            tone={osrm === "open" ? "warn" : "neutral"}
          />
        </>
      }
      nodes={NODES}
      activeNodeId={stepIndex >= 0 ? NODES[stepIndex]?.id ?? null : null}
      visitedIds={stepIndex >= 0 ? NODES.slice(0, stepIndex + 1).map((n) => n.id) : []}
      warningNodeId={inventory === "backorder" ? "stock" : osrm === "open" ? "osrm" : null}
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

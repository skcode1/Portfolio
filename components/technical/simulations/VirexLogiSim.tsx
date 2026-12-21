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

export function VirexLogiSim() {
  const [inventory, setInventory] = useState<"available" | "backorder">("available");
  const [osrm, setOsrm] = useState<"healthy" | "open">("healthy");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const [selectedId, setSelectedId] = useState<string>("route");

  const p50 = osrm === "healthy" ? 42 : 49;
  const p85 = osrm === "healthy" ? 54 : 68;
  const p95 = osrm === "healthy" ? 63 : 84;

  const inspectorMap = useMemo<Record<string, InspectorItem>>(
    () => ({
      stock: {
        id: "stock",
        label: "Warehouse Inventory Ledger",
        layer: "data",
        payload: `{ sku: "VX-440", status: "${inventory.toUpperCase()}" }`,
        latency: "18 ms",
        stateChange: inventory === "available" ? "RESERVED in MySQL tx" : "QUEUED as BACKORDER",
        invariant: "Atomic stock decrement prevents overselling",
        tone: inventory === "backorder" ? "warn" : "ok",
      },
      route: {
        id: "route",
        label: osrm === "open" ? "Resilience4j Breaker OPEN" : "OSRM Spline Route",
        layer: osrm === "open" ? "security" : "external",
        payload:
          osrm === "open"
            ? `{ fallback: "straight-line", breaker: "OPEN" }`
            : `{ distanceKm: 28.4, legs: 3, provider: "OSRM" }`,
        latency: osrm === "open" ? "1 ms (fallback)" : "64 ms",
        stateChange: osrm === "open" ? "Switched to dashed fallback" : "Road polyline active",
        invariant: "Dispatch continues cleanly during OSRM outages",
        tone: osrm === "open" ? "warn" : "ok",
      },
      mc: {
        id: "mc",
        label: "3D Monte Carlo Histogram",
        layer: "ai",
        payload: `{ p50: "${p50}m", p85: "${p85}m", p95: "${p95}m" }`,
        latency: "31 ms",
        stateChange: "SLA tail window calculated (N=1,000)",
        invariant: "Plans against tail delays, not single-point ETA",
      },
      stream: {
        id: "stream",
        label: "Redis Streams Conveyor -> STOMP",
        layer: "application",
        payload: `{ stream: "telemetry:fleet", topic: "/topic/fleet" }`,
        latency: "6 ms",
        stateChange: "Persisted to MySQL & pushed to Leaflet map",
        invariant: "Buffered ingestion absorbs bursty GPS spikes",
      },
    }),
    [inventory, osrm, p50, p85, p95]
  );

  const logs = useMemo<IsoLogEntry[]>(() => {
    const base: IsoLogEntry[] = [
      {
        step: 1,
        label: "Stock Reserve",
        layer: "data",
        status: inventory === "available" ? "ok" : "warn",
        detail:
          inventory === "available"
            ? "Committed atomic MySQL reservation."
            : "Insufficient stock — placed in BACKORDER queue.",
      },
    ];
    if (inventory === "backorder") return base;
    return [
      ...base,
      {
        step: 2,
        label: "OSRM Routing",
        layer: osrm === "open" ? "security" : "external",
        status: osrm === "open" ? "warn" : "ok",
        detail:
          osrm === "open"
            ? "Resilience4j breaker tripped OPEN -> straight-line fallback engaged."
            : "OSRM road spline returned (28.4 km).",
      },
      {
        step: 3,
        label: "Monte Carlo ETA",
        layer: "ai",
        status: osrm === "open" ? "warn" : "ok",
        detail: `Histogram computed: p50=${p50}m · p85=${p85}m · p95=${p95}m.`,
      },
      {
        step: 4,
        label: "Redis Streams",
        layer: "application",
        status: "ok",
        detail: "Telemetry conveyor delivered GPS event -> MySQL + STOMP /topic/fleet.",
      },
    ];
  }, [inventory, osrm, p50, p85, p95]);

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
      ? "stock"
      : stepIndex === 1
        ? "route"
        : stepIndex === 2
          ? "mc"
          : stepIndex === 3
            ? "stream"
            : selectedId;

  return (
    <IsometricStage
      title="03 · VIREX LOGI — Isometric Route, Conveyor & ETA Histogram"
      subtitle="Moving vehicle along OSRM spline, Redis Streams telemetry conveyor, and rising 3D Monte Carlo bars."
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
          <MetricCard label="ETA p50" value={inventory === "available" ? `${p50}m` : "—"} />
          <MetricCard
            label="ETA p85"
            value={inventory === "available" ? `${p85}m` : "—"}
            tone={osrm === "open" ? "warn" : "neutral"}
          />
          <MetricCard
            label="ETA p95"
            value={inventory === "available" ? `${p95}m` : "—"}
            tone={osrm === "open" ? "warn" : "neutral"}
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
      inspectedItem={inspectorMap[activeKey] ?? inspectorMap.route}
      logs={stepIndex >= 0 ? logs.slice(0, stepIndex + 1) : []}
    >
      {({ zOffset, reducedMotion }) => (
        <div className="flex flex-col gap-4" style={{ transformStyle: "preserve-3d" }}>
          {/* Route Map Slab */}
          <IsoSlab
            label={osrm === "open" ? "Route Slab — Breaker OPEN (Straight-Line Fallback)" : "Route Slab — OSRM Road Spline"}
            sublabel={inventory === "backorder" ? "PAUSED" : "ACTIVE"}
            layer={osrm === "open" ? "security" : "external"}
            z={zOffset(44)}
            active={stepIndex === 1}
            tone={osrm === "open" ? "warn" : undefined}
            onInspect={() => setSelectedId("route")}
          >
            <svg viewBox="0 0 500 72" className="mt-2 h-14 w-full">
              {osrm === "open" ? (
                <line
                  x1="28"
                  y1="52"
                  x2="472"
                  y2="20"
                  stroke="#D97706"
                  strokeWidth="2.5"
                  strokeDasharray="7 5"
                />
              ) : (
                <path
                  d="M 28 52 C 120 10, 210 68, 310 24 C 380 8, 430 42, 472 20"
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="2.5"
                />
              )}
              <circle cx="28" cy="52" r="5" fill="#D97706" />
              <circle cx="472" cy="20" r="5" fill="#2563EB" />
              {inventory === "available" && (
                <motion.circle
                  r={6}
                  fill={osrm === "open" ? "#DC2626" : "#0D9488"}
                  animate={
                    reducedMotion
                      ? undefined
                      : { offsetDistance: stepIndex >= 1 ? "100%" : "12%" }
                  }
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                  style={{
                    offsetPath:
                      osrm === "open"
                        ? 'path("M 28 52 L 472 20")'
                        : 'path("M 28 52 C 120 10, 210 68, 310 24 C 380 8, 430 42, 472 20")',
                  }}
                />
              )}
            </svg>
          </IsoSlab>

          <div
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Warehouse / Redis Streams Conveyor */}
            <IsoSlab
              label="Warehouse + Redis Streams Conveyor"
              sublabel={inventory === "available" ? "RESERVED" : "BACKORDER"}
              layer="data"
              z={zOffset(18)}
              active={stepIndex === 0 || stepIndex === 3}
              tone={inventory === "backorder" ? "warn" : undefined}
              onInspect={() => setSelectedId(stepIndex === 3 ? "stream" : "stock")}
            >
              <div className="mt-2 flex items-center gap-1.5">
                {["GPS", "ETA", "ACK", "STOMP"].map((tag, i) => (
                  <motion.span
                    key={tag}
                    animate={
                      stepIndex === 3 && !reducedMotion
                        ? { x: [0, 6, 0] }
                        : undefined
                    }
                    transition={{ duration: 0.9, delay: i * 0.12, repeat: Infinity }}
                    className="rounded-[4px] border border-[#D97706]/40 bg-[#D97706]/15 px-1.5 py-0.5 font-mono text-[9px] text-[#D97706] dark:text-[#FBBF24]"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </IsoSlab>

            {/* 3D Monte Carlo Histogram */}
            <IsoSlab
              label="Monte Carlo ETA Histogram"
              sublabel="p50 / p85 / p95"
              layer="ai"
              z={zOffset(28)}
              active={stepIndex === 2}
              onInspect={() => setSelectedId("mc")}
            >
              <div className="mt-2 flex h-12 items-end gap-3 px-2">
                {[
                  { label: `p50 ${p50}m`, h: Math.min(100, p50) },
                  { label: `p85 ${p85}m`, h: Math.min(100, p85) },
                  { label: `p95 ${p95}m`, h: Math.min(100, p95) },
                ].map((bar) => (
                  <div key={bar.label} className="flex flex-1 flex-col items-center gap-1">
                    <motion.div
                      animate={{
                        height: inventory === "backorder" ? "6%" : `${bar.h}%`,
                      }}
                      transition={{ duration: 0.4 }}
                      className={`w-full rounded-t-[4px] ${
                        osrm === "open" ? "bg-[#D97706]" : "bg-[#0D9488]"
                      }`}
                    />
                    <span className="font-mono text-[8.5px] text-[var(--muted)]">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </IsoSlab>
          </div>
        </div>
      )}
    </IsometricStage>
  );
}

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

export function MaritimeSim() {
  const [driftSteps, setDriftSteps] = useState(24);
  const [aisCoverage, setAisCoverage] = useState<"normal" | "sparse">("normal");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const [selectedId, setSelectedId] = useState<string>("rk2");

  const hindcastHours = driftSteps * 0.5;
  const candidateCount = aisCoverage === "normal" ? 4 : 1;

  const inspectorMap = useMemo<Record<string, InspectorItem>>(
    () => ({
      sar: {
        id: "sar",
        label: "Sentinel-1 SAR -> ResNet-34 U-Net",
        layer: "external",
        payload: `{ sensor: "C-band SAR", model: "ResNet-34 U-Net", mask: "binary_slick" }`,
        latency: "420 ms",
        stateChange: "Segmented slick -> GeoJSON polygon",
        invariant: "Look-alike wind zones cross-checked against magnitude",
      },
      rk2: {
        id: "rk2",
        label: "Backward RK2 Drift Trajectory",
        layer: "ai",
        payload: `{ steps: ${driftSteps}, hoursBack: ${hindcastHours.toFixed(1)}, forcing: "ERA5 + CMEMS" }`,
        latency: "85 ms",
        stateChange: `Hindcast ellipse expanded across ${hindcastHours.toFixed(1)}h`,
        invariant: "Midpoint RK2 cuts curvature error vs 1st-order Euler",
      },
      ais: {
        id: "ais",
        label: "AIS Vessel Tracks (Candidate Ranking)",
        layer: "client",
        payload: `{ coverage: "${aisCoverage}", candidates: ${candidateCount}, proof: false }`,
        latency: "28 ms",
        stateChange: `${candidateCount} ranked candidate(s) with evidence scores`,
        invariant: "Ranked candidates ONLY — never definitive legal proof",
        tone: aisCoverage === "sparse" ? "warn" : "ok",
      },
    }),
    [driftSteps, hindcastHours, aisCoverage, candidateCount]
  );

  const logs = useMemo<IsoLogEntry[]>(
    () => [
      {
        step: 1,
        label: "Sentinel-1 SAR",
        layer: "external",
        status: "info",
        detail: "Ingested radar backscatter tile over coastal corridor.",
      },
      {
        step: 2,
        label: "U-Net -> GeoJSON",
        layer: "ai",
        status: "ok",
        detail: "ResNet-34 U-Net probability mask vectorized into projected GeoJSON slick polygon.",
      },
      {
        step: 3,
        label: "Backward RK2",
        layer: "ai",
        status: "ok",
        detail: `Integrated ${driftSteps} midpoint RK2 steps (${hindcastHours.toFixed(1)}h back) on ERA5 winds + CMEMS currents.`,
      },
      {
        step: 4,
        label: "AIS Match",
        layer: "client",
        status: aisCoverage === "sparse" ? "warn" : "ok",
        detail:
          aisCoverage === "sparse"
            ? `Sparse AIS gaps detected — ${candidateCount} ranked candidate (dark vessels remain invisible).`
            : `Matched ${candidateCount} ranked vessel candidates (NOT definitive proof).`,
      },
    ],
    [driftSteps, hindcastHours, aisCoverage, candidateCount]
  );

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
    stepIndex <= 1 ? "sar" : stepIndex === 2 ? "rk2" : stepIndex === 3 ? "ais" : selectedId;

  return (
    <IsometricStage
      title="07 · Maritime Oil Spill — Layered Oceanography Stack"
      subtitle="Sentinel-1 SAR -> ResNet-34 U-Net -> GeoJSON -> ERA5/CMEMS Backward RK2 -> AIS candidate ranking."
      controls={
        <div className="flex flex-wrap items-center gap-5">
          <label className="flex min-w-[200px] flex-col gap-1 font-mono text-[10.5px] text-[var(--muted)]">
            <span>RK2 Drift: {driftSteps} steps ({hindcastHours.toFixed(1)}h back)</span>
            <input
              type="range"
              min={6}
              max={48}
              step={6}
              value={driftSteps}
              onChange={(e) => {
                setDriftSteps(Number(e.target.value));
                reset();
              }}
              className="accent-[var(--accent)]"
            />
          </label>
          <ToggleGroup
            label="AIS Coverage"
            value={aisCoverage}
            onChange={(v) => {
              setAisCoverage(v);
              reset();
            }}
            options={[
              { value: "normal", label: "Normal" },
              { value: "sparse", label: "Sparse" },
            ]}
          />
        </div>
      }
      banner={
        <div className="rounded-[8px] border border-[var(--line-strong)] bg-[var(--surface-2)] px-3 py-2 font-mono text-[11px] text-[var(--fg)]">
          Evidentiary Boundary: Outputs are ranked vessel candidates with supporting evidence — never definitive proof.
        </div>
      }
      metrics={
        <>
          <MetricCard label="Integrator" value="2nd-Order RK2" />
          <MetricCard label="Hindcast" value={`${hindcastHours.toFixed(1)}h back`} />
          <MetricCard label="AIS Coverage" value={aisCoverage === "normal" ? "Normal" : "Sparse"} tone={aisCoverage === "sparse" ? "warn" : "good"} />
          <MetricCard label="Candidates" value={`${candidateCount} ranked`} />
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
      inspectedItem={inspectorMap[activeKey] ?? inspectorMap.rk2}
      logs={stepIndex >= 0 ? logs.slice(0, stepIndex + 1) : []}
    >
      {({ zOffset, reducedMotion }) => (
        <div className="flex flex-col gap-3" style={{ transformStyle: "preserve-3d" }}>
          <IsoSlab
            label="1. Sentinel-1 SAR -> ResNet-34 U-Net -> GeoJSON Polygon"
            sublabel="SLICK MASK"
            layer="external"
            z={zOffset(56)}
            active={stepIndex === 0 || stepIndex === 1}
            onInspect={() => setSelectedId("sar")}
          />

          <IsoSlab
            label="2. ERA5 Wind + CMEMS Current Vectors & Backward RK2 Path"
            sublabel={`${hindcastHours.toFixed(1)}h`}
            layer="ai"
            z={zOffset(32)}
            active={stepIndex === 2}
            onInspect={() => setSelectedId("rk2")}
          >
            <svg viewBox="0 0 460 54" className="mt-1.5 h-12 w-full">
              <path
                d="M 410 38 C 320 44, 240 16, 150 22 C 110 24, 78 18, 52 14"
                fill="none"
                stroke="#0D9488"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              <circle cx="410" cy="38" r="5" fill="#D97706" />
              <circle cx="52" cy="14" r="10" fill="#0D9488" fillOpacity="0.22" stroke="#0D9488" />
              {stepIndex >= 2 && !reducedMotion && (
                <motion.circle
                  r={4.5}
                  fill="#0D9488"
                  initial={{ offsetDistance: "0%" }}
                  animate={{ offsetDistance: "100%" }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  style={{ offsetPath: 'path("M 410 38 C 320 44, 240 16, 150 22 C 110 24, 78 18, 52 14")' }}
                />
              )}
            </svg>
          </IsoSlab>

          <IsoSlab
            label="3. AIS Vessel Track Plane — Ranked Candidates"
            sublabel={`${candidateCount} candidate(s)`}
            layer="client"
            z={zOffset(8)}
            active={stepIndex === 3}
            tone={aisCoverage === "sparse" ? "warn" : "ok"}
            onInspect={() => setSelectedId("ais")}
          >
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {Array.from({ length: candidateCount }).map((_, i) => (
                <span
                  key={i}
                  className="rounded-[4px] border border-[#2563EB]/40 bg-[#2563EB]/15 px-2 py-0.5 font-mono text-[9.5px] text-[#2563EB] dark:text-[#60A5FA]"
                >
                  #{i + 1} Candidate (prob. {(0.78 - i * 0.14).toFixed(2)})
                </span>
              ))}
            </div>
          </IsoSlab>
        </div>
      )}
    </IsometricStage>
  );
}

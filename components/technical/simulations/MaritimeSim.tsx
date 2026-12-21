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
  { id: "sar", label: "Sentinel-1 SAR", sublabel: "Radar scene", layer: "external" },
  { id: "unet", label: "ResNet-34 U-Net", sublabel: "Slick mask", layer: "ai" },
  { id: "geojson", label: "GeoJSON Polygon", sublabel: "GeoPandas/Shapely", layer: "application" },
  { id: "rk2", label: "Backward RK2", sublabel: "ERA5 + CMEMS", layer: "ai" },
  { id: "origin", label: "Origin Window", sublabel: "Space + time zone", layer: "data" },
  { id: "ais", label: "AIS Match", sublabel: "Track intersect", layer: "external" },
  { id: "rank", label: "Ranked Candidates", sublabel: "Not legal proof", layer: "client" },
];

export function MaritimeSim() {
  const [driftSteps, setDriftSteps] = useState(24);
  const [aisCoverage, setAisCoverage] = useState<"normal" | "sparse">("normal");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const hindcastHours = driftSteps * 0.5;
  const candidateCount = aisCoverage === "normal" ? 4 : 1;

  const steps = useMemo<SimLogEntry[]>(() => {
    return [
      {
        step: 1,
        label: "Sentinel-1 SAR",
        status: "info",
        detail: "Ingested C-band SAR backscatter tile; checked sea-surface wind magnitude.",
      },
      {
        step: 2,
        label: "ResNet-34 U-Net",
        status: "ok",
        detail: "Segmented low-backscatter oil slick region (look-alike suppression applied).",
      },
      {
        step: 3,
        label: "GeoJSON Polygon",
        status: "ok",
        detail: "Vectorized raster mask into projected GeoJSON slick boundary + centroid.",
      },
      {
        step: 4,
        label: "Backward RK2",
        status: "ok",
        detail: `Integrated ${driftSteps} midpoint RK2 steps (${hindcastHours.toFixed(1)}h hindcast) using ERA5 winds & CMEMS currents.`,
      },
      {
        step: 5,
        label: "Origin Window",
        status: "ok",
        detail: `Estimated probable origin ellipse (radius grows with ${hindcastHours.toFixed(1)}h drift uncertainty).`,
      },
      {
        step: 6,
        label: "AIS Match",
        status: aisCoverage === "sparse" ? "warn" : "ok",
        detail:
          aisCoverage === "sparse"
            ? "Sparse AIS coverage detected — possible transponder gaps or dark vessels invisible to matcher."
            : "Cross-referenced satellite + terrestrial AIS tracks intersecting origin window.",
      },
      {
        step: 7,
        label: "Ranked Candidates",
        status: aisCoverage === "sparse" ? "warn" : "ok",
        detail: `Surfaced ${candidateCount} ranked vessel candidate(s) for human investigation (explicitly NOT definitive proof).`,
      },
    ];
  }, [driftSteps, hindcastHours, aisCoverage, candidateCount]);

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
      title="Maritime Oil Spill & Backward RK2 Attribution Simulator"
      subtitle="Adjust wind/current hindcast steps and AIS coverage to inspect candidate ranking uncertainty."
      controls={
        <div className="flex flex-wrap items-center gap-5">
          <label className="flex min-w-[200px] flex-col gap-1 font-mono text-[10.5px] text-[var(--muted)]">
            <span>
              RK2 Drift Steps: {driftSteps} ({hindcastHours.toFixed(1)}h back)
            </span>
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
          Evidentiary Boundary: Outputs are ranked vessel candidates for investigation — never definitive proof of culpability.
        </div>
      }
      metrics={
        <>
          <MetricCard label="Integrator" value="2nd-Order RK2" />
          <MetricCard label="Hindcast Span" value={`${hindcastHours.toFixed(1)} hours`} />
          <MetricCard
            label="AIS Coverage"
            value={aisCoverage === "normal" ? "Normal" : "Sparse Gaps"}
            tone={aisCoverage === "sparse" ? "warn" : "good"}
          />
          <MetricCard
            label="Candidates"
            value={`${candidateCount} ranked`}
            tone={aisCoverage === "sparse" ? "warn" : "neutral"}
          />
        </>
      }
      nodes={NODES}
      activeNodeId={stepIndex >= 0 ? NODES[stepIndex]?.id ?? null : null}
      visitedIds={stepIndex >= 0 ? NODES.slice(0, stepIndex + 1).map((n) => n.id) : []}
      warningNodeId={aisCoverage === "sparse" ? "ais" : null}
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

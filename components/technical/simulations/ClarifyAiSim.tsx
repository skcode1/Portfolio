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
  { id: "input", label: "Input", sublabel: "PNG/JPEG/WebP/TIFF", layer: "client" },
  { id: "validate", label: "Validate", sublabel: "OpenCV decode", layer: "application" },
  { id: "sha", label: "SHA-256 Verify", sublabel: "Pinned digest", layer: "security" },
  { id: "cache", label: "Atomic Cache", sublabel: ".tmp -> rename", layer: "data" },
  { id: "tile", label: "256×256 Tile Loop", sublabel: "ONNX Runtime", layer: "ai" },
  { id: "blend", label: "Overlap Blend", sublabel: "Feather seams", layer: "application" },
  { id: "output", label: "Output", sublabel: "2x / 3x / 4x", layer: "data" },
];

export function ClarifyAiSim() {
  const [cacheMode, setCacheMode] = useState<"hit" | "miss">("hit");
  const [provider, setProvider] = useState<"CUDA" | "CoreML" | "CPU">("CUDA");
  const [resolution, setResolution] = useState<"1080p" | "4K">("4K");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const tiles = resolution === "4K" ? 135 : 40;
  const peakRamGb = resolution === "4K" ? (provider === "CPU" ? "1.64 GB" : "1.82 GB") : "0.78 GB";
  const tileMs = provider === "CUDA" ? 11 : provider === "CoreML" ? 17 : 86;

  const steps = useMemo<SimLogEntry[]>(() => {
    return [
      {
        step: 1,
        label: "Input",
        status: "info",
        detail: `Loaded ${resolution} image (${resolution === "4K" ? "3840×2160" : "1920×1080"}) via OpenCV.`,
      },
      {
        step: 2,
        label: "Validate",
        status: "ok",
        detail: "Verified RGB channels, dimensions, and output codec support.",
      },
      {
        step: 3,
        label: "SHA-256 Verify",
        status: cacheMode === "hit" ? "ok" : "warn",
        detail:
          cacheMode === "hit"
            ? "Local SPAN ONNX digest matches pinned manifest."
            : "Cache miss detected — streaming remote weights to .tmp before SHA-256 check.",
      },
      {
        step: 4,
        label: "Atomic Cache",
        status: "ok",
        detail:
          cacheMode === "hit"
            ? "Reused verified local model artifact immediately (0 MB downloaded)."
            : "Digest passed -> atomic rename (.tmp -> span_x4.onnx) committed safely.",
      },
      {
        step: 5,
        label: "256×256 Tile Loop",
        status: "ok",
        detail: `Running ${tiles} overlapping tiles on ${provider} (~${tileMs} ms/tile). Peak RAM held at ${peakRamGb} (< 2 GB).`,
      },
      {
        step: 6,
        label: "Overlap Blend",
        status: "ok",
        detail: "Weighted feathering merged tile borders with zero visible grid seams.",
      },
      {
        step: 7,
        label: "Output",
        status: "ok",
        detail: `Encoded enhanced result cleanly. Total est. compute: ${((tiles * tileMs) / 1000).toFixed(2)}s.`,
      },
    ];
  }, [cacheMode, provider, resolution, tiles, tileMs, peakRamGb]);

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
    const timer = setTimeout(stepForward, 850);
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
      title="Clarify-AI Inference & Tiling Simulator"
      subtitle="Toggle cache state, execution provider, and image resolution to inspect bounded-RAM behavior."
      controls={
        <>
          <ToggleGroup
            label="Cache"
            value={cacheMode}
            onChange={(v) => {
              setCacheMode(v);
              reset();
            }}
            options={[
              { value: "hit", label: "Cache Hit" },
              { value: "miss", label: "Cache Miss" },
            ]}
          />
          <ToggleGroup
            label="Provider"
            value={provider}
            onChange={(v) => {
              setProvider(v);
              reset();
            }}
            options={[
              { value: "CUDA", label: "CUDA" },
              { value: "CoreML", label: "CoreML" },
              { value: "CPU", label: "CPU" },
            ]}
          />
          <ToggleGroup
            label="Resolution"
            value={resolution}
            onChange={(v) => {
              setResolution(v);
              reset();
            }}
            options={[
              { value: "1080p", label: "1080p" },
              { value: "4K", label: "4K" },
            ]}
          />
        </>
      }
      metrics={
        <>
          <MetricCard label="Install Size" value="< 50 MB" tone="good" />
          <MetricCard label="Peak RAM" value={peakRamGb} tone="good" />
          <MetricCard label="256×256 Tiles" value={`${tiles} tiles`} />
          <MetricCard
            label="Est. Inference"
            value={`${((tiles * tileMs) / 1000).toFixed(2)}s (${provider})`}
          />
        </>
      }
      nodes={NODES}
      activeNodeId={stepIndex >= 0 ? NODES[stepIndex]?.id ?? null : null}
      visitedIds={stepIndex >= 0 ? NODES.slice(0, stepIndex + 1).map((n) => n.id) : []}
      warningNodeId={cacheMode === "miss" ? "sha" : null}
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

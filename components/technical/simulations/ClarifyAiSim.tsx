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

const TILE_COUNT = 12;

export function ClarifyAiSim() {
  const [cacheMode, setCacheMode] = useState<"hit" | "miss">("hit");
  const [provider, setProvider] = useState<"CUDA" | "CoreML" | "CPU">("CUDA");
  const [resolution, setResolution] = useState<"1080p" | "4K">("4K");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const [selectedId, setSelectedId] = useState<string>("tile");

  const tilesTotal = resolution === "4K" ? 135 : 40;
  const peakRam = resolution === "4K" ? (provider === "CPU" ? "1.64 GB" : "1.82 GB") : "0.78 GB";
  const tileMs = provider === "CUDA" ? 11 : provider === "CoreML" ? 17 : 86;

  const inspectorMap = useMemo<Record<string, InspectorItem>>(
    () => ({
      input: {
        id: "input",
        label: "Source Frame (OpenCV Decode)",
        layer: "client",
        payload: `{ format: "PNG", resolution: "${resolution}", tiles: ${tilesTotal} }`,
        latency: "14 ms",
        stateChange: "Decoded -> RGB tensor buffer",
        invariant: "No PyTorch or TensorFlow runtime imported",
      },
      cache: {
        id: "cache",
        label: cacheMode === "miss" ? "SHA-256 Verify & Atomic Swap" : "Verified Local Model Cache",
        layer: cacheMode === "miss" ? "security" : "data",
        payload:
          cacheMode === "miss"
            ? `{ sha256: "9d2f…a18c", action: "rename(.tmp -> span_x4.onnx)" }`
            : `{ cache: "HIT", model: "span_x4.onnx", download: "0 MB" }`,
        latency: cacheMode === "miss" ? "420 ms" : "2 ms",
        stateChange: cacheMode === "miss" ? "UNVERIFIED -> ATOMIC_COMMIT" : "CACHE_HIT",
        invariant: "Corrupted or partial downloads can never enter cache",
        tone: cacheMode === "miss" ? "warn" : "ok",
      },
      tile: {
        id: "tile",
        label: `${provider} Tiled Execution Plane`,
        layer: "ai",
        payload: `{ tileSize: "256x256", overlap: "16px", provider: "${provider}" }`,
        latency: `${tileMs} ms / tile`,
        stateChange: `Peak RAM capped at ${peakRam} (< 2 GB)`,
        invariant: "Hard memory ceiling preserved regardless of input size",
      },
      blend: {
        id: "blend",
        label: "Overlap-Blend Reconstruction",
        layer: "application",
        payload: `{ feathering: "cosine-weighted", output: "${resolution} x4" }`,
        latency: "19 ms",
        stateChange: "Tiles stitched -> seam-free output",
        invariant: "Zero visible 256px grid boundary artifacts",
      },
    }),
    [cacheMode, provider, resolution, tilesTotal, tileMs, peakRam]
  );

  const logs = useMemo<IsoLogEntry[]>(
    () => [
      {
        step: 1,
        label: "Source Frame",
        layer: "client",
        status: "info",
        detail: `Loaded ${resolution} frame into OpenCV buffer (${tilesTotal} overlapping 256×256 tiles).`,
      },
      {
        step: 2,
        label: "SHA-256 Cache",
        layer: cacheMode === "miss" ? "security" : "data",
        status: cacheMode === "miss" ? "warn" : "ok",
        detail:
          cacheMode === "miss"
            ? "Cache miss -> downloaded .tmp, verified SHA-256 digest, atomic rename committed."
            : "Cache hit -> verified local span_x4.onnx checksum in 2 ms.",
      },
      {
        step: 3,
        label: `${provider} Tile Pass`,
        layer: "ai",
        status: "ok",
        detail: `Lifted 256×256 tiles through ONNX ${provider} plane (~${tileMs} ms/tile, peak RAM ${peakRam}).`,
      },
      {
        step: 4,
        label: "Overlap Blend",
        layer: "application",
        status: "ok",
        detail: `Dropped tiles back onto reconstructed frame; overlap seams blended cleanly (${((tilesTotal * tileMs) / 1000).toFixed(2)}s).`,
      },
    ],
    [cacheMode, provider, resolution, tilesTotal, tileMs, peakRam]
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
    const timer = setTimeout(stepForward, Math.round(1050 / speed));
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
      ? "input"
      : stepIndex === 1
        ? "cache"
        : stepIndex === 2
          ? "tile"
          : stepIndex === 3
            ? "blend"
            : selectedId;

  const tilesLifted = stepIndex >= 2;
  const tilesBlended = stepIndex >= 3;

  return (
    <IsometricStage
      title="01 · Clarify-AI — Isometric Tiled ONNX Stage"
      subtitle="4K image sliced into floating 256×256 overlapping tiles passing through CUDA / CoreML / CPU."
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
              { value: "miss", label: "Cache Miss (SHA-256 Swap)" },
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
          <MetricCard label="Peak RAM" value={peakRam} tone="good" />
          <MetricCard
            label="Tiles Processed"
            value={stepIndex >= 2 ? `${tilesTotal} / ${tilesTotal}` : `0 / ${tilesTotal}`}
          />
          <MetricCard
            label="Est. Time"
            value={`${((tilesTotal * tileMs) / 1000).toFixed(2)}s (${provider})`}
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
      inspectedItem={inspectorMap[activeKey] ?? inspectorMap.tile}
      logs={stepIndex >= 0 ? logs.slice(0, stepIndex + 1) : []}
    >
      {({ zOffset, reducedMotion }) => (
        <div
          className="flex flex-col gap-5"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Top Plane: Floating 256x256 Tile Grid */}
          <IsoSlab
            label={`Reconstructed ${resolution} Frame — 256×256 Overlapping Tiles`}
            sublabel={tilesBlended ? "SEAMS BLENDED" : tilesLifted ? "LIFTING" : "READY"}
            layer="client"
            z={zOffset(52)}
            active={stepIndex === 0 || stepIndex === 3}
            onInspect={() => setSelectedId(stepIndex === 3 ? "blend" : "input")}
          >
            <div className="mt-2.5 grid grid-cols-6 gap-1.5">
              {Array.from({ length: TILE_COUNT }).map((_, i) => {
                const lift = tilesLifted && !tilesBlended;
                return (
                  <motion.div
                    key={i}
                    animate={
                      reducedMotion
                        ? undefined
                        : {
                            y: lift ? -((i % 3) * 4 + 4) : 0,
                            opacity: lift ? 0.95 : 1,
                          }
                    }
                    transition={{
                      duration: 0.35,
                      delay: reducedMotion ? 0 : i * 0.025,
                    }}
                    className={`flex h-7 items-center justify-center rounded-[4px] border font-mono text-[8.5px] transition-colors ${
                      tilesBlended
                        ? "border-[#0D9488] bg-[#0D9488]/20 text-[#0D9488] dark:border-[#2DD4BF] dark:text-[#2DD4BF]"
                        : lift
                          ? "border-[#2563EB] bg-[#2563EB]/20 text-[#2563EB] dark:border-[#60A5FA] dark:text-[#60A5FA]"
                          : "border-[var(--line-strong)] bg-[var(--bg)] text-[var(--muted)]"
                    }`}
                  >
                    T{i + 1}
                  </motion.div>
                );
              })}
            </div>
          </IsoSlab>

          {/* Middle Plane: Execution Provider Slab */}
          <div
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            style={{ transformStyle: "preserve-3d" }}
          >
            <IsoSlab
              label={`ONNX Runtime · ${provider}`}
              sublabel={`${tileMs} ms/tile`}
              layer="ai"
              z={zOffset(24)}
              active={stepIndex === 2}
              onInspect={() => setSelectedId("tile")}
            >
              <div className="mt-2 flex items-center justify-between font-mono text-[9.5px] text-[var(--muted)]">
                <span>SPAN · EDSR · GFPGAN</span>
                <span className="text-[#0D9488] dark:text-[#2DD4BF]">
                  {peakRam} &lt; 2 GB
                </span>
              </div>
            </IsoSlab>

            <IsoSlab
              label={cacheMode === "miss" ? "SHA-256 + Atomic Cache Swap" : "Atomic Model Cache"}
              sublabel={cacheMode === "miss" ? "MISS -> VERIFY" : "HIT"}
              layer={cacheMode === "miss" ? "security" : "data"}
              z={zOffset(18)}
              active={stepIndex === 1}
              tone={cacheMode === "miss" && stepIndex === 1 ? "warn" : undefined}
              onInspect={() => setSelectedId("cache")}
            >
              <div className="mt-2 font-mono text-[9.5px] text-[var(--muted)]">
                {cacheMode === "miss"
                  ? "stream .tmp -> sha256 -> rename()"
                  : "digest pinned · 0 MB fetched"}
              </div>
            </IsoSlab>
          </div>

          {/* Bottom Base Plane: Overlap Blender & Output */}
          <IsoSlab
            label="Weighted Overlap Blender -> Output Buffer"
            sublabel="PNG · JPEG · WebP · TIFF"
            layer="application"
            z={zOffset(0)}
            active={stepIndex === 3}
            tone={stepIndex === 3 ? "ok" : undefined}
            onInspect={() => setSelectedId("blend")}
          >
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
              <motion.div
                className="h-full bg-[#0D9488] dark:bg-[#2DD4BF]"
                animate={{
                  width:
                    stepIndex < 0 ? "0%" : stepIndex === 0 ? "18%" : stepIndex === 1 ? "42%" : stepIndex === 2 ? "78%" : "100%",
                }}
                transition={{ duration: 0.35 }}
              />
            </div>
          </IsoSlab>
        </div>
      )}
    </IsometricStage>
  );
}

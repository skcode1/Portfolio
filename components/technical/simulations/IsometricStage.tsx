"use client";

import {
  useCallback,
  useEffect,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Layers,
  Pause,
  Play,
  RotateCcw,
  StepForward,
  ZoomIn,
  ZoomOut,
  Compass,
} from "lucide-react";
import {
  LAYER_MAP,
  type ArchitectureLayerId,
} from "@/data/architecturePortfolio";

export type SimSpeed = 0.5 | 1 | 2;
export type PacketTone = "teal" | "amber" | "red" | "violet" | "blue";

export const PACKET_COLORS: Record<PacketTone, string> = {
  teal: "#0D9488",
  amber: "#D97706",
  red: "#DC2626",
  violet: "#7C3AED",
  blue: "#2563EB",
};

export interface InspectorItem {
  id: string;
  label: string;
  layer: ArchitectureLayerId;
  payload: string;
  latency?: string;
  stateChange: string;
  invariant: string;
  tone?: "ok" | "warn" | "error" | "info";
}

export interface IsoLogEntry {
  step: number;
  label: string;
  layer: ArchitectureLayerId;
  status: "ok" | "warn" | "error" | "info";
  detail: string;
  timestamp?: string;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isMobile;
}

interface IsometricStageProps {
  title: string;
  subtitle: string;
  controls?: ReactNode;
  metrics?: ReactNode;
  banner?: ReactNode;
  stepIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: SimSpeed;
  onSpeedChange: (speed: SimSpeed) => void;
  onTogglePlay: () => void;
  onStep: () => void;
  onReset: () => void;
  canStep: boolean;
  inspectedItem: InspectorItem | null;
  logs: IsoLogEntry[];
  logTitle?: string;
  stageHeightClass?: string;
  children: (ctx: {
    exploded: boolean;
    reducedMotion: boolean;
    isMobile: boolean;
    zOffset: (base: number) => number;
  }) => ReactNode;
}

export function IsometricStage({
  title,
  subtitle,
  controls,
  metrics,
  banner,
  stepIndex,
  totalSteps,
  isPlaying,
  speed,
  onSpeedChange,
  onTogglePlay,
  onStep,
  onReset,
  canStep,
  inspectedItem,
  logs,
  logTitle = "Live Execution Log",
  stageHeightClass = "min-h-[340px] sm:min-h-[380px]",
  children,
}: IsometricStageProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const isMobile = useIsMobile();
  const [exploded, setExploded] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const flat = isMobile || prefersReduced;

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (flat) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ rx: -ny * 7, ry: nx * 9 });
    },
    [flat]
  );

  const resetCamera = useCallback(() => {
    setZoom(1);
    setTilt({ rx: 0, ry: 0 });
  }, []);

  const zOffset = useCallback(
    (base: number) => {
      if (flat) return 0;
      return exploded ? base * 1.95 : base;
    },
    [exploded, flat]
  );

  const baseRotateX = flat ? 0 : 48 + tilt.rx;
  const baseRotateZ = flat ? 0 : -16 + tilt.ry;

  return (
    <div className="flex flex-col gap-4 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
      {/* Header & Transport Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-3">
        <div>
          <h4 className="font-sans text-sm font-semibold text-[var(--fg)]">
            {title}
          </h4>
          <p className="text-xs text-[var(--muted)]">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10.5px] text-[var(--muted)]">
            STEP {Math.max(0, stepIndex + 1)}/{totalSteps}
          </span>

          {/* Speed Selector */}
          <div className="inline-flex rounded-[6px] border border-[var(--line-strong)] bg-[var(--bg)] p-0.5">
            {([0.5, 1, 2] as SimSpeed[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => onSpeedChange(s)}
                className={`rounded-[4px] px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                  speed === s
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                {s}×
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex items-center gap-1.5 rounded-[6px] bg-[var(--accent)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--accent-ink)] transition-opacity hover:opacity-90"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" /> Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> Play
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onStep}
            disabled={!canStep}
            className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--line-strong)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--fg)] transition-colors hover:bg-[var(--surface-hover)] disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" /> Step
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--line-strong)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--fg)] transition-colors hover:bg-[var(--surface-hover)]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Domain Controls */}
      {controls && (
        <div className="flex flex-wrap items-center gap-3 rounded-[10px] border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5">
          {controls}
        </div>
      )}

      {banner}

      {/* Live Metrics Strip */}
      {metrics && (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {metrics}
        </div>
      )}

      {/* Isometric 3D Stage + Camera Bar */}
      <div className="relative overflow-hidden rounded-[12px] border border-[var(--line)] bg-[#ECEBE6] dark:bg-[#09090B]">
        {/* Top-Right Camera Toolbar */}
        <div className="absolute right-2.5 top-2.5 z-20 flex items-center gap-1 rounded-[8px] border border-[var(--line-strong)] bg-[var(--surface)]/90 p-1 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setExploded((v) => !v)}
            aria-pressed={exploded}
            title="Explode architectural layers"
            className={`inline-flex items-center gap-1 rounded-[5px] px-2 py-1 font-mono text-[10px] transition-colors ${
              exploded
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "text-[var(--fg)] hover:bg-[var(--surface-hover)]"
            }`}
          >
            <Layers className="h-3 w-3" />
            <span className="hidden sm:inline">{exploded ? "Collapse" : "Explode"}</span>
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.1).toFixed(2))))}
            aria-label="Zoom out"
            className="rounded-[5px] p-1 text-[var(--fg)] hover:bg-[var(--surface-hover)]"
          >
            <ZoomOut className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.2, Number((z + 0.1).toFixed(2))))}
            aria-label="Zoom in"
            className="rounded-[5px] p-1 text-[var(--fg)] hover:bg-[var(--surface-hover)]"
          >
            <ZoomIn className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={resetCamera}
            aria-label="Reset camera angle"
            title="Reset angle"
            className="rounded-[5px] p-1 text-[var(--fg)] hover:bg-[var(--surface-hover)]"
          >
            <Compass className="h-3 w-3" />
          </button>
        </div>

        {/* Subtle Isometric Grid Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.22]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(90,58,34,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(90,58,34,0.14) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Perspective Wrapper */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          className={`relative flex w-full items-center justify-center overflow-hidden p-4 pt-12 sm:p-6 ${stageHeightClass}`}
          style={{ perspective: flat ? "none" : "1150px" }}
        >
          <div
            className="relative w-full max-w-[660px] transition-transform duration-200 ease-out"
            style={{
              transformStyle: flat ? "flat" : "preserve-3d",
              transform: flat
                ? `scale(${Math.min(zoom, 1)})`
                : `scale(${zoom}) rotateX(${baseRotateX}deg) rotateZ(${baseRotateZ}deg)`,
            }}
          >
            {children({ exploded, reducedMotion: prefersReduced, isMobile, zOffset })}
          </div>
        </div>

        {/* Floating Inspector Dock */}
        <div className="relative z-20 border-t border-[var(--line)] bg-[#F6F5F1]/95 px-3.5 py-2.5 backdrop-blur-sm dark:bg-[#121215]/95">
          {inspectedItem ? (
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: LAYER_MAP[inspectedItem.layer].light }}
                  />
                  <span className="font-sans text-xs font-semibold text-[var(--fg)]">
                    {inspectedItem.label}
                  </span>
                  <span className="rounded-[4px] bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.06em] text-[var(--muted)]">
                    {LAYER_MAP[inspectedItem.layer].shortLabel}
                  </span>
                  {inspectedItem.latency && (
                    <span className="font-mono text-[10px] text-[#5A3A22] dark:text-[#C89B74]">
                      {inspectedItem.latency}
                    </span>
                  )}
                </div>
                <p className="mt-1 truncate font-mono text-[10.5px] text-[var(--fg)]">
                  {inspectedItem.payload}
                </p>
              </div>
              <div className="shrink-0 text-left sm:max-w-[260px] sm:text-right">
                <div className="font-mono text-[10px] text-[#0D9488] dark:text-[#2DD4BF]">
                  {inspectedItem.stateChange}
                </div>
                <div className="font-mono text-[9.5px] text-[var(--muted)]">
                  Invariant: {inspectedItem.invariant}
                </div>
              </div>
            </div>
          ) : (
            <p className="font-mono text-[10.5px] text-[var(--muted)]">
              Hover or click any 3D layer node to inspect its live payload, latency, state transition, and engineering invariant.
            </p>
          )}
        </div>
      </div>

      {/* Live Execution Log */}
      <div className="overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--bg)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-3 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
            {logTitle}
          </span>
          <span className="font-mono text-[10px] text-[var(--muted)]">
            {logs.length} event{logs.length === 1 ? "" : "s"}
          </span>
        </div>
        <div className="max-h-[150px] overflow-y-auto px-3 py-2 font-mono text-[11px] leading-relaxed">
          {logs.length === 0 ? (
            <p className="text-[var(--muted)]">
              Press Play or Step to animate packets across the 3D stage.
            </p>
          ) : (
            <ul className="flex flex-col gap-1">
              {logs.map((entry, idx) => {
                const token = LAYER_MAP[entry.layer];
                return (
                  <li key={`${entry.step}-${idx}`} className="flex flex-wrap items-baseline gap-2">
                    {entry.timestamp ? (
                      <span className="shrink-0 text-[10px] text-[var(--muted)]">
                        {entry.timestamp}
                      </span>
                    ) : (
                      <span className="shrink-0 text-[10px] text-[var(--muted)]">
                        [{String(entry.step).padStart(2, "0")}]
                      </span>
                    )}
                    <span
                      className="shrink-0 rounded-[4px] px-1.5 py-0.5 text-[9px] font-semibold uppercase"
                      style={{ backgroundColor: token.lightBg, color: token.light }}
                    >
                      {token.shortLabel}
                    </span>
                    <span
                      className={
                        entry.status === "error"
                          ? "font-semibold text-[#DC2626] dark:text-[#F87171]"
                          : entry.status === "warn"
                            ? "font-semibold text-[#D97706] dark:text-[#FBBF24]"
                            : entry.status === "ok"
                              ? "font-semibold text-[#0D9488] dark:text-[#2DD4BF]"
                              : "font-semibold text-[var(--fg)]"
                      }
                    >
                      {entry.label}:
                    </span>
                    <span className="text-[var(--muted)]">{entry.detail}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/** Reusable 3D Architectural Slab */
export function IsoSlab({
  label,
  sublabel,
  layer,
  z = 0,
  active = false,
  tone,
  onInspect,
  className = "",
  children,
}: {
  label: string;
  sublabel?: string;
  layer: ArchitectureLayerId;
  z?: number;
  active?: boolean;
  tone?: "ok" | "warn" | "error";
  onInspect?: () => void;
  className?: string;
  children?: ReactNode;
}) {
  const token = LAYER_MAP[layer];
  const borderColor =
    tone === "error"
      ? "#DC2626"
      : tone === "warn"
        ? "#D97706"
        : active
          ? token.light
          : "var(--line-strong)";

  return (
    <div
      role={onInspect ? "button" : undefined}
      tabIndex={onInspect ? 0 : undefined}
      onClick={onInspect}
      onMouseEnter={onInspect}
      onKeyDown={
        onInspect
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onInspect();
              }
            }
          : undefined
      }
      className={`rounded-[10px] border bg-[#F6F5F1]/95 px-3 py-2.5 transition-all duration-300 dark:bg-[#121215]/95 ${
        onInspect ? "cursor-pointer" : ""
      } ${className}`}
      style={{
        transform: `translateZ(${z}px)`,
        borderColor,
        boxShadow: active
          ? `0 0 0 1px ${borderColor}, 0 12px 26px rgba(0,0,0,0.18)`
          : "0 6px 14px rgba(0,0,0,0.12)",
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: tone === "error" ? "#DC2626" : tone === "warn" ? "#D97706" : token.light }}
          />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
            {token.shortLabel}
          </span>
        </div>
        {sublabel && (
          <span className="font-mono text-[9.5px] text-[#5A3A22] dark:text-[#C89B74]">
            {sublabel}
          </span>
        )}
      </div>
      <div className="mt-0.5 font-sans text-xs font-semibold text-[var(--fg)]">
        {label}
      </div>
      {children}
    </div>
  );
}

/** Reusable SVG Animated Telemetry Packet Track */
export function IsoPacketTrack({
  path,
  active,
  tone = "teal",
  reducedMotion = false,
  width = 600,
  height = 80,
}: {
  path: string;
  active: boolean;
  tone?: PacketTone;
  reducedMotion?: boolean;
  width?: number;
  height?: number;
}) {
  const color = PACKET_COLORS[tone];
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="pointer-events-none h-auto w-full overflow-visible"
      aria-hidden="true"
    >
      <path
        d={path}
        fill="none"
        stroke={active ? color : "var(--line-strong)"}
        strokeWidth={active ? 2 : 1.25}
        strokeDasharray="6 5"
        opacity={active ? 0.9 : 0.45}
      />
      {active && !reducedMotion && (
        <motion.circle
          r={4}
          fill={color}
          initial={{ offsetDistance: "0%", opacity: 0.9 }}
          animate={{ offsetDistance: "100%", opacity: 1 }}
          transition={{ duration: 1.05, repeat: Infinity, ease: "linear" }}
          style={{ offsetPath: `path("${path}")` }}
        />
      )}
    </svg>
  );
}

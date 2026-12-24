"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { Pause, Play, RotateCcw, StepForward } from "lucide-react";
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
  children,
}: IsometricStageProps) {
  return (
    <div className="flex flex-col gap-4 rounded-[14px] border border-[#5A3A22]/15 bg-[#F6F5F1] p-4 dark:border-white/10 dark:bg-[#121215] sm:p-5">
      {/* Header & Transport Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#5A3A22]/15 pb-3 dark:border-white/10">
        <div>
          <h4 className="font-sans text-[16px] font-semibold text-[var(--fg)]">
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
        <div className="flex flex-wrap items-center gap-3 rounded-[10px] border border-[#5A3A22]/15 bg-[#ECEBE6] px-3.5 py-2.5 dark:border-white/10 dark:bg-[#09090B]">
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

      {/* Clean Flat 2D Interactive Canvas */}
      <div className="overflow-hidden rounded-[12px] border border-[#5A3A22]/15 bg-[#ECEBE6] dark:border-white/10 dark:bg-[#09090B]">
        <div className="grid gap-4 p-5 sm:p-6">
          {children({
            exploded: false,
            reducedMotion: false,
            isMobile: false,
            zOffset: () => 0,
          })}
        </div>

        {/* Clean Inspector Dock */}
        <div className="border-t border-[#5A3A22]/15 bg-[#F6F5F1] px-4 py-3 dark:border-white/10 dark:bg-[#121215]">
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
              <div className="shrink-0 text-left sm:max-w-[280px] sm:text-right">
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
              Hover or click any layer node to inspect its live payload, latency, state transition, and engineering invariant.
            </p>
          )}
        </div>
      </div>

      {/* Live Execution Log */}
      <div className="overflow-hidden rounded-[10px] border border-[#5A3A22]/15 bg-[#ECEBE6] dark:border-white/10 dark:bg-[#09090B]">
        <div className="flex items-center justify-between border-b border-[#5A3A22]/15 px-3 py-1.5 dark:border-white/10">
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
              Press Play or Step to run this pipeline simulation.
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

/** Clean Flat 2D Architecture Node Slab */
export function IsoSlab({
  label,
  sublabel,
  layer,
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
  const barColor =
    tone === "error" ? "#DC2626" : tone === "warn" ? "#D97706" : token.light;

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
      className={`rounded-[10px] border border-[#5A3A22]/15 border-l-[3px] bg-[#F6F5F1] px-3.5 py-3 transition-all duration-200 dark:border-white/10 dark:bg-[#121215] ${
        active
          ? "ring-1 ring-[#5A3A22] dark:ring-[#C89B74]"
          : "hover:border-[#5A3A22]/35 dark:hover:border-white/25"
      } ${onInspect ? "cursor-pointer" : ""} ${className}`}
      style={{
        borderLeftColor: barColor,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: barColor }}
          />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
            {token.shortLabel}
          </span>
        </div>
        {sublabel && (
          <span
            className={`rounded-[4px] px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.06em] ${
              tone === "error"
                ? "bg-[#DC2626]/12 text-[#DC2626] dark:text-[#F87171]"
                : tone === "warn"
                  ? "bg-[#D97706]/12 text-[#D97706] dark:text-[#FBBF24]"
                  : active
                    ? "bg-[#5A3A22]/12 text-[#5A3A22] dark:bg-[#C89B74]/18 dark:text-[#C89B74]"
                    : "bg-[var(--surface-2)] text-[var(--muted)]"
            }`}
          >
            {sublabel}
          </span>
        )}
      </div>
      <div className="mt-1 font-sans text-[13px] font-semibold leading-snug text-[var(--fg)]">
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

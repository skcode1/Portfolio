"use client";

import type { ReactNode } from "react";
import { Pause, Play, RotateCcw, StepForward } from "lucide-react";
import type { ArchitectureLayerId } from "@/data/architecturePortfolio";
import { LAYER_MAP } from "@/data/architecturePortfolio";

export interface SimNode {
  id: string;
  label: string;
  sublabel: string;
  layer: ArchitectureLayerId;
}

export interface SimLogEntry {
  step: number;
  label: string;
  status: "ok" | "warn" | "error" | "info";
  detail: string;
}

export function LayerDot({ layer }: { layer: ArchitectureLayerId }) {
  const token = LAYER_MAP[layer];
  return (
    <span
      className="inline-block h-2 w-2 shrink-0 rounded-full"
      style={{ backgroundColor: token.light }}
      title={token.label}
    />
  );
}

interface SimShellProps {
  title: string;
  subtitle: string;
  controls?: ReactNode;
  metrics?: ReactNode;
  nodes: SimNode[];
  activeNodeId: string | null;
  visitedIds: string[];
  errorNodeId?: string | null;
  warningNodeId?: string | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onStep: () => void;
  onReset: () => void;
  canStep: boolean;
  logs: SimLogEntry[];
  stepIndex: number;
  totalSteps: number;
  banner?: ReactNode;
}

export function SimulationShell({
  title,
  subtitle,
  controls,
  metrics,
  nodes,
  activeNodeId,
  visitedIds,
  errorNodeId,
  warningNodeId,
  isPlaying,
  onTogglePlay,
  onStep,
  onReset,
  canStep,
  logs,
  stepIndex,
  totalSteps,
  banner,
}: SimShellProps) {
  return (
    <div className="flex flex-col gap-4 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
      {/* Header & Transport Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-3">
        <div>
          <h4 className="font-sans text-sm font-semibold text-[var(--fg)]">
            {title}
          </h4>
          <p className="text-xs text-[var(--muted)]">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="mr-1 font-mono text-[11px] text-[var(--muted)]">
            STEP {Math.max(0, stepIndex + 1)}/{totalSteps}
          </span>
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

      {/* Scenario Toggles / Sliders */}
      {controls && (
        <div className="flex flex-wrap items-center gap-3 rounded-[8px] border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5">
          {controls}
        </div>
      )}

      {/* Optional Warning / Result Banner */}
      {banner}

      {/* Live Metrics Strip */}
      {metrics && (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {metrics}
        </div>
      )}

      {/* Node Pipeline Graph */}
      <div className="flex flex-wrap items-stretch gap-2">
        {nodes.map((node, idx) => {
          const isActive = activeNodeId === node.id;
          const isError = errorNodeId === node.id && isActive;
          const isWarn = warningNodeId === node.id && isActive;
          const isVisited = visitedIds.includes(node.id);
          const token = LAYER_MAP[node.layer];

          return (
            <div key={node.id} className="flex items-center gap-2">
              <div
                className="relative flex min-w-[132px] flex-col gap-0.5 rounded-[8px] border px-3 py-2 transition-all duration-200"
                style={{
                  borderColor: isError
                    ? "#DC2626"
                    : isWarn
                      ? "#D97706"
                      : isActive
                        ? token.light
                        : isVisited
                          ? "var(--line-strong)"
                          : "var(--line)",
                  backgroundColor: isError
                    ? "rgba(220, 38, 38, 0.12)"
                    : isWarn
                      ? "rgba(217, 119, 6, 0.12)"
                      : isActive
                        ? token.lightBg
                        : "var(--bg)",
                  boxShadow: isActive ? `0 0 0 1px ${isError ? "#DC2626" : isWarn ? "#D97706" : token.light}` : "none",
                  opacity: !isVisited && !isActive && stepIndex >= 0 ? 0.52 : 1,
                }}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: isError
                        ? "#DC2626"
                        : isWarn
                          ? "#D97706"
                          : token.light,
                    }}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">
                    {token.shortLabel}
                  </span>
                </div>
                <span className="font-sans text-xs font-semibold text-[var(--fg)]">
                  {node.label}
                </span>
                <span className="font-mono text-[10px] text-[var(--muted)]">
                  {node.sublabel}
                </span>
              </div>
              {idx < nodes.length - 1 && (
                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-[var(--muted)]"
                >
                  →
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Execution Log */}
      <div className="overflow-hidden rounded-[8px] border border-[var(--line)] bg-[var(--bg)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-3 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
            Live Execution Log
          </span>
          <span className="font-mono text-[10px] text-[var(--muted)]">
            {logs.length} event{logs.length === 1 ? "" : "s"}
          </span>
        </div>
        <div className="max-h-[168px] overflow-y-auto px-3 py-2 font-mono text-[11px] leading-relaxed">
          {logs.length === 0 ? (
            <p className="text-[var(--muted)]">
              Press Play or Step to execute this pipeline simulation.
            </p>
          ) : (
            <ul className="flex flex-col gap-1">
              {logs.map((entry, idx) => (
                <li key={`${entry.step}-${idx}`} className="flex gap-2">
                  <span className="shrink-0 text-[var(--muted)]">
                    [{String(entry.step).padStart(2, "0")}]
                  </span>
                  <span
                    className={
                      entry.status === "error"
                        ? "font-semibold text-[#DC2626] dark:text-[#F87171]"
                        : entry.status === "warn"
                          ? "font-semibold text-[#D97706] dark:text-[#FBBF24]"
                          : entry.status === "ok"
                            ? "font-semibold text-[#0D9488] dark:text-[#2DD4BF]"
                            : "text-[var(--fg)]"
                    }
                  >
                    {entry.label}:
                  </span>
                  <span className="text-[var(--muted)]">{entry.detail}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export function MetricCard({
  label,
  value,
  tone = "neutral",
}: {
  label: string;
  value: string;
  tone?: "neutral" | "good" | "warn" | "bad";
}) {
  const toneClass =
    tone === "good"
      ? "text-[#0D9488] dark:text-[#2DD4BF]"
      : tone === "warn"
        ? "text-[#D97706] dark:text-[#FBBF24]"
        : tone === "bad"
          ? "text-[#DC2626] dark:text-[#F87171]"
          : "text-[var(--fg)]";

  return (
    <div className="rounded-[8px] border border-[var(--line)] bg-[var(--bg)] px-3 py-2">
      <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
        {label}
      </div>
      <div className={`mt-0.5 font-mono text-sm font-semibold ${toneClass}`}>
        {value}
      </div>
    </div>
  );
}

export function ToggleGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (next: T) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
        {label}
      </span>
      <div className="inline-flex rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] p-0.5">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`rounded-[4px] px-2 py-0.5 font-mono text-[10.5px] transition-colors ${
                active
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "text-[var(--muted)] hover:text-[var(--fg)]"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

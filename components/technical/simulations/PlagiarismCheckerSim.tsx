"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { MetricCard, ToggleGroup } from "./SimulationShell";
import {
  IsoSlab,
  IsometricStage,
  type InspectorItem,
  type IsoLogEntry,
  type SimSpeed,
} from "./IsometricStage";

const STOPWORDS = new Set([
  "the",
  "a",
  "an",
  "is",
  "are",
  "in",
  "of",
  "to",
  "for",
  "and",
  "or",
  "on",
  "with",
  "as",
  "by",
  "that",
  "this",
  "it",
  "be",
]);

function tokenize(text: string, removeStopwords: boolean): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 0 && (!removeStopwords || !STOPWORDS.has(w)))
    .slice(0, 10); // keep interactive DP matrix compact & readable
}

function computeLcs(a: string[], b: string[]) {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array(n + 1).fill(0)
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  // Backtrack LCS tokens & matrix cells
  const matched: string[] = [];
  const pathCells = new Set<string>();
  let i = m;
  let j = n;
  while (i > 0 && j > 0) {
    if (a[i - 1] === b[j - 1]) {
      matched.unshift(a[i - 1]);
      pathCells.add(`${i},${j}`);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }

  const lcsLen = dp[m][n];
  const dice = m + n === 0 ? 0 : (2 * lcsLen) / (m + n) * 100;

  return { dp, matched, pathCells, lcsLen, dice };
}

export function PlagiarismCheckerSim() {
  const [docA, setDocA] = useState(
    "Dynamic programming builds the matrix for exact sequence matching."
  );
  const [docB, setDocB] = useState(
    "The dynamic matrix builds exact ordered sequence matching reports."
  );
  const [filterStopwords, setFilterStopwords] = useState<"on" | "off">("on");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const [selectedId, setSelectedId] = useState<string>("dp");

  const tokensA = useMemo(
    () => tokenize(docA, filterStopwords === "on"),
    [docA, filterStopwords]
  );
  const tokensB = useMemo(
    () => tokenize(docB, filterStopwords === "on"),
    [docB, filterStopwords]
  );
  const { dp, matched, pathCells, lcsLen, dice } = useMemo(
    () => computeLcs(tokensA, tokensB),
    [tokensA, tokensB]
  );

  const inspectorMap = useMemo<Record<string, InspectorItem>>(
    () => ({
      extract: {
        id: "extract",
        label: "1. File Extract (.txt / .pdf / .docx)",
        layer: "client",
        payload: `{ docA_chars: ${docA.length}, docB_chars: ${docB.length}, engine: "PDFBox/POI" }`,
        latency: "18 ms",
        stateChange: "Extracted raw plain text locally",
        invariant: "Zero cloud uploads — 100% offline desktop processing",
      },
      tokenize: {
        id: "tokenize",
        label: "2. Tokenize & Filter",
        layer: "application",
        payload: `{ A: [${tokensA.join(", ")}], B: [${tokensB.join(", ")}] }`,
        latency: "2 ms",
        stateChange: `|A|=${tokensA.length}, |B|=${tokensB.length} (stopwords=${filterStopwords})`,
        invariant: "Consistent normalization prevents case/punctuation bypass",
      },
      dp: {
        id: "dp",
        label: "3. Build LCS DP Matrix",
        layer: "ai",
        payload: `{ dimensions: "${tokensA.length + 1}x${tokensB.length + 1}", lcsLength: ${lcsLen} }`,
        latency: "4 ms",
        stateChange: `Filled ${(tokensA.length + 1) * (tokensB.length + 1)} DP cells`,
        invariant: "Full O(|A| × |B|) matrix guarantees exact optimal length",
      },
      backtrack: {
        id: "backtrack",
        label: "4. Backtrack Matches",
        layer: "ai",
        payload: `{ lcsTokens: [${matched.join(", ")}] }`,
        latency: "1 ms",
        stateChange: `Extracted ${matched.length} ordered matching token(s)`,
        invariant: "Preserves exact relative word order (subsequence)",
      },
      score: {
        id: "score",
        label: "5. Sørensen–Dice Similarity",
        layer: "data",
        payload: `{ formula: "2×${lcsLen}/(${tokensA.length}+${tokensB.length})×100", score: "${dice.toFixed(1)}%" }`,
        latency: "1 ms",
        stateChange: `${dice.toFixed(1)}% overlap computed`,
        invariant: "Bounded deterministically within [0%, 100%]",
      },
      pdf: {
        id: "pdf",
        label: "6. OpenPDF Forensic Report",
        layer: "application",
        payload: `{ exporter: "OpenPDF 1.3.30", output: "forensic_report.pdf" }`,
        latency: "34 ms",
        stateChange: "Report exported with highlighted sentences & score",
        invariant: "Includes auditable matched sequence & parameters",
      },
    }),
    [docA, docB, tokensA, tokensB, filterStopwords, lcsLen, matched, dice]
  );

  const logs = useMemo<IsoLogEntry[]>(
    () => [
      {
        step: 1,
        label: "File Extract",
        layer: "client",
        status: "info",
        detail: `Loaded Document A (${docA.length} chars) & Document B (${docB.length} chars).`,
      },
      {
        step: 2,
        label: "Tokenize & Filter",
        layer: "application",
        status: "ok",
        detail: `|A|=${tokensA.length}, |B|=${tokensB.length} (stopwords ${filterStopwords}).`,
      },
      {
        step: 3,
        label: "LCS DP Matrix",
        layer: "ai",
        status: "ok",
        detail: `Built ${tokensA.length + 1}×${tokensB.length + 1} DP table -> optimal LCS length = ${lcsLen}.`,
      },
      {
        step: 4,
        label: "Backtrack",
        layer: "ai",
        status: "ok",
        detail: `Ordered match: "${matched.join(" ") || "(none)"}".`,
      },
      {
        step: 5,
        label: "Sørensen–Dice",
        layer: "data",
        status: dice >= 60 ? "warn" : "ok",
        detail: `2 × ${lcsLen} / (${tokensA.length} + ${tokensB.length}) × 100 = ${dice.toFixed(1)}%.`,
      },
      {
        step: 6,
        label: "Export PDF",
        layer: "application",
        status: "ok",
        detail: "Generated auditable forensic report via OpenPDF 1.3.30.",
      },
    ],
    [docA, docB, tokensA, tokensB, filterStopwords, lcsLen, matched, dice]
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
    const timer = setTimeout(stepForward, Math.round(900 / speed));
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

  const keys = ["extract", "tokenize", "dp", "backtrack", "score", "pdf"];
  const activeKey = stepIndex >= 0 ? keys[stepIndex] ?? "pdf" : selectedId;

  return (
    <IsometricStage
      title="08 · Plagiarism Checker (LCS) — Live DP Matrix Engine"
      subtitle="Edit Document A and B to compute real token arrays, LCS backtracking, DP cells, and Sørensen–Dice % live."
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 font-mono text-[10.5px] text-[var(--muted)]">
              <span>Document A (max 10 tokens shown)</span>
              <input
                type="text"
                value={docA}
                onChange={(e) => {
                  setDocA(e.target.value);
                  reset();
                }}
                className="rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] px-2.5 py-1.5 font-sans text-xs text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 font-mono text-[10.5px] text-[var(--muted)]">
              <span>Document B (max 10 tokens shown)</span>
              <input
                type="text"
                value={docB}
                onChange={(e) => {
                  setDocB(e.target.value);
                  reset();
                }}
                className="rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] px-2.5 py-1.5 font-sans text-xs text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
              />
            </label>
          </div>
          <ToggleGroup
            label="Remove Stopwords"
            value={filterStopwords}
            onChange={(v) => {
              setFilterStopwords(v);
              reset();
            }}
            options={[
              { value: "on", label: "On" },
              { value: "off", label: "Off" },
            ]}
          />
        </div>
      }
      metrics={
        <>
          <MetricCard label="Tokens |A| / |B|" value={`${tokensA.length} / ${tokensB.length}`} />
          <MetricCard label="LCS Length" value={`${lcsLen} tokens`} tone="good" />
          <MetricCard
            label="Sørensen–Dice"
            value={`${dice.toFixed(1)}%`}
            tone={dice >= 65 ? "warn" : "good"}
          />
          <MetricCard label="Report" value={stepIndex === 5 ? "PDF EXPORTED" : "READY"} />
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
      inspectedItem={inspectorMap[activeKey] ?? inspectorMap.dp}
      logs={stepIndex >= 0 ? logs.slice(0, stepIndex + 1) : []}
    >
      {() => (
        <div className="flex flex-col gap-4">
          {/* 6-Stage Pipeline Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { id: "extract", idx: 0, label: "1. File Extract", sublabel: ".txt/.pdf/.docx", layer: "client" as const },
              { id: "tokenize", idx: 1, label: "2. Tokenize & Filter", sublabel: `${tokensA.length} / ${tokensB.length}`, layer: "application" as const },
              { id: "dp", idx: 2, label: "3. LCS DP Matrix", sublabel: `LCS=${lcsLen}`, layer: "ai" as const },
              { id: "backtrack", idx: 3, label: "4. Backtrack Matches", sublabel: `${matched.length} words`, layer: "ai" as const },
              { id: "score", idx: 4, label: "5. Sørensen–Dice %", sublabel: `${dice.toFixed(1)}%`, layer: "data" as const },
              { id: "pdf", idx: 5, label: "6. Export PDF", sublabel: "OpenPDF", layer: "application" as const },
            ].map((stage) => (
              <IsoSlab
                key={stage.id}
                label={stage.label}
                sublabel={stage.sublabel}
                layer={stage.layer}
                active={stepIndex === stage.idx}
                onInspect={() => setSelectedId(stage.id)}
              />
            ))}
          </div>

          {/* Live Matched LCS Tokens */}
          <div className="rounded-[10px] border border-[#5A3A22]/15 bg-[#F6F5F1] p-3.5 dark:border-white/10 dark:bg-[#121215]">
            <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5A3A22] dark:text-[#C89B74]">
              Matched Ordered Subsequence ({matched.length} token{matched.length === 1 ? "" : "s"})
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {matched.length === 0 ? (
                <span className="font-mono text-xs text-[var(--muted)]">
                  No ordered matching tokens.
                </span>
              ) : (
                matched.map((w, idx) => (
                  <span
                    key={`${w}-${idx}`}
                    className="rounded-[5px] border border-[#0D9488]/40 bg-[#0D9488]/15 px-2 py-0.5 font-mono text-[11px] font-medium text-[#0D9488] dark:border-[#2DD4BF]/40 dark:text-[#2DD4BF]"
                  >
                    {w}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Interactive Mini LCS DP Matrix */}
          <div className="overflow-x-auto rounded-[10px] border border-[#5A3A22]/15 bg-[#F6F5F1] p-3.5 dark:border-white/10 dark:bg-[#121215]">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
              Live LCS DP Matrix ({tokensA.length + 1} × {tokensB.length + 1})
            </div>
            <table className="border-collapse font-mono text-[10.5px]">
              <thead>
                <tr>
                  <th className="px-2 py-1 text-[var(--muted)]">∅</th>
                  <th className="px-2 py-1 text-[var(--muted)]">∅</th>
                  {tokensB.map((wb, j) => (
                    <th key={`${wb}-${j}`} className="px-2 py-1 font-medium text-[#5A3A22] dark:text-[#C89B74]">
                      {wb}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dp.map((row, i) => (
                  <tr key={i}>
                    <th className="px-2 py-1 text-left font-medium text-[#5A3A22] dark:text-[#C89B74]">
                      {i === 0 ? "∅" : tokensA[i - 1]}
                    </th>
                    {row.map((val, j) => {
                      const onPath = pathCells.has(`${i},${j}`);
                      return (
                        <td
                          key={j}
                          className={`border border-[var(--line)] px-2 py-1 text-center tabular-nums ${
                            onPath
                              ? "bg-[#0D9488]/25 font-bold text-[#0D9488] dark:bg-[#2DD4BF]/25 dark:text-[#2DD4BF]"
                              : "text-[var(--muted)]"
                          }`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </IsometricStage>
  );
}

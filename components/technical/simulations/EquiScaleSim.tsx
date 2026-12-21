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

type IncomeState = "s0" | "s1" | "s2" | "s3";

const STATE_INFO: Record<
  IncomeState,
  { label: string; coinsurance: number; lossRatio: number; benignP: number; fraudP: number; piInf: number }
> = {
  s0: { label: "s0 Normal", coinsurance: 0.0, lossRatio: 0.0, benignP: 0.62, fraudP: 0.1, piInf: 0.56 },
  s1: { label: "s1 Mild Dip", coinsurance: 0.5, lossRatio: 0.2, benignP: 0.22, fraudP: 0.2, piInf: 0.24 },
  s2: { label: "s2 Disruption", coinsurance: 0.75, lossRatio: 0.5, benignP: 0.11, fraudP: 0.3, piInf: 0.13 },
  s3: { label: "s3 Severe", coinsurance: 0.9, lossRatio: 0.85, benignP: 0.05, fraudP: 0.4, piInf: 0.07 },
};

export function EquiScaleSim() {
  const [mu, setMu] = useState(500);
  const [sigma, setSigma] = useState(85);
  const [claimAmount, setClaimAmount] = useState(210);
  const [claimedState, setClaimedState] = useState<IncomeState>("s2");
  const [zeroMadMode, setZeroMadMode] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const [selectedId, setSelectedId] = useState<string>("markov");

  const calc = useMemo(() => {
    const info = STATE_INFO[claimedState];
    const deductible = 30;
    const rawLoss = Math.round(mu * info.lossRatio);
    const insuredLoss = Math.round(info.coinsurance * Math.max(0, rawLoss - deductible));

    const vol = Math.min(0.35, sigma / Math.max(mu, 1));
    const probs = [
      Math.max(0.25, 0.65 - vol),
      0.2,
      0.1 + vol * 0.5,
      0.05 + vol * 0.5,
    ];
    const pSum = probs.reduce((a, b) => a + b, 0);
    const piBar = probs.map((v) => v / pSum);

    const eta = -piBar.reduce((acc, pk) => acc + (pk > 0 ? pk * Math.log(pk) : 0), 0) / Math.log(4);

    const stateLosses = (["s0", "s1", "s2", "s3"] as IncomeState[]).map((k, idx) => {
      const st = STATE_INFO[k];
      return {
        state: k,
        prob: piBar[idx],
        piInf: st.piInf,
        loss: Math.round(st.coinsurance * Math.max(0, Math.round(mu * st.lossRatio) - deductible)),
      };
    });
    const expectedLoss = stateLosses.reduce((acc, s) => acc + s.prob * s.loss, 0);

    let cdf = 0;
    let var85 = 0;
    for (const s of stateLosses) {
      cdf += s.prob;
      if (cdf >= 0.85) {
        var85 = s.loss;
        break;
      }
    }

    const weeklyPremium = Math.max(8, Math.round(expectedLoss + 0.15 * var85 + 12 * eta));
    const medianClaim = insuredLoss > 0 ? insuredLoss : 40;
    const rawMad = zeroMadMode ? 0 : Math.max(12, Math.round(sigma * 0.55));
    const effectiveMad = rawMad === 0 ? Math.max(1, sigma * 0.25) : rawMad;
    const zTilde = (0.6745 * (claimAmount - medianClaim)) / effectiveMad;
    const lambdaK = info.fraudP / info.benignP;

    let decision: "APPROVE" | "REVIEW" | "FLAG" = "APPROVE";
    let evidence = "Automatic parametric payout.";
    if (Math.abs(zTilde) >= 3.5 || (lambdaK >= 4 && claimAmount > medianClaim * 1.4)) {
      decision = "FLAG";
      evidence = "Hold payout: request bank ledger + outage certificate + GPS log.";
    } else if (Math.abs(zTilde) >= 1.8 || zeroMadMode || lambdaK >= 2.5) {
      decision = "REVIEW";
      evidence = "Attach weekly app earnings screenshot and shift timestamps.";
    }

    return {
      rawLoss,
      insuredLoss,
      eta,
      var85,
      weeklyPremium,
      rawMad,
      zTilde,
      lambdaK,
      decision,
      evidence,
      stateLosses,
    };
  }, [mu, sigma, claimAmount, claimedState, zeroMadMode]);

  const inspectorMap = useMemo<Record<string, InspectorItem>>(
    () => ({
      markov: {
        id: "markov",
        label: "4-State Markov Transition Deck (π̄ vs π∞)",
        layer: "data",
        payload: `{ state: "${claimedState}", mu: ${mu}, sigma: ${sigma}, eta: ${calc.eta.toFixed(2)} }`,
        latency: "4 ms",
        stateChange: `Insured loss L_k^ins = $${calc.insuredLoss} (raw L = $${calc.rawLoss})`,
        invariant: "Closed-form stationary weights keep quotes explainable",
      },
      pmf: {
        id: "pmf",
        label: "Exact PMF Value-at-Risk Stair-Step",
        layer: "ai",
        payload: `{ VaR_85: "$${calc.var85}", entropy_eta: ${calc.eta.toFixed(2)}, premium: "$${calc.weeklyPremium}/wk" }`,
        latency: "2 ms",
        stateChange: "Discrete tail quantile computed directly over s0–s3",
        invariant: "No Gaussian tail assumption applied to irregular income",
      },
      zgate: {
        id: "zgate",
        label: "Z̃ Amount Gate (Zero-MAD Protected)",
        layer: "security",
        payload: `{ claim_Ci: $${claimAmount}, MAD: ${calc.rawMad}, Z_tilde: ${calc.zTilde.toFixed(2)} }`,
        latency: "1 ms",
        stateChange: calc.rawMad === 0 ? "ZERO-MAD FALLBACK ACTIVE" : "Amount spread checked",
        invariant: "Prevents division by zero when historical payouts are flat",
        tone: calc.rawMad === 0 || Math.abs(calc.zTilde) >= 1.8 ? "warn" : "ok",
      },
      lgate: {
        id: "lgate",
        label: "Λ_k Markov State Gate -> Decision",
        layer: "application",
        payload: `{ Lambda_k: ${calc.lambdaK.toFixed(2)}, decision: "${calc.decision}" }`,
        latency: "1 ms",
        stateChange: calc.evidence,
        invariant: "Every Review/Flag specifies exact required evidence",
        tone: calc.decision === "FLAG" ? "error" : calc.decision === "REVIEW" ? "warn" : "ok",
      },
    }),
    [claimedState, mu, sigma, claimAmount, calc]
  );

  const logs = useMemo<IsoLogEntry[]>(
    () => [
      {
        step: 1,
        label: "Markov Deck",
        layer: "data",
        status: "info",
        detail: `Evaluated π̄ vs π∞ across s0–s3 (μ̂ᵢ=$${mu}, σ̂ᵢ=$${sigma}, state=${claimedState}).`,
      },
      {
        step: 2,
        label: "PMF VaR + η",
        layer: "ai",
        status: "ok",
        detail: `L=$${calc.rawLoss}, L_k^ins=$${calc.insuredLoss}, VaR₈₅=$${calc.var85}, η=${calc.eta.toFixed(2)} -> $${calc.weeklyPremium}/wk.`,
      },
      {
        step: 3,
        label: "Z̃ Amount Gate",
        layer: "security",
        status: calc.rawMad === 0 ? "warn" : Math.abs(calc.zTilde) >= 2.5 ? "warn" : "ok",
        detail:
          calc.rawMad === 0
            ? `ZERO-MAD FALLBACK! Using σ̂ guard -> Z̃=${calc.zTilde.toFixed(2)}.`
            : `MAD=$${calc.rawMad} -> Z̃=${calc.zTilde.toFixed(2)}.`,
      },
      {
        step: 4,
        label: "Λ_k Decision",
        layer: "application",
        status: calc.decision === "APPROVE" ? "ok" : calc.decision === "REVIEW" ? "warn" : "error",
        detail: `Λ_k=${calc.lambdaK.toFixed(2)} -> ${calc.decision}. ${calc.evidence}`,
      },
    ],
    [mu, sigma, claimedState, calc]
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
    stepIndex === 0
      ? "markov"
      : stepIndex === 1
        ? "pmf"
        : stepIndex === 2
          ? "zgate"
          : stepIndex === 3
            ? "lgate"
            : selectedId;

  return (
    <IsometricStage
      title="05 · EquiScale — 3D Markov Deck & PMF VaR Stage"
      subtitle="Live 4-state Markov bars (π̄ vs π∞), discrete PMF stair-step VaR curve, and floating Z̃ / Λ_k fraud prisms."
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="flex flex-col gap-1 font-mono text-[10.5px] text-[var(--muted)]">
              <span>Rider μ̂ᵢ: ${mu}/wk</span>
              <input type="range" min={200} max={900} step={25} value={mu} onChange={(e) => setMu(Number(e.target.value))} className="accent-[var(--accent)]" />
            </label>
            <label className="flex flex-col gap-1 font-mono text-[10.5px] text-[var(--muted)]">
              <span>Rider σ̂ᵢ: ${sigma}</span>
              <input type="range" min={20} max={250} step={5} value={sigma} onChange={(e) => setSigma(Number(e.target.value))} className="accent-[var(--accent)]" />
            </label>
            <label className="flex flex-col gap-1 font-mono text-[10.5px] text-[var(--muted)]">
              <span>Claim Cᵢ: ${claimAmount}</span>
              <input type="range" min={0} max={700} step={10} value={claimAmount} onChange={(e) => setClaimAmount(Number(e.target.value))} className="accent-[var(--accent)]" />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <ToggleGroup
              label="State"
              value={claimedState}
              onChange={(v) => setClaimedState(v)}
              options={[
                { value: "s0", label: "s0" },
                { value: "s1", label: "s1" },
                { value: "s2", label: "s2" },
                { value: "s3", label: "s3" },
              ]}
            />
            <label className="inline-flex cursor-pointer items-center gap-2 font-mono text-[10.5px] text-[var(--fg)]">
              <input type="checkbox" checked={zeroMadMode} onChange={(e) => setZeroMadMode(e.target.checked)} className="accent-[var(--accent)]" />
              Simulate Zero-MAD (MAD = 0)
            </label>
          </div>
        </div>
      }
      banner={
        zeroMadMode ? (
          <div className="rounded-[8px] border border-[#D97706]/40 bg-[#D97706]/10 px-3 py-2 font-mono text-[11px] text-[#D97706] dark:border-[#FBBF24]/40 dark:bg-[#FBBF24]/10 dark:text-[#FBBF24]">
            Zero-MAD Fallback Triggered: historical spread is 0 — σ̂ guard substituted to avoid NaN/Infinity.
          </div>
        ) : undefined
      }
      metrics={
        <>
          <MetricCard label="Weekly Premium" value={`$${calc.weeklyPremium}/wk`} />
          <MetricCard label="L / L_k^ins" value={`$${calc.rawLoss} / $${calc.insuredLoss}`} />
          <MetricCard label="PMF VaR / η" value={`$${calc.var85} / ${calc.eta.toFixed(2)}`} />
          <MetricCard
            label={`Z̃=${calc.zTilde.toFixed(2)} · Λ=${calc.lambdaK.toFixed(2)}`}
            value={calc.decision}
            tone={calc.decision === "APPROVE" ? "good" : calc.decision === "REVIEW" ? "warn" : "bad"}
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
      inspectedItem={inspectorMap[activeKey] ?? inspectorMap.markov}
      logs={stepIndex >= 0 ? logs.slice(0, stepIndex + 1) : []}
    >
      {({ zOffset }) => (
        <div className="flex flex-col gap-4" style={{ transformStyle: "preserve-3d" }}>
          {/* 3D Markov Bars: pi_bar vs pi_inf */}
          <IsoSlab
            label="4-State Markov Deck (π̄ observed vs π∞ stationary)"
            sublabel={`claimed: ${claimedState}`}
            layer="data"
            z={zOffset(38)}
            active={stepIndex === 0}
            onInspect={() => setSelectedId("markov")}
          >
            <div className="mt-3 grid grid-cols-4 gap-3">
              {calc.stateLosses.map((s) => {
                const isClaimed = s.state === claimedState;
                return (
                  <div key={s.state} className="flex flex-col items-center gap-1">
                    <div className="flex h-16 w-full items-end justify-center gap-1">
                      <motion.div
                        animate={{ height: `${Math.max(10, Math.round(s.prob * 100))}%` }}
                        className={`w-4 rounded-t-[3px] ${isClaimed ? "bg-[#0D9488]" : "bg-[#D97706]"}`}
                        title={`π̄ = ${(s.prob * 100).toFixed(0)}%`}
                      />
                      <motion.div
                        animate={{ height: `${Math.max(10, Math.round(s.piInf * 100))}%` }}
                        className="w-4 rounded-t-[3px] bg-[#52525B]/60 dark:bg-[#A1A1AA]/60"
                        title={`π∞ = ${(s.piInf * 100).toFixed(0)}%`}
                      />
                    </div>
                    <span className={`font-mono text-[9.5px] ${isClaimed ? "font-bold text-[#0D9488] dark:text-[#2DD4BF]" : "text-[var(--muted)]"}`}>
                      {s.state}
                    </span>
                  </div>
                );
              })}
            </div>
          </IsoSlab>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3" style={{ transformStyle: "preserve-3d" }}>
            <IsoSlab
              label="PMF VaR Stair-Step"
              sublabel={`$${calc.var85}`}
              layer="ai"
              z={zOffset(20)}
              active={stepIndex === 1}
              onInspect={() => setSelectedId("pmf")}
            >
              <svg viewBox="0 0 120 34" className="mt-2 h-8 w-full">
                <polyline
                  points="4,30 30,30 30,22 60,22 60,12 90,12 90,4 116,4"
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="2.5"
                />
              </svg>
            </IsoSlab>

            <IsoSlab
              label="Z̃ Amount Gate"
              sublabel={calc.zTilde.toFixed(2)}
              layer="security"
              z={zOffset(30)}
              active={stepIndex === 2}
              tone={calc.rawMad === 0 || Math.abs(calc.zTilde) >= 1.8 ? "warn" : "ok"}
              onInspect={() => setSelectedId("zgate")}
            >
              <div className="mt-2 font-mono text-[9.5px] text-[var(--muted)]">
                {calc.rawMad === 0 ? "ZERO-MAD GUARD" : `MAD = $${calc.rawMad}`}
              </div>
            </IsoSlab>

            <IsoSlab
              label="Λ_k State Gate"
              sublabel={calc.decision}
              layer="application"
              z={zOffset(16)}
              active={stepIndex === 3}
              tone={calc.decision === "FLAG" ? "error" : calc.decision === "REVIEW" ? "warn" : "ok"}
              onInspect={() => setSelectedId("lgate")}
            >
              <div className="mt-2 font-mono text-[9.5px] text-[var(--muted)]">
                Λ_k = {calc.lambdaK.toFixed(2)}
              </div>
            </IsoSlab>
          </div>
        </div>
      )}
    </IsometricStage>
  );
}

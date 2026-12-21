"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  MetricCard,
  SimulationShell,
  ToggleGroup,
  type SimLogEntry,
  type SimNode,
} from "./SimulationShell";

type IncomeState = "s0" | "s1" | "s2" | "s3";

const STATE_INFO: Record<
  IncomeState,
  { label: string; coinsurance: number; lossRatio: number; benignP: number; fraudP: number }
> = {
  s0: { label: "s0 Normal", coinsurance: 0.0, lossRatio: 0.0, benignP: 0.62, fraudP: 0.1 },
  s1: { label: "s1 Mild Dip", coinsurance: 0.5, lossRatio: 0.2, benignP: 0.22, fraudP: 0.2 },
  s2: { label: "s2 Disruption", coinsurance: 0.75, lossRatio: 0.5, benignP: 0.11, fraudP: 0.3 },
  s3: { label: "s3 Severe", coinsurance: 0.9, lossRatio: 0.85, benignP: 0.05, fraudP: 0.4 },
};

const NODES: SimNode[] = [
  { id: "profile", label: "Rider Profile", sublabel: "μ̂ᵢ, σ̂ᵢ history", layer: "client" },
  { id: "loss", label: "Loss & Co-ins", sublabel: "L, L_k^ins", layer: "ai" },
  { id: "entropy", label: "PMF VaR + η", sublabel: "Shannon entropy", layer: "ai" },
  { id: "mad", label: "Modified Z̃", sublabel: "Zero-MAD guard", layer: "security" },
  { id: "markov", label: "Markov Λ_k", sublabel: "Likelihood ratio", layer: "ai" },
  { id: "decision", label: "Decision Gate", sublabel: "Approve/Review/Flag", layer: "application" },
];

export function EquiScaleSim() {
  const [mu, setMu] = useState(500);
  const [sigma, setSigma] = useState(85);
  const [claimAmount, setClaimAmount] = useState(210);
  const [claimedState, setClaimedState] = useState<IncomeState>("s2");
  const [zeroMadMode, setZeroMadMode] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const calc = useMemo(() => {
    const info = STATE_INFO[claimedState];
    const deductible = 30;
    const rawLoss = Math.round(mu * info.lossRatio);
    const insuredLoss = Math.round(info.coinsurance * Math.max(0, rawLoss - deductible));

    // Normalized probabilities shifted slightly by sigma / mu volatility
    const vol = Math.min(0.35, sigma / Math.max(mu, 1));
    const probs = [
      Math.max(0.25, 0.65 - vol),
      0.2,
      0.1 + vol * 0.5,
      0.05 + vol * 0.5,
    ];
    const pSum = probs.reduce((a, b) => a + b, 0);
    const p = probs.map((v) => v / pSum);

    // Normalized Shannon entropy eta in [0, 1]
    const eta = -p.reduce((acc, pk) => acc + (pk > 0 ? pk * Math.log(pk) : 0), 0) / Math.log(4);

    // Discrete losses across states s0..s3 for exact PMF VaR (alpha = 0.85)
    const stateLosses = (["s0", "s1", "s2", "s3"] as IncomeState[]).map((k, idx) => {
      const st = STATE_INFO[k];
      return {
        prob: p[idx],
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

    // Modified Z-score with explicit zero-MAD fallback
    const medianClaim = insuredLoss > 0 ? insuredLoss : 40;
    const rawMad = zeroMadMode ? 0 : Math.max(12, Math.round(sigma * 0.55));
    const effectiveMad = rawMad === 0 ? Math.max(1, sigma * 0.25) : rawMad;
    const zTilde = (0.6745 * (claimAmount - medianClaim)) / effectiveMad;

    // Markov Likelihood Ratio Lambda_k
    const lambdaK = info.fraudP / info.benignP;

    // Risk Decision
    let decision: "APPROVE" | "REVIEW" | "FLAG" = "APPROVE";
    let evidence = "None required — automatic parametric payout.";
    if (Math.abs(zTilde) >= 3.5 || (lambdaK >= 4 && claimAmount > medianClaim * 1.4)) {
      decision = "FLAG";
      evidence = "Hold payout: request bank ledger + platform outage certificate + GPS trip log.";
    } else if (Math.abs(zTilde) >= 1.8 || zeroMadMode || lambdaK >= 2.5) {
      decision = "REVIEW";
      evidence = "Attach weekly app earnings screenshot and active shift timestamp log.";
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
    };
  }, [mu, sigma, claimAmount, claimedState, zeroMadMode]);

  const steps = useMemo<SimLogEntry[]>(() => {
    return [
      {
        step: 1,
        label: "Rider Profile",
        status: "info",
        detail: `Loaded weekly baseline μ̂ᵢ=$${mu}, σ̂ᵢ=$${sigma}, claimed state=${STATE_INFO[claimedState].label}.`,
      },
      {
        step: 2,
        label: "Loss & Co-ins",
        status: "ok",
        detail: `Raw loss L=$${calc.rawLoss} -> Insured loss L_k^ins=$${calc.insuredLoss} (after $30 deductible & co-insurance).`,
      },
      {
        step: 3,
        label: "PMF VaR + η",
        status: "ok",
        detail: `Exact VaR_85=$${calc.var85}, normalized entropy η=${calc.eta.toFixed(2)}, weekly premium=$${calc.weeklyPremium}.`,
      },
      {
        step: 4,
        label: "Modified Z̃",
        status: calc.rawMad === 0 ? "warn" : Math.abs(calc.zTilde) > 2.5 ? "warn" : "ok",
        detail:
          calc.rawMad === 0
            ? `ZERO-MAD FALLBACK TRIGGERED (MAD=0). Used σ̂ fallback guard -> Z̃=${calc.zTilde.toFixed(2)}.`
            : `MAD=$${calc.rawMad} -> Modified Z̃=${calc.zTilde.toFixed(2)} for claimed Cᵢ=$${claimAmount}.`,
      },
      {
        step: 5,
        label: "Markov Λ_k",
        status: calc.lambdaK >= 4 ? "warn" : "ok",
        detail: `Transition likelihood ratio Λ_k=${calc.lambdaK.toFixed(2)} for state ${claimedState}.`,
      },
      {
        step: 6,
        label: "Decision Gate",
        status:
          calc.decision === "APPROVE"
            ? "ok"
            : calc.decision === "REVIEW"
              ? "warn"
              : "error",
        detail: `${calc.decision} — ${calc.evidence}`,
      },
    ];
  }, [mu, sigma, claimAmount, claimedState, calc]);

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
      title="EquiScale Actuarial & Fraud Gate Simulator"
      subtitle="Adjust rider distribution and claim sliders to live-compute VaR, entropy η, Modified Z̃, and Markov Λ_k."
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="flex flex-col gap-1 font-mono text-[10.5px] text-[var(--muted)]">
              <span>Rider μ̂ᵢ: ${mu}/wk</span>
              <input
                type="range"
                min={200}
                max={900}
                step={25}
                value={mu}
                onChange={(e) => setMu(Number(e.target.value))}
                className="accent-[var(--accent)]"
              />
            </label>
            <label className="flex flex-col gap-1 font-mono text-[10.5px] text-[var(--muted)]">
              <span>Rider σ̂ᵢ: ${sigma}</span>
              <input
                type="range"
                min={20}
                max={250}
                step={5}
                value={sigma}
                onChange={(e) => setSigma(Number(e.target.value))}
                className="accent-[var(--accent)]"
              />
            </label>
            <label className="flex flex-col gap-1 font-mono text-[10.5px] text-[var(--muted)]">
              <span>Claim Cᵢ: ${claimAmount}</span>
              <input
                type="range"
                min={0}
                max={700}
                step={10}
                value={claimAmount}
                onChange={(e) => setClaimAmount(Number(e.target.value))}
                className="accent-[var(--accent)]"
              />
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
              <input
                type="checkbox"
                checked={zeroMadMode}
                onChange={(e) => setZeroMadMode(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              Simulate Zero-MAD (MAD = 0)
            </label>
          </div>
        </div>
      }
      banner={
        zeroMadMode ? (
          <div className="rounded-[8px] border border-[#D97706]/40 bg-[#D97706]/10 px-3 py-2 font-mono text-[11px] text-[#D97706] dark:border-[#FBBF24]/40 dark:bg-[#FBBF24]/10 dark:text-[#FBBF24]">
            Zero-MAD Fallback Active: historical claim spread is 0. Substituting σ̂ fallback guard to prevent division by zero; escalated for manual review.
          </div>
        ) : undefined
      }
      metrics={
        <>
          <MetricCard label="Weekly Premium" value={`$${calc.weeklyPremium}/wk`} />
          <MetricCard label="L / L_k^ins" value={`$${calc.rawLoss} / $${calc.insuredLoss}`} />
          <MetricCard label="PMF VaR / η" value={`$${calc.var85} / ${calc.eta.toFixed(2)}`} />
          <MetricCard
            label={`Decision (Z̃=${calc.zTilde.toFixed(2)} · Λ=${calc.lambdaK.toFixed(2)})`}
            value={calc.decision}
            tone={
              calc.decision === "APPROVE"
                ? "good"
                : calc.decision === "REVIEW"
                  ? "warn"
                  : "bad"
            }
          />
        </>
      }
      nodes={NODES}
      activeNodeId={stepIndex >= 0 ? NODES[stepIndex]?.id ?? null : null}
      visitedIds={stepIndex >= 0 ? NODES.slice(0, stepIndex + 1).map((n) => n.id) : []}
      warningNodeId={zeroMadMode ? "mad" : calc.decision === "REVIEW" ? "decision" : null}
      errorNodeId={calc.decision === "FLAG" ? "decision" : null}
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

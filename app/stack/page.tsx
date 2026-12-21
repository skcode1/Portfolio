import type { Metadata } from "next";
import { Stack } from "@/components/Stack";
import { Principles } from "@/components/Principles";

export const metadata: Metadata = {
  title: "Stack",
  description:
    "Languages, AI/ML frameworks, backend infrastructure, frontend tooling, and DevOps stack used by Soumik Kar.",
};

export default function StackPage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <header className="mx-auto max-w-[1440px] px-[5%] pb-6 pt-10 sm:px-10 sm:pt-14 lg:px-[72px] xl:px-[96px]">
        <h1 className="section-heading text-[var(--fg)]">
          Technical stack.{" "}
          <span className="text-[var(--accent)]">Built to ship.</span>
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
          Production runtimes, guarded inference orchestration, relational and
          in-memory stores, and frontend primitives used across shipped systems.
        </p>
      </header>

      <Stack hideHeading />
      <div className="mt-4 w-full">
        <Principles />
      </div>
    </div>
  );
}

import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProofStrip } from "@/components/ProofStrip";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { Experience } from "@/components/Experience";
import { Stack } from "@/components/Stack";
import { Principles } from "@/components/Principles";
import { About } from "@/components/About";
import { Archive } from "@/components/Archive";
import { Contact } from "@/components/Contact";
import { CommandPalette } from "@/components/CommandPalette";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-bg text-fg">
      {/* 1. Sticky Header */}
      <Header />

      <main id="main-content">
        {/* 2. Hero Bento Grid */}
        <Hero />

        {/* 3. Proof Strip */}
        <ProofStrip />

        {/* 4. Flagship Case Studies (Staggered 2-column grid) */}
        <section
          id="work"
          aria-labelledby="work-heading"
          className="mx-auto max-w-container scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="type-mono-label text-accent">Selected Work</p>
              <h2 id="work-heading" className="type-h2 mt-2 text-fg">
                Flagship Case Studies
              </h2>
            </div>
            <p className="font-mono text-xs text-muted">
              Toggle Overview / Architecture on any card
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
            {FLAGSHIP_PROJECTS.map((project, index) => {
              const isLead = index === 0;
              const isRightStagger = index === 2 || index === 4;
              return (
                <CaseStudyCard
                  key={project.slug}
                  project={project}
                  className={`${isLead ? "lg:col-span-2" : ""} ${
                    isRightStagger ? "lg:mt-6" : ""
                  }`}
                />
              );
            })}
          </div>
        </section>

        {/* 5. Experience Timeline */}
        <Experience />

        {/* 6. Technical Stack */}
        <Stack />

        {/* 7. Engineering Telemetry: Focus & Principles */}
        <Principles />

        {/* 8. About, Education & Certifications */}
        <About />

        {/* 9. Archive & Utilities */}
        <Archive />

        {/* 10. Contact & Footer */}
        <Contact />
      </main>

      <CommandPalette />
    </div>
  );
}

import Link from "next/link";
import { Hero } from "@/components/Hero";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { Principles } from "@/components/Principles";
import { Stack } from "@/components/Stack";
import { Experience } from "@/components/Experience";
import { Archive } from "@/components/Archive";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  const flagshipProjects = FLAGSHIP_PROJECTS.slice(0, 5);

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* 1. Hero / Intro Block (100dvh full-viewport lock) */}
      <Hero />

      {/* 2. Featured Work: 2-Column Flagship Case Study Grid */}
      <section
        id="work"
        className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-[var(--line)] px-[5%] py-16 sm:px-10 sm:py-20 lg:px-[72px] xl:px-[96px]"
      >
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="type-section-title text-[var(--fg)]">
            Clean architecture.{" "}
            <span className="text-[var(--accent)]">Real systems.</span>
          </h2>
          <p className="font-mono text-xs text-[var(--muted)]">
            <strong className="font-semibold text-[var(--fg)]">
              9.94 CGPA
            </strong>{" "}
            · B.Tech CSE @ SRMIST
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {flagshipProjects.map((project, index) => (
            <CaseStudyCard
              key={project.slug}
              project={project}
              className={index === 0 ? "lg:col-span-2" : ""}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:justify-start">
          <Link
            href="/projects"
            className="sculpted-cta-pill group font-sans text-[15px] font-light tracking-[0.01em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            <span>Explore All Projects &amp; Lab</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </section>

      {/* 3. Lab: Focus, Principles, Architecture & Stack */}
      <Principles />
      <Stack />

      {/* 4. Open Source, Experience & Repository Archive */}
      <div id="open-source" className="scroll-mt-24">
        <Experience />
        <Archive />
      </div>

      {/* 5. About & Credentials */}
      <About />

      {/* 6. Contact & Footer */}
      <Contact />
    </div>
  );
}

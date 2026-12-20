import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { CopyButton } from "@/components/CopyButton";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

const PROJECT_BANNER_CONTRAST: Record<
  string,
  {
    isLight: boolean;
    title: string;
    subtitle: string;
    eyebrow: string;
    dot: string;
    accentColor: string;
    badge: string;
    button: string;
    emblem: string;
    emblemSub: string;
    commandBox: string;
    divider: string;
  }
> = {
  // 01 Clarify-AI (Light cream/peach → crisp dark ink)
  "clarify-ai": {
    isLight: true,
    title: "text-[#14110F]",
    subtitle: "text-[#3D3126]",
    eyebrow: "text-[#5C4633]",
    dot: "bg-[#B45309]",
    accentColor: "#D97706",
    badge: "border-[#14110F]/15 bg-[#14110F]/[0.06] text-[#2D221A]",
    button:
      "border-[#14110F]/20 bg-white/80 text-[#14110F] hover:bg-white hover:border-[#14110F]/40",
    emblem: "border-[#14110F]/15 bg-white/85 text-[#14110F]",
    emblemSub: "text-[#5C4633]",
    commandBox: "border-[#14110F]/15 bg-[#14110F] text-[#FBF5EC]",
    divider: "border-[#14110F]/12",
  },
  // 02 Maritime Oil Spill Detection (Warm amber → crisp dark ink)
  "maritime-oil-spill": {
    isLight: true,
    title: "text-[#14110F]",
    subtitle: "text-[#382714]",
    eyebrow: "text-[#4D3418]",
    dot: "bg-[#7C2D12]",
    accentColor: "#C26D1F",
    badge: "border-[#14110F]/15 bg-[#14110F]/[0.07] text-[#2A1B0E]",
    button:
      "border-[#14110F]/25 bg-white/80 text-[#14110F] hover:bg-white hover:border-[#14110F]/45",
    emblem: "border-[#14110F]/15 bg-white/85 text-[#14110F]",
    emblemSub: "text-[#4D3418]",
    commandBox: "border-[#14110F]/15 bg-[#14110F] text-[#FFF4E5]",
    divider: "border-[#14110F]/15",
  },
  // 03 EquiScale (Vibrant orange → crisp deep espresso dark ink)
  equiscale: {
    isLight: true,
    title: "text-[#140E09]",
    subtitle: "text-[#2E1E10]",
    eyebrow: "text-[#3D2512]",
    dot: "bg-[#140E09]",
    accentColor: "#D96617",
    badge: "border-[#140E09]/20 bg-[#140E09]/[0.08] text-[#1F150C]",
    button:
      "border-[#140E09]/25 bg-white/85 text-[#140E09] hover:bg-white hover:border-[#140E09]/45",
    emblem: "border-[#140E09]/20 bg-white/90 text-[#140E09]",
    emblemSub: "text-[#3D2512]",
    commandBox: "border-[#140E09]/20 bg-[#140E09] text-[#FFF2E6]",
    divider: "border-[#140E09]/15",
  },
  // 04 NLDB Engine (Burnt orange → crisp pure white)
  "nldb-engine": {
    isLight: false,
    title: "text-[#FFFFFF]",
    subtitle: "text-[#FFF3EB]",
    eyebrow: "text-[#FFE4D1]",
    dot: "bg-[#FFFFFF]",
    accentColor: "#E2541F",
    badge: "border-white/25 bg-black/25 text-white",
    button:
      "border-white/30 bg-black/25 text-white hover:bg-black/40 hover:border-white/50",
    emblem: "border-white/30 bg-black/30 text-white",
    emblemSub: "text-[#FFE4D1]",
    commandBox: "border-white/25 bg-black/40 text-white",
    divider: "border-white/20",
  },
  // 05 Enterprise Logistics Platform (Deep rust → crisp pure white)
  "enterprise-logistics": {
    isLight: false,
    title: "text-[#FFFFFF]",
    subtitle: "text-[#FBECE6]",
    eyebrow: "text-[#F7D7C8]",
    dot: "bg-[#FDBA74]",
    accentColor: "#9A2E10",
    badge: "border-white/20 bg-black/25 text-white",
    button:
      "border-white/25 bg-black/25 text-white hover:bg-black/40 hover:border-white/45",
    emblem: "border-white/25 bg-black/30 text-white",
    emblemSub: "text-[#F7D7C8]",
    commandBox: "border-white/20 bg-black/40 text-white",
    divider: "border-white/15",
  },
  // 06 NXTGEN'26 / Archive Lab (Dark espresso → crisp pure white)
  "nxtgen-26": {
    isLight: false,
    title: "text-[#FFFFFF]",
    subtitle: "text-[#F0E3DC]",
    eyebrow: "text-[#E5CFC3]",
    dot: "bg-[#FDBA74]",
    accentColor: "#5E2110",
    badge: "border-white/20 bg-white/[0.08] text-[#F5ECE7]",
    button:
      "border-white/25 bg-white/10 text-white hover:bg-white/20 hover:border-white/45",
    emblem: "border-white/25 bg-white/10 text-white",
    emblemSub: "text-[#E5CFC3]",
    commandBox: "border-white/20 bg-black/45 text-[#F5ECE7]",
    divider: "border-white/15",
  },
};

export function generateStaticParams() {
  return FLAGSHIP_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.number} ${project.title}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const index = FLAGSHIP_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) {
    notFound();
  }

  const project = FLAGSHIP_PROJECTS[index];
  const prevProject = index > 0 ? FLAGSHIP_PROJECTS[index - 1] : undefined;
  const nextProject =
    index < FLAGSHIP_PROJECTS.length - 1
      ? FLAGSHIP_PROJECTS[index + 1]
      : undefined;

  const tone =
    PROJECT_BANNER_CONTRAST[project.slug] ??
    PROJECT_BANNER_CONTRAST["clarify-ai"];

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <div className="mx-auto max-w-[1440px] px-[5%] pb-24 pt-10 sm:px-10 lg:px-[72px] xl:px-[96px]">
        {/* Top Back Navigation */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#4A4642] transition-colors hover:text-[var(--accent)] dark:text-[#C4C4CC] dark:hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Projects</span>
          </Link>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#5C5650] dark:text-[#A1A1AA]">
            Source: {project.source}
          </span>
        </div>

        {/* Full-Width Dynamic Folder Gradient Banner with Explicit WCAG Contrast */}
        <section
          data-folder={project.number}
          aria-labelledby="project-title"
          className="folder-gradient-cover relative overflow-hidden rounded-[18px] border border-black/10 p-6 shadow-[0_8px_28px_rgba(0,0,0,0.08)] dark:border-white/15 sm:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4 sm:gap-5">
              {/* Squircle Emblem */}
              <div
                className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-[14px] border backdrop-blur-sm sm:h-16 sm:w-16 ${tone.emblem}`}
              >
                <span className="font-mono text-sm font-semibold">
                  {project.emblem}
                </span>
                <span className={`font-mono text-[10px] ${tone.emblemSub}`}>
                  {project.number}
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${tone.dot}`}
                  />
                  <span
                    className={`font-mono text-[11px] font-semibold uppercase tracking-[0.1em] ${tone.eyebrow}`}
                  >
                    {project.eyebrowOutcome}
                  </span>
                </div>

                <h1
                  id="project-title"
                  className={`mt-2 font-sans text-2xl font-semibold tracking-[-0.025em] sm:text-4xl ${tone.title}`}
                >
                  {project.title}
                </h1>

                <p
                  className={`mt-2.5 max-w-[62ch] font-sans text-[15px] leading-relaxed sm:text-base ${tone.subtitle}`}
                >
                  {project.summary}
                </p>
              </div>
            </div>

            {/* Links & Optional Install Command */}
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-xs font-medium backdrop-blur-sm transition-colors ${tone.button}`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>

              {project.commandSnippet && (
                <div
                  className={`flex items-center gap-2 rounded-[10px] border px-3.5 py-2 ${tone.commandBox}`}
                >
                  <code className="font-mono text-xs font-medium">
                    $ {project.commandSnippet}
                  </code>
                  <CopyButton
                    value={project.commandSnippet}
                    label="Copy"
                    iconOnly
                    className="border-0 bg-transparent px-1 py-0.5 text-current hover:bg-white/10"
                  />
                </div>
              )}
            </div>
          </div>

          <ul
            aria-label="Technologies used"
            className={`mt-6 flex flex-wrap gap-2 border-t pt-5 ${tone.divider}`}
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className={`rounded-[6px] border px-2.5 py-1 font-mono text-[11.5px] font-medium backdrop-blur-sm ${tone.badge}`}
              >
                {tag}
              </li>
            ))}
          </ul>
        </section>

        {/* Enterprise Architectural Spec Grid: Problem / Decision / Trade-off / Outcome */}
        <section
          aria-label="Case study analysis"
          className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {[
            { label: "Problem", body: project.problem },
            { label: "Decision", body: project.decision },
            { label: "Trade-off", body: project.tradeoff },
            { label: "Outcome", body: project.outcome },
          ].map((item) => (
            <div
              key={item.label}
              style={{ borderTopColor: tone.accentColor }}
              className="rounded-[12px] border border-black/10 border-t-[3px] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:border-white/10 dark:bg-[#121215]"
            >
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6560] dark:text-[#A1A1AA]">
                {item.label}
              </div>
              <p className="mt-2.5 font-sans text-[14.5px] font-normal leading-[1.65] text-[#1A1918] dark:text-[#E4E4E7]">
                {item.body}
              </p>
            </div>
          ))}
        </section>

        {/* Interactive System Architecture Pipeline */}
        <section
          id="architecture"
          aria-labelledby="architecture-heading"
          className="mt-8 rounded-[12px] border border-black/10 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:border-white/10 dark:bg-[#121215] sm:p-8"
        >
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6560] dark:text-[#A1A1AA]">
                System Pipeline
              </p>
              <h2
                id="architecture-heading"
                className="mt-1 font-sans text-lg font-semibold tracking-[-0.015em] text-[#1A1918] dark:text-[#F4F4F5]"
              >
                Interactive Architecture
              </h2>
            </div>
            <span className="font-mono text-xs text-[#6B6560] dark:text-[#A1A1AA]">
              {project.category} · {project.year}
            </span>
          </div>

          <ArchitectureDiagram
            projectTitle={project.title}
            nodes={project.architecture.nodes}
            edges={project.architecture.edges}
          />
        </section>

        {/* Previous / Next Case Study Pagination */}
        <nav
          aria-label="Project pagination"
          className="mt-8 grid gap-3 sm:grid-cols-2"
        >
          <div>
            {prevProject && (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="flex items-center justify-between rounded-[12px] border border-black/10 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:border-black/25 dark:border-white/10 dark:bg-[#121215] dark:hover:border-white/25"
              >
                <div>
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6B6560] dark:text-[#A1A1AA]">
                    Previous
                  </div>
                  <div className="mt-1 font-sans text-sm font-semibold text-[#1A1918] dark:text-[#F4F4F5]">
                    {prevProject.number} — {prevProject.title}
                  </div>
                </div>
                <ArrowLeft
                  className="h-4 w-4 shrink-0 text-[#6B6560] dark:text-[#A1A1AA]"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>

          <div>
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="flex items-center justify-between rounded-[12px] border border-black/10 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:border-black/25 dark:border-white/10 dark:bg-[#121215] dark:hover:border-white/25"
              >
                <div>
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6B6560] dark:text-[#A1A1AA]">
                    Next
                  </div>
                  <div className="mt-1 font-sans text-sm font-semibold text-[#1A1918] dark:text-[#F4F4F5]">
                    {nextProject.number} — {nextProject.title}
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#6B6560] dark:text-[#A1A1AA]"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </nav>
      </div>

      <footer className="border-t border-[var(--line)] py-8">
        <div className="mx-auto max-w-[1440px] px-[5%] text-xs text-[var(--muted)] sm:px-10 lg:px-[72px] xl:px-[96px]">
          <span className="font-mono">{PROFILE.footer}</span>
        </div>
      </footer>
    </div>
  );
}

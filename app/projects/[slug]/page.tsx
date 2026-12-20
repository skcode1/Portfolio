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

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <div className="mx-auto max-w-[1440px] px-[5%] pb-24 pt-10 sm:px-10 lg:px-[72px] xl:px-[96px]">
        {/* Top Back Navigation */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Projects</span>
          </Link>
          <span className="type-mono-label text-[var(--muted)]">
            Source: {project.source}
          </span>
        </div>

        {/* Full-Width Dynamic Folder Gradient Banner */}
        <section
          data-folder={project.number}
          aria-labelledby="project-title"
          className="folder-gradient-cover relative overflow-hidden rounded-[20px] border border-[var(--line)] p-4 sm:p-8"
        >
          <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)]/92 p-6 backdrop-blur-md sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex items-start gap-4 sm:gap-5">
                {/* Squircle Emblem */}
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-[16px] border border-[var(--line-strong)] bg-[var(--surface-2)] shadow-[0_6px_18px_rgba(0,0,0,0.12)] sm:h-16 sm:w-16">
                  <span className="font-mono text-sm font-semibold text-[var(--fg)]">
                    {project.emblem}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--muted)]">
                    {project.number}
                  </span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        project.hasMeasuredOutcome
                          ? "bg-[var(--accent)]"
                          : "bg-[var(--muted)]"
                      }`}
                    />
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--muted)]">
                      {project.eyebrowOutcome}
                    </span>
                  </div>

                  <h1
                    id="project-title"
                    className="mt-2 font-sans text-2xl font-semibold tracking-[-0.025em] text-[var(--fg)] sm:text-4xl"
                  >
                    {project.title}
                  </h1>

                  <p className="mt-2 max-w-[62ch] text-base text-[var(--muted)]">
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
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--surface-2)] px-4 py-2 font-mono text-xs text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>

                {project.commandSnippet && (
                  <div className="flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-3 py-1.5">
                    <code className="font-mono text-xs text-[var(--fg)]">
                      $ {project.commandSnippet}
                    </code>
                    <CopyButton
                      value={project.commandSnippet}
                      label="Copy"
                      iconOnly
                      className="border-0 bg-transparent px-1 py-0.5"
                    />
                  </div>
                )}
              </div>
            </div>

            <ul
              aria-label="Technologies used"
              className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--line)] pt-4"
            >
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--muted)]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Structured Problem / Decision / Trade-off / Outcome */}
        <section
          aria-label="Case study analysis"
          className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6">
            <div className="type-mono-label text-[var(--muted)]">Problem</div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--fg)] sm:text-[15px]">
              {project.problem}
            </p>
          </div>

          <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6">
            <div className="type-mono-label text-[var(--muted)]">Decision</div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--fg-body)] sm:text-[15px]">
              {project.decision}
            </p>
          </div>

          <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6">
            <div className="type-mono-label text-[var(--muted)]">
              Trade-off
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
              {project.tradeoff}
            </p>
          </div>

          <div
            className={
              project.hasMeasuredOutcome
                ? "rounded-[14px] border border-[var(--accent)]/35 bg-[var(--accent-soft)] p-6"
                : "rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6"
            }
          >
            <div
              className={`type-mono-label ${
                project.hasMeasuredOutcome
                  ? "text-[var(--accent)]"
                  : "text-[var(--muted)]"
              }`}
            >
              Outcome
            </div>
            <p
              className={`mt-2 text-sm leading-relaxed sm:text-[15px] ${
                project.hasMeasuredOutcome
                  ? "font-medium text-[var(--fg)]"
                  : "text-[var(--fg-body)]"
              }`}
            >
              {project.outcome}
            </p>
          </div>
        </section>

        {/* Interactive System Architecture Pipeline */}
        <section
          id="architecture"
          aria-labelledby="architecture-heading"
          className="mt-8 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8"
        >
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="type-mono-label text-[var(--muted)]">
                System Pipeline
              </p>
              <h2
                id="architecture-heading"
                className="type-h3 mt-1 text-[var(--fg)]"
              >
                Interactive Architecture
              </h2>
            </div>
            <span className="font-mono text-xs text-[var(--muted)]">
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
                className="flex items-center justify-between rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--surface-hover)]"
              >
                <div>
                  <div className="type-mono-label text-[var(--muted)]">
                    Previous
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[var(--fg)]">
                    {prevProject.number} — {prevProject.title}
                  </div>
                </div>
                <ArrowLeft
                  className="h-4 w-4 shrink-0 text-[var(--muted)]"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>

          <div>
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="flex items-center justify-between rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--surface-hover)]"
              >
                <div>
                  <div className="type-mono-label text-[var(--muted)]">
                    Next
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[var(--fg)]">
                    {nextProject.number} — {nextProject.title}
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[var(--muted)]"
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

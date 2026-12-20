import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { Header } from "@/components/Header";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { CommandPalette } from "@/components/CommandPalette";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FLAGSHIP_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: `${project.number} ${project.title}`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const index = FLAGSHIP_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) {
    notFound();
  }

  const project = FLAGSHIP_PROJECTS[index];
  const prevProject =
    index > 0 ? FLAGSHIP_PROJECTS[index - 1] : undefined;
  const nextProject =
    index < FLAGSHIP_PROJECTS.length - 1
      ? FLAGSHIP_PROJECTS[index + 1]
      : undefined;

  return (
    <div id="top" className="min-h-screen bg-bg text-fg">
      <Header />

      <main
        id="main-content"
        className="mx-auto max-w-[1120px] px-6 py-12 sm:py-16"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to all case studies</span>
          </Link>
          <span className="type-mono-label text-muted">
            Source: {project.source}
          </span>
        </div>

        <CaseStudyCard project={project} variant="full" />

        <nav
          aria-label="Case study pagination"
          className="mt-8 grid gap-3 sm:grid-cols-2"
        >
          <div>
            {prevProject && (
              <Link
                href={`/work/${prevProject.slug}`}
                className="flex items-center justify-between rounded-card border border-line bg-surface p-4 transition-colors hover:border-line-strong hover:bg-surface-hover"
              >
                <div>
                  <div className="type-mono-label text-muted">Previous</div>
                  <div className="mt-1 text-sm font-semibold text-fg">
                    {prevProject.number} — {prevProject.title}
                  </div>
                </div>
                <ArrowLeft
                  className="h-4 w-4 shrink-0 text-muted"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>

          <div>
            {nextProject && (
              <Link
                href={`/work/${nextProject.slug}`}
                className="flex items-center justify-between rounded-card border border-line bg-surface p-4 transition-colors hover:border-line-strong hover:bg-surface-hover"
              >
                <div>
                  <div className="type-mono-label text-muted">Next</div>
                  <div className="mt-1 text-sm font-semibold text-fg">
                    {nextProject.number} — {nextProject.title}
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-muted"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </nav>
      </main>

      <footer className="border-t border-[var(--border-subtle)] py-8">
        <div className="mx-auto max-w-[1120px] px-6 text-xs text-[var(--text-secondary)]">
          <span className="font-mono">{PROFILE.footer}</span>
        </div>
      </footer>

      <CommandPalette />
    </div>
  );
}

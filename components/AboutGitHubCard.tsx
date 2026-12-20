import Link from "next/link";
import { ArrowUpRight, Github, Package, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface GitHubUserResponse {
  public_repos?: number;
  followers?: number;
  following?: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
}

async function fetchGitHubSummary(): Promise<{
  user: GitHubUserResponse | null;
  repos: GitHubRepo[];
}> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/skcode1", {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github+json" },
        signal: AbortSignal.timeout(3000),
      }),
      fetch(
        "https://api.github.com/users/skcode1/repos?sort=updated&per_page=4",
        {
          next: { revalidate: 3600 },
          headers: { Accept: "application/vnd.github+json" },
          signal: AbortSignal.timeout(3000),
        }
      ),
    ]);

    const user = userRes.ok
      ? ((await userRes.json()) as GitHubUserResponse)
      : null;
    const reposData = reposRes.ok
      ? ((await reposRes.json()) as GitHubRepo[])
      : [];

    return {
      user,
      repos: Array.isArray(reposData) ? reposData.slice(0, 4) : [],
    };
  } catch {
    return { user: null, repos: [] };
  }
}

const HIGHLIGHTS = [
  {
    title: "Clarify-AI",
    meta: "PyPI · <50 MB",
    description:
      "PyTorch-free local image upscaling and restoration on ONNX Runtime with 256×256 overlap tiling and SHA-256 model caching.",
    href: "/projects/clarify-ai",
    external: false,
    stack: ["Python", "ONNX Runtime", "OpenCV"],
    icon: "package" as const,
  },
  {
    title: "Clarify-AI-MCP",
    meta: "PyPI · FastMCP",
    description:
      "Async stdio Model Context Protocol server exposing 4 local image-restoration tools directly to coding and AI agents.",
    href: PROFILE.links.pypiClarifyMcp.href,
    external: true,
    stack: ["FastMCP", "Python", "stdio"],
    icon: "package" as const,
  },
  {
    title: "NLDB Engine",
    meta: "Guarded SQL",
    description:
      "Natural-language database interface with AST/regex edge guardrails, SHA-256 HITL state verification, and RedisStack caching.",
    href: "/projects/nldb-engine",
    external: false,
    stack: ["FastAPI", "RedisStack", "AST"],
    icon: "shield" as const,
  },
] as const;

export async function AboutGitHubCard() {
  const { user, repos } = await fetchGitHubSummary();

  return (
    <div className="rounded-[20px] border border-[#5A3A22]/15 bg-gradient-to-br from-white/75 via-[#F7F3EC]/70 to-[#DFD7CE]/45 p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),0_12px_30px_rgba(0,0,0,0.06)] backdrop-blur-md dark:border-white/15 dark:from-[#1B1917]/85 dark:via-[#151412]/80 dark:to-[#11100F]/85 sm:p-8">
      {/* Header Row */}
      <div className="flex flex-col gap-4 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#1A1918] text-[#F6F2EE] shadow-sm dark:bg-[#F2E0C7] dark:text-[#1A1918]">
            <Github className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <div className="flex items-baseline gap-2">
              <h3 className="font-sans text-xl font-semibold text-[#1A1918] dark:text-[#F6F6F4]">
                @skcode1
              </h3>
              <span className="font-amatic text-[22px] font-bold leading-none text-[#5A3A22] dark:text-[#C08B63]">
                Open Source
              </span>
            </div>
            <p className="mt-0.5 text-sm text-[var(--muted)]">
              Open Source Connect Global Campus Lead &amp; Mentor · 2 published
              PyPI packages.
            </p>
          </div>
        </div>

        <a
          href={PROFILE.links.github.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#5A3A22]/25 bg-[#5A3A22] px-4 py-2 font-mono text-[11.5px] font-medium text-[#F6F2EE] transition-colors hover:bg-[#3D2818] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 dark:border-[#C08B63]/35 dark:bg-[#C08B63] dark:text-[#09090B] dark:hover:bg-[#D4A07A]"
        >
          <span>View GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Live Public GitHub Stats (shown only when API responds cleanly — zero invented numbers) */}
      {user &&
        (typeof user.public_repos === "number" ||
          typeof user.followers === "number") && (
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-[12px] border border-[#5A3A22]/15 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                Public Repos
              </p>
              <p className="mt-1 font-sans text-2xl font-semibold text-[#1A1918] tabular-nums dark:text-[#F6F6F4]">
                {user.public_repos ?? "—"}
              </p>
            </div>
            <div className="rounded-[12px] border border-[#5A3A22]/15 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                Followers
              </p>
              <p className="mt-1 font-sans text-2xl font-semibold text-[#1A1918] tabular-nums dark:text-[#F6F6F4]">
                {user.followers ?? "—"}
              </p>
            </div>
            <div className="rounded-[12px] border border-[#5A3A22]/15 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                Following
              </p>
              <p className="mt-1 font-sans text-2xl font-semibold text-[#1A1918] tabular-nums dark:text-[#F6F6F4]">
                {user.following ?? "—"}
              </p>
            </div>
          </div>
        )}

      {/* Key Project Highlights */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {HIGHLIGHTS.map((item) => {
          const inner = (
            <>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] bg-[#DFD7CE]/75 text-[#5A3A22] dark:bg-[#F2E0C7]/90 dark:text-[#5A3A22]">
                    {item.icon === "package" ? (
                      <Package className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <span className="font-mono text-[10.5px] text-[#5A3A22] dark:text-[#C08B63]">
                    {item.meta}
                  </span>
                </div>
                <h4 className="mt-3 flex items-center justify-between gap-2 font-sans text-[16px] font-semibold text-[#1A1918] dark:text-[#F6F6F4]">
                  <span>{item.title}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#5A3A22] dark:group-hover:text-[#C08B63]"
                    aria-hidden="true"
                  />
                </h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#5A3A22]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#5A3A22] dark:bg-[#C08B63]/15 dark:text-[#F2E0C7]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </>
          );

          const cardClass =
            "group flex flex-col justify-between rounded-[14px] border border-[#5A3A22]/15 bg-white/65 p-5 transition-transform duration-200 hover:-translate-y-1 hover:border-[#5A3A22]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:border-white/10 dark:bg-white/5 dark:hover:border-white/25";

          return item.external ? (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cardClass}
            >
              {inner}
            </a>
          ) : (
            <Link key={item.title} href={item.href} className={cardClass}>
              {inner}
            </Link>
          );
        })}
      </div>

      {/* Recently Updated Public Repositories (only when GitHub API returns live repos) */}
      {repos.length > 0 && (
        <div className="mt-6 border-t border-[var(--line)] pt-5">
          <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
            Recently updated on GitHub
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-[10px] border border-[#5A3A22]/10 bg-white/50 px-3.5 py-2.5 text-sm transition-colors hover:border-[#5A3A22]/30 hover:bg-white/75 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono text-[12.5px] font-medium text-[#1A1918] dark:text-[#F6F6F4]">
                    {repo.name}
                  </p>
                  {repo.description && (
                    <p className="truncate text-[11.5px] text-[var(--muted)]">
                      {repo.description}
                    </p>
                  )}
                </div>
                {repo.language && (
                  <span className="shrink-0 rounded-full bg-[#5A3A22]/10 px-2 py-0.5 font-mono text-[10px] text-[#5A3A22] dark:bg-[#C08B63]/15 dark:text-[#F2E0C7]">
                    {repo.language}
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

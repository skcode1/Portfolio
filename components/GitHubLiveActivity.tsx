"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookMarked,
  ExternalLink,
  GitCommitHorizontal,
  GitFork,
  Github,
} from "lucide-react";

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type YearData = {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
};

type CommitRepo = {
  name: string;
  commits: number;
  url: string;
};

type CreatedRepo = {
  name: string;
  language: string;
  date: string;
  isFork?: boolean;
  url: string;
};

type GitHubEvent = {
  type?: string;
  repo?: { name?: string };
  payload?: { size?: number; commits?: unknown[] };
};

type GitHubRepoPayload = {
  full_name?: string;
  language?: string | null;
  created_at?: string;
  fork?: boolean;
  html_url?: string;
};

const YEARS = [2026, 2025, 2024, 2023] as const;

const FALLBACK_STATS_2026 = {
  total: 336,
  commitsPct: 86,
  prPct: 14,
  issuesPct: 0,
  reviewPct: 0,
  monthLabel: "December 2026",
  contributedRepos: [
    "skcode1/LMS",
    "skcode1/Risk-Assessment-Agent",
    "skcode1/Utility-Belt",
  ],
  otherRepoCount: 26,
  commitRepos: [
    {
      name: "skcode1/LMS",
      commits: 80,
      url: "https://github.com/skcode1/LMS",
    },
    {
      name: "skcode1/Risk-Assessment-Agent",
      commits: 16,
      url: "https://github.com/skcode1/Risk-Assessment-Agent",
    },
    {
      name: "AyanBis/infiltrix-web",
      commits: 7,
      url: "https://github.com/AyanBis/infiltrix-web",
    },
  ] as CommitRepo[],
  createdRepos: [
    {
      name: "skcode1/Portfolio",
      language: "TypeScript",
      date: "Dec 11",
      url: "https://github.com/skcode1/Portfolio",
    },
    {
      name: "skcode1/infiltrix-web",
      language: "JavaScript",
      date: "Dec 10",
      isFork: true,
      url: "https://github.com/skcode1/infiltrix-web",
    },
  ] as CreatedRepo[],
};

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  Python: "#3572A5",
  Java: "#B07219",
  HTML: "#E34C26",
  CSS: "#563D7C",
};

const HEAT_LIGHT = ["#EAE5DD", "#DCC2A8", "#C19169", "#8A5632", "#4E2C16"];
const HEAT_DARK = ["#1E1A17", "#4A3222", "#7A4F31", "#B07D56", "#E2BC98"];

export function GitHubLiveActivity() {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [totalCount, setTotalCount] = useState<number>(
    FALLBACK_STATS_2026.total
  );
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const [isDark, setIsDark] = useState(false);

  const [commitRepos, setCommitRepos] = useState<CommitRepo[]>(
    FALLBACK_STATS_2026.commitRepos
  );
  const [createdRepos, setCreatedRepos] = useState<CreatedRepo[]>(
    FALLBACK_STATS_2026.createdRepos
  );
  const [activityPct, setActivityPct] = useState({
    commits: FALLBACK_STATS_2026.commitsPct,
    prs: FALLBACK_STATS_2026.prPct,
    issues: FALLBACK_STATS_2026.issuesPct,
    review: FALLBACK_STATS_2026.reviewPct,
  });

  // Track active light/dark theme via data-theme attribute
  useEffect(() => {
    const syncTheme = () =>
      setIsDark(document.documentElement.dataset.theme === "dark");
    syncTheme();
    const obs = new MutationObserver(syncTheme);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => obs.disconnect();
  }, []);

  // Fetch live contribution calendar for the selected year
  useEffect(() => {
    let active = true;
    fetch(
      `https://github-contributions-api.jogruber.de/v4/skcode1?y=${selectedYear}`
    )
      .then((res) => res.json())
      .then((data: YearData) => {
        if (!active || !data.contributions?.length) return;
        setDays(data.contributions);
        const yearSum =
          data.total?.[String(selectedYear)] ??
          data.contributions.reduce((s, d) => s + d.count, 0);
        setTotalCount(yearSum);
      })
      .catch(() => {
        if (!active) return;
        setDays([]);
      });
    return () => {
      active = false;
    };
  }, [selectedYear]);

  // Fetch live recent public events to sync commits & created repos
  useEffect(() => {
    let active = true;
    fetch("https://api.github.com/users/skcode1/events/public?per_page=100")
      .then((res) => (res.ok ? res.json() : []))
      .then((events: GitHubEvent[]) => {
        if (!active || !Array.isArray(events) || events.length === 0) return;

        const commitMap = new Map<string, number>();
        let pushCount = 0;
        let prCount = 0;
        let issueCount = 0;
        let reviewCount = 0;

        for (const ev of events) {
          const repoName = ev.repo?.name ?? "";
          if (ev.type === "PushEvent" && repoName) {
            const c = ev.payload?.size ?? ev.payload?.commits?.length ?? 1;
            pushCount += c;
            commitMap.set(repoName, (commitMap.get(repoName) ?? 0) + c);
          } else if (ev.type === "PullRequestEvent") {
            prCount += 1;
          } else if (ev.type === "IssuesEvent") {
            issueCount += 1;
          } else if (ev.type === "PullRequestReviewEvent") {
            reviewCount += 1;
          }
        }

        const totalEvents = pushCount + prCount + issueCount + reviewCount;
        if (totalEvents > 0) {
          setActivityPct({
            commits: Math.round((pushCount / totalEvents) * 100),
            prs: Math.round((prCount / totalEvents) * 100),
            issues: Math.round((issueCount / totalEvents) * 100),
            review: Math.round((reviewCount / totalEvents) * 100),
          });
        }

        if (commitMap.size > 0) {
          const liveCommits = Array.from(commitMap.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4)
            .map(([name, commits]) => ({
              name,
              commits,
              url: `https://github.com/${name}`,
            }));
          setCommitRepos(liveCommits);
        }
      })
      .catch(() => {
        // Keep FALLBACK_STATS_2026 silently on rate limit / offline
      });

    fetch(
      "https://api.github.com/users/skcode1/repos?sort=created&per_page=2"
    )
      .then((res) => (res.ok ? res.json() : []))
      .then((repos: GitHubRepoPayload[]) => {
        if (!active || !Array.isArray(repos) || repos.length === 0) return;
        const parsed = repos
          .filter((r) => Boolean(r.full_name && r.html_url))
          .map((r) => ({
            name: r.full_name as string,
            language: r.language || "TypeScript",
            date: r.created_at
              ? new Date(r.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              : "",
            isFork: Boolean(r.fork),
            url: r.html_url as string,
          }));
        if (parsed.length > 0) setCreatedRepos(parsed);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  // Group days into weekly columns for the 53-week grid
  const weeks = useMemo(() => {
    if (!days.length) return [];
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      cols.push(days.slice(i, i + 7));
    }
    return cols;
  }, [days]);

  const maxCommits = Math.max(1, ...commitRepos.map((r) => r.commits));
  const totalShownCommits = commitRepos.reduce((s, r) => s + r.commits, 0);
  const colors = isDark ? HEAT_DARK : HEAT_LIGHT;

  // Radar crosshair coordinates (center = 100,100, radius = 64)
  const cx = 100;
  const cy = 100;
  const r = 64;
  const topY = cy - (activityPct.review / 100) * r;
  const rightX = cx + (activityPct.issues / 100) * r;
  const bottomY = cy + (activityPct.prs / 100) * r;
  const leftX = cx - (Math.max(activityPct.commits, 4) / 100) * r;

  return (
    <section
      aria-labelledby="oss-heading"
      className="flex flex-col gap-6 border-t border-[var(--line)] pt-16"
    >
      {/* Header matching site-wide split-brown style */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5A3A22] dark:text-[#C89B74]">
            Live public profile · @skcode1
          </p>
          <h2
            id="oss-heading"
            className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] font-medium tracking-[-0.03em] text-[var(--fg)]"
          >
            GitHub &amp;{" "}
            <span className="text-[#5A3A22] dark:text-[#C89B74]">
              open source.
            </span>
          </h2>
        </div>

        <a
          href="https://github.com/skcode1"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#5A3A22]/25 bg-white/80 px-4 py-1.5 font-mono text-[11px] font-semibold text-[#5A3A22] shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:border-white/15 dark:bg-white/10 dark:text-[#F2E0C7]"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          View GitHub
          <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
        </a>
      </div>

      {/* Main Grid: Calendar + Activity Overview (Left) | Year Switcher (Right) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_110px]">
        <div className="overflow-hidden rounded-[16px] border border-[#5A3A22]/15 bg-white/80 shadow-[0_8px_28px_rgba(0,0,0,0.06)] backdrop-blur-md dark:border-white/[0.12] dark:bg-[#121215]">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.08] px-5 py-4 dark:border-white/10">
            <h3 className="font-sans text-[15px] font-semibold text-[#1A1918] tabular-nums dark:text-[#F4F4F5]">
              {totalCount.toLocaleString()} contributions in {selectedYear}
            </h3>
            <span className="font-mono text-[10.5px] text-[#6B6560] tabular-nums dark:text-[#A1A1AA]">
              {hovered
                ? `${hovered.count} on ${hovered.date}`
                : "Hover any square for details"}
            </span>
          </div>

          {/* Heatmap Grid */}
          <div className="overflow-x-auto px-5 py-4">
            <div className="flex min-w-[680px] flex-col gap-2">
              <div className="flex gap-[4px]">
                {weeks.length > 0 ? (
                  weeks.map((week, wi) => (
                    <div key={wi} className="flex flex-col gap-[4px]">
                      {week.map((day) => (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={() => setHovered(day)}
                          onMouseLeave={() => setHovered(null)}
                          aria-label={`${day.count} contributions on ${day.date}`}
                          className="h-[11px] w-[11px] rounded-[2.5px] transition-transform hover:scale-125 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
                          style={{
                            backgroundColor: colors[day.level] ?? colors[0],
                          }}
                        />
                      ))}
                    </div>
                  ))
                ) : (
                  <p className="py-8 font-mono text-[11px] text-[#6B6560] dark:text-[#A1A1AA]">
                    Syncing live contributions for {selectedYear}…
                  </p>
                )}
              </div>

              {/* Legend */}
              <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#6B6560] dark:text-[#A1A1AA]">
                <span>
                  Synced with{" "}
                  <a
                    href="https://github.com/skcode1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                  >
                    github.com/skcode1
                  </a>
                </span>
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  {colors.map((hex) => (
                    <span
                      key={hex}
                      className="h-[10px] w-[10px] rounded-[2px]"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Overview Split: Contributed Repos | Crosshair Radar */}
          <div className="grid grid-cols-1 gap-6 border-t border-black/[0.08] px-5 py-5 dark:border-white/10 md:grid-cols-2">
            <div className="space-y-3">
              <h4 className="font-sans text-[14px] font-semibold text-[#1A1918] dark:text-[#F4F4F5]">
                Activity overview
              </h4>
              <p className="text-[13.5px] leading-relaxed text-[#4A4642] dark:text-[#B4B4BC]">
                Contributed to{" "}
                {FALLBACK_STATS_2026.contributedRepos.map((repo, idx) => (
                  <span key={repo}>
                    <a
                      href={`https://github.com/${repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#5A3A22] underline-offset-2 hover:underline dark:text-[#C89B74]"
                    >
                      {repo}
                    </a>
                    {idx < FALLBACK_STATS_2026.contributedRepos.length - 1
                      ? ", "
                      : " "}
                  </span>
                ))}
                and {FALLBACK_STATS_2026.otherRepoCount} other repositories
              </p>
            </div>

            {/* SVG Activity Crosshair Radar */}
            <div className="flex items-center justify-center">
              <svg
                viewBox="0 0 220 200"
                className="h-[168px] w-[200px]"
                aria-label="Contribution breakdown chart"
              >
                {/* Axes */}
                <line
                  x1="100"
                  y1="30"
                  x2="100"
                  y2="170"
                  stroke={isDark ? "#C89B74" : "#5A3A22"}
                  strokeWidth="2"
                  strokeOpacity="0.8"
                />
                <line
                  x1="30"
                  y1="100"
                  x2="170"
                  y2="100"
                  stroke={isDark ? "#C89B74" : "#5A3A22"}
                  strokeWidth="2"
                  strokeOpacity="0.8"
                />

                {/* Filled diamond/polygon */}
                <polygon
                  points={`100,${topY} ${rightX},100 100,${bottomY} ${leftX},100`}
                  fill={isDark ? "#C89B74" : "#5A3A22"}
                  fillOpacity="0.28"
                  stroke={isDark ? "#E2BC98" : "#5A3A22"}
                  strokeWidth="1.5"
                />

                {/* Active Points */}
                <circle
                  cx={leftX}
                  cy="100"
                  r="4"
                  fill={isDark ? "#F2E0C7" : "#4E2C16"}
                />
                <circle
                  cx="100"
                  cy={bottomY}
                  r="3.5"
                  fill={isDark ? "#F2E0C7" : "#4E2C16"}
                />

                {/* Labels */}
                <text
                  x="100"
                  y="18"
                  textAnchor="middle"
                  className="fill-[#6B6560] text-[10px] dark:fill-[#A1A1AA]"
                >
                  Code review
                </text>
                <text
                  x="180"
                  y="104"
                  textAnchor="start"
                  className="fill-[#6B6560] text-[10px] dark:fill-[#A1A1AA]"
                >
                  Issues
                </text>
                <text
                  x="100"
                  y="185"
                  textAnchor="middle"
                  className="fill-[#6B6560] text-[10px] dark:fill-[#A1A1AA]"
                >
                  {activityPct.prs}% Pull requests
                </text>
                <text
                  x="14"
                  y="96"
                  textAnchor="start"
                  className="fill-[#1A1918] text-[10px] font-semibold dark:fill-[#F4F4F5]"
                >
                  {activityPct.commits}%
                </text>
                <text
                  x="10"
                  y="110"
                  textAnchor="start"
                  className="fill-[#6B6560] text-[10px] dark:fill-[#A1A1AA]"
                >
                  Commits
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Right Year Selector Column */}
        <div className="flex flex-row gap-2 lg:flex-col">
          {YEARS.map((yr) => {
            const active = yr === selectedYear;
            return (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`rounded-[10px] px-4 py-2 text-left font-mono text-[12px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  active
                    ? "bg-[#5A3A22] text-[#F2E0C7] shadow-sm dark:bg-[#C89B74] dark:text-[#14110F]"
                    : "border border-transparent text-[#6B6560] hover:bg-black/5 dark:text-[#A1A1AA] dark:hover:bg-white/5"
                }`}
              >
                {yr}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contribution Activity Feed */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-3">
          <h3 className="font-sans text-[16px] font-semibold text-[#1A1918] dark:text-[#F4F4F5]">
            Contribution activity
          </h3>
          <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
          <span className="font-mono text-[11px] text-[#6B6560] dark:text-[#A1A1AA]">
            {FALLBACK_STATS_2026.monthLabel}
          </span>
        </div>

        <div className="space-y-5 border-l border-[#5A3A22]/25 pl-5 dark:border-[#C89B74]/25">
          {/* Commits Block */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[14px] font-medium text-[#1A1918] dark:text-[#F4F4F5]">
              <GitCommitHorizontal
                className="h-4 w-4 text-[#5A3A22] dark:text-[#C89B74]"
                aria-hidden="true"
              />
              Created {totalShownCommits} commits in {commitRepos.length}{" "}
              repositories
            </div>

            <div className="space-y-2 pl-6">
              {commitRepos.map((repo) => (
                <div
                  key={repo.name}
                  className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_180px]"
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[12.5px] font-medium text-[#5A3A22] hover:underline dark:text-[#C89B74]"
                    >
                      {repo.name}
                    </a>
                    <span className="font-mono text-[11px] text-[#6B6560] tabular-nums dark:text-[#A1A1AA]">
                      {repo.commits} commits
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#5A3A22] transition-all duration-500 dark:bg-[#C89B74]"
                      style={{
                        width: `${Math.max(8, (repo.commits / maxCommits) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Created Repositories Block */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[14px] font-medium text-[#1A1918] dark:text-[#F4F4F5]">
              <BookMarked
                className="h-4 w-4 text-[#5A3A22] dark:text-[#C89B74]"
                aria-hidden="true"
              />
              Created {createdRepos.length} repositories
            </div>

            <div className="space-y-2 pl-6">
              {createdRepos.map((repo) => (
                <div
                  key={repo.name}
                  className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]"
                >
                  <div className="flex items-center gap-2">
                    {repo.isFork ? (
                      <GitFork
                        className="h-3.5 w-3.5 text-[#6B6560] dark:text-[#A1A1AA]"
                        aria-hidden="true"
                      />
                    ) : (
                      <BookMarked
                        className="h-3.5 w-3.5 text-[#6B6560] dark:text-[#A1A1AA]"
                        aria-hidden="true"
                      />
                    )}
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-medium text-[#5A3A22] hover:underline dark:text-[#C89B74]"
                    >
                      {repo.name}
                    </a>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-[11px] text-[#6B6560] dark:text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          backgroundColor:
                            LANG_COLORS[repo.language] ?? "#8A5632",
                        }}
                      />
                      {repo.language}
                    </span>
                    <span>{repo.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

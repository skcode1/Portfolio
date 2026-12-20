import { NextResponse } from "next/server";

const USERNAME = "skcode1";

interface GitHubEvent {
  type?: string;
  repo?: { name?: string };
  payload?: { size?: number; commits?: unknown[] };
}

interface GitHubRepo {
  full_name?: string;
  language?: string | null;
  pushed_at?: string;
  created_at?: string;
  fork?: boolean;
  html_url?: string;
  stargazers_count?: number;
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

interface GitHubProfile {
  public_repos?: number;
  followers?: number;
  following?: number;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const year = searchParams.get("year") ?? String(new Date().getFullYear());

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "soumik-portfolio-live-telemetry",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [contribRes, profileRes, eventsRes, reposRes] = await Promise.all([
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=${year}`,
        { next: { revalidate: 300 } }
      ),
      fetch(`https://api.github.com/users/${USERNAME}`, {
        headers,
        next: { revalidate: 300 },
      }),
      fetch(
        `https://api.github.com/users/${USERNAME}/events/public?per_page=100`,
        {
          headers,
          next: { revalidate: 120 },
        }
      ),
      fetch(
        `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=12`,
        { headers, next: { revalidate: 300 } }
      ),
    ]);

    const contribData = contribRes.ok
      ? ((await contribRes.json()) as ContributionResponse)
      : null;
    const profile = profileRes.ok
      ? ((await profileRes.json()) as GitHubProfile)
      : null;
    const events = eventsRes.ok ? ((await eventsRes.json()) as unknown) : [];
    const repos = reposRes.ok ? ((await reposRes.json()) as unknown) : [];

    // Aggregate real commit activity + event breakdown
    const commitMap = new Map<string, number>();
    const contributedSet = new Set<string>();
    let pushCount = 0;
    let prCount = 0;
    let issueCount = 0;
    let reviewCount = 0;

    if (Array.isArray(events)) {
      for (const rawEv of events) {
        const ev = rawEv as GitHubEvent;
        const repoName = ev.repo?.name ?? "";
        if (repoName) contributedSet.add(repoName);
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
    }

    const totalEvents = pushCount + prCount + issueCount + reviewCount;
    const activityPct =
      totalEvents > 0
        ? {
            commits: Math.round((pushCount / totalEvents) * 100),
            prs: Math.round((prCount / totalEvents) * 100),
            issues: Math.round((issueCount / totalEvents) * 100),
            review: Math.round((reviewCount / totalEvents) * 100),
          }
        : { commits: 0, prs: 0, issues: 0, review: 0 };

    const commitRepos = Array.from(commitMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, commits]) => ({
        name,
        commits,
        url: `https://github.com/${name}`,
      }));

    const createdRepos = Array.isArray(repos)
      ? (repos as GitHubRepo[])
          .slice(0, 4)
          .filter((r) => Boolean(r.full_name && r.html_url))
          .map((r) => ({
            name: r.full_name as string,
            language: r.language || "TypeScript",
            date:
              r.pushed_at || r.created_at
                ? new Date(
                    (r.pushed_at || r.created_at) as string
                  ).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                : "",
            isFork: Boolean(r.fork),
            url: r.html_url as string,
            stars: r.stargazers_count ?? 0,
          }))
      : [];

    const totalContributions =
      contribData?.total?.[year] ??
      (Array.isArray(contribData?.contributions)
        ? contribData.contributions.reduce((s, d) => s + d.count, 0)
        : 0);

    return NextResponse.json(
      {
        syncedAt: new Date().toISOString(),
        year: Number(year),
        profile: profile
          ? {
              publicRepos: profile.public_repos ?? 0,
              followers: profile.followers ?? 0,
              following: profile.following ?? 0,
            }
          : null,
        totalContributions,
        contributions: contribData?.contributions ?? [],
        contributedRepos: Array.from(contributedSet).slice(0, 3),
        otherRepoCount: Math.max(0, contributedSet.size - 3),
        activityPct,
        commitRepos,
        createdRepos,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to sync live GitHub telemetry" },
      { status: 500 }
    );
  }
}

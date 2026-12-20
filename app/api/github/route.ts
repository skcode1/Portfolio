import { NextResponse } from "next/server";

const USERNAME = "skcode1";

const GRAPHQL_QUERY = `
  query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      repositories(privacy: PUBLIC) {
        totalCount
      }
      followers {
        totalCount
      }
      following {
        totalCount
      }
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        totalPullRequestReviewContributions
        restrictedContributionsCount
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
        commitContributionsByRepository(maxRepositories: 10) {
          repository {
            nameWithOwner
            url
            isPrivate
            primaryLanguage {
              name
            }
          }
          contributions {
            totalCount
          }
        }
        repositoryContributions(first: 10, orderBy: { direction: DESC }) {
          totalCount
          nodes {
            occurredAt
            repository {
              nameWithOwner
              url
              isFork
              isPrivate
              primaryLanguage {
                name
              }
            }
          }
        }
      }
    }
  }
`;

const LEVEL_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

interface GqlContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel: string;
}

interface GqlCommitRepoItem {
  repository: {
    nameWithOwner: string;
    url: string;
    isPrivate: boolean;
    primaryLanguage: { name: string } | null;
  };
  contributions: {
    totalCount: number;
  };
}

interface GqlCreatedRepoNode {
  occurredAt: string;
  repository: {
    nameWithOwner: string;
    url: string;
    isFork: boolean;
    isPrivate: boolean;
    primaryLanguage: { name: string } | null;
  };
}

interface GqlResponse {
  data?: {
    user?: {
      repositories: { totalCount: number };
      followers: { totalCount: number };
      following: { totalCount: number };
      contributionsCollection?: {
        totalCommitContributions: number;
        totalPullRequestContributions: number;
        totalIssueContributions: number;
        totalPullRequestReviewContributions: number;
        restrictedContributionsCount: number;
        contributionCalendar: {
          totalContributions: number;
          weeks: Array<{ contributionDays: GqlContributionDay[] }>;
        };
        commitContributionsByRepository?: GqlCommitRepoItem[];
        repositoryContributions?: {
          totalCount: number;
          nodes: GqlCreatedRepoNode[];
        };
      };
    };
  };
}

interface FallbackContributionResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
  }>;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const yearNum = Number(searchParams.get("year") ?? new Date().getFullYear());
  const from = `${yearNum}-01-01T00:00:00Z`;
  const to = `${yearNum}-12-31T23:59:59Z`;

  const token = process.env.GITHUB_TOKEN;

  // 1. Primary: Official GitHub GraphQL API (100% exact match with github.com profile)
  if (token) {
    try {
      const gqlRes = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "User-Agent": "soumik-portfolio-live-telemetry",
        },
        body: JSON.stringify({
          query: GRAPHQL_QUERY,
          variables: { login: USERNAME, from, to },
        }),
        next: { revalidate: 120 },
      });

      if (gqlRes.ok) {
        const json = (await gqlRes.json()) as GqlResponse;
        const user = json.data?.user;
        const cc = user?.contributionsCollection;

        if (user && cc) {
          const contributions = cc.contributionCalendar.weeks.flatMap((w) =>
            w.contributionDays.map((d) => ({
              date: d.date,
              count: d.contributionCount,
              level: LEVEL_MAP[d.contributionLevel] ?? 0,
            }))
          );

          const commits = cc.totalCommitContributions ?? 0;
          const prs = cc.totalPullRequestContributions ?? 0;
          const issues = cc.totalIssueContributions ?? 0;
          const reviews = cc.totalPullRequestReviewContributions ?? 0;
          const totalTypes = commits + prs + issues + reviews;

          const activityPct =
            totalTypes > 0
              ? {
                  commits: Math.round((commits / totalTypes) * 100),
                  prs: Math.round((prs / totalTypes) * 100),
                  issues: Math.round((issues / totalTypes) * 100),
                  review: Math.round((reviews / totalTypes) * 100),
                }
              : { commits: 0, prs: 0, issues: 0, review: 0 };

          const commitRepos = (cc.commitContributionsByRepository ?? [])
            .map((item) => ({
              name: item.repository.nameWithOwner,
              commits: item.contributions.totalCount,
              url: item.repository.url,
            }))
            .sort((a, b) => b.commits - a.commits);

          const createdRepos = (cc.repositoryContributions?.nodes ?? [])
            .slice(0, 5)
            .map((node) => ({
              name: node.repository.nameWithOwner,
              language: node.repository.primaryLanguage?.name ?? "TypeScript",
              date: new Date(node.occurredAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              }),
              isFork: Boolean(node.repository.isFork),
              url: node.repository.url,
            }));

          return NextResponse.json(
            {
              source: "graphql-live",
              syncedAt: new Date().toISOString(),
              year: yearNum,
              profile: {
                publicRepos: user.repositories.totalCount,
                followers: user.followers.totalCount,
                following: user.following.totalCount,
              },
              totalContributions: cc.contributionCalendar.totalContributions,
              contributions,
              contributedRepos: commitRepos.slice(0, 3).map((r) => r.name),
              otherRepoCount: Math.max(0, commitRepos.length - 3),
              activityPct,
              commitRepos,
              createdRepos,
            },
            {
              headers: {
                "Cache-Control":
                  "public, s-maxage=120, stale-while-revalidate=300",
              },
            }
          );
        }
      }
    } catch (err) {
      console.error("GitHub GraphQL sync error:", err);
    }
  }

  // 2. Fallback: public calendar proxy (only when GITHUB_TOKEN is missing)
  const contribRes = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=${yearNum}`,
    { next: { revalidate: 300 } }
  );
  const contribData = contribRes.ok
    ? ((await contribRes.json()) as FallbackContributionResponse)
    : null;

  return NextResponse.json({
    source: "public-proxy-no-token",
    syncedAt: new Date().toISOString(),
    year: yearNum,
    totalContributions: contribData?.total?.[String(yearNum)] ?? 0,
    contributions: contribData?.contributions ?? [],
  });
}

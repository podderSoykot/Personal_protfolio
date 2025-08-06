import { NextResponse } from "next/server";

const username = "podderSoykot";
const githubApiUrl = `https://api.github.com/users/${username}/repos?sort=updated&direction=desc`;

export async function GET() {
  try {
    const headers: HeadersInit = {
      "User-Agent": "Next.js Portfolio App",
      Accept: "application/vnd.github+json",
    };

    if (process.env.GITHUB_TOKEN) {
      headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await fetch(githubApiUrl, {
      headers,
      next: {
        revalidate: 3600, // Revalidate every hour
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`GitHub API error ${response.status}: ${errorText}`);
      return NextResponse.json(
        { error: `Failed to fetch repositories: ${response.statusText}` },
        { status: response.status }
      );
    }

    const repos: any[] = await response.json();

    // Process and filter
    const projects = repos
      .filter((repo) => !repo.fork && !repo.private)
      // Optional: filter by topic
      // .filter(repo => repo.topics?.includes("machine-learning"))
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description || "No description provided.",
        html_url: repo.html_url,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count,
        language: repo.language,
        updated_at: repo.updated_at,
      }))
      .sort((a, b) => b.stargazers_count - a.stargazers_count);

    return NextResponse.json(projects);
  } catch (error) {
    console.error("Error fetching GitHub repositories:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import siteJson from "../content/site.json";
import { projectsSchema, type Project } from "../schemas";

type GitHubRepository = {
  archived: boolean;
  description: string | null;
  fork: boolean;
  homepage: string | null;
  html_url: string;
  language: string | null;
  name: string;
  pushed_at: string;
  stargazers_count: number;
  topics: string[];
  updated_at: string;
};

const API_VERSION = "2022-11-28";
const OUTPUT_PATH = resolve(process.cwd(), "content/projects.json");

function getGitHubUsername(profileUrl: string) {
  const username = new URL(profileUrl).pathname.split("/").filter(Boolean)[0];

  if (!username) {
    throw new Error("Unable to determine GitHub username from site.json");
  }

  return username;
}

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeDescription(repository: GitHubRepository) {
  const description = repository.description?.replace(/\s+/g, " ").trim();

  if (description) {
    return description.slice(0, 240);
  }

  return `Public repository for ${repository.name}.`;
}

function normalizeHomepage(homepage: string | null) {
  if (!homepage) {
    return null;
  }

  try {
    const url = new URL(homepage);

    return ["http:", "https:"].includes(url.protocol) ? url.toString() : null;
  } catch {
    return null;
  }
}

function normalizeTechnologies(repository: GitHubRepository) {
  const knownTechnologyNames: Record<string, string> = {
    css3: "CSS",
    html5: "HTML",
    ios: "iOS",
    javascript: "JavaScript",
    nodejs: "Node.js",
    reactjs: "React",
    swiftui: "SwiftUI",
    typescript: "TypeScript",
  };
  const technologies = [
    repository.language,
    ...repository.topics.map((topic) => {
      const knownName = knownTechnologyNames[topic.toLowerCase()];

      return (
        knownName ??
        topic
          .split("-")
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(" ")
      );
    }),
  ].filter((technology): technology is string => Boolean(technology));

  const uniqueTechnologies = new Map<string, string>();

  for (const technology of technologies) {
    const key = technology.toLowerCase();

    if (!uniqueTechnologies.has(key)) {
      uniqueTechnologies.set(key, technology);
    }
  }

  return [...uniqueTechnologies.values()].slice(0, 8);
}

function relevanceScore(repository: GitHubRepository) {
  const lastActivity = new Date(
    repository.pushed_at || repository.updated_at,
  ).getTime();
  const activityScore = Number.isNaN(lastActivity)
    ? 0
    : lastActivity / 10_000_000_000;

  return (
    (repository.archived ? -100 : 0) +
    (repository.description ? 20 : 0) +
    (repository.homepage ? 12 : 0) +
    Math.min(repository.topics.length, 6) * 2 +
    Math.min(repository.stargazers_count, 10) +
    activityScore
  );
}

function normalizeRepository(repository: GitHubRepository): Project {
  return {
    id: slugify(repository.name),
    name: repository.name,
    description: normalizeDescription(repository),
    technologies: normalizeTechnologies(repository),
    language: repository.language,
    topics: repository.topics,
    stars: repository.stargazers_count,
    githubUrl: repository.html_url,
    demoUrl: normalizeHomepage(repository.homepage),
    updatedAt: repository.updated_at,
    fork: repository.fork,
    archived: repository.archived,
  };
}

async function fetchRepositories(username: string) {
  const repositories: GitHubRepository[] = [];
  const token = process.env.GITHUB_TOKEN;

  for (let page = 1; ; page += 1) {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&page=${page}&sort=updated&type=public`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "portfolio-wesley-reboucas",
          "X-GitHub-Api-Version": API_VERSION,
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      },
    );

    if (!response.ok) {
      const remaining = response.headers.get("x-ratelimit-remaining");
      const reset = response.headers.get("x-ratelimit-reset");

      throw new Error(
        `GitHub API request failed (${response.status}). Rate limit remaining: ${remaining ?? "unknown"}, reset: ${reset ?? "unknown"}.`,
      );
    }

    const pageRepositories = (await response.json()) as GitHubRepository[];
    repositories.push(...pageRepositories);

    if (pageRepositories.length < 100) {
      break;
    }
  }

  return repositories;
}

async function main() {
  const username = getGitHubUsername(siteJson.social.github);
  const repositories = await fetchRepositories(username);
  const projects = repositories
    .filter((repository) => !repository.fork)
    .sort(
      (left, right) => relevanceScore(right) - relevanceScore(left),
    )
    .map(normalizeRepository);
  const validatedProjects = projectsSchema.parse(projects);

  await writeFile(
    OUTPUT_PATH,
    `${JSON.stringify(validatedProjects, null, 2)}\n`,
    "utf8",
  );

  console.log(
    `GitHub sync complete: ${validatedProjects.length} public repositories written to content/projects.json.`,
  );
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});

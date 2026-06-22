import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import type { ZodType } from "zod";

import {
  featuredProjectsSchema,
  projectsSchema,
  productsSchema,
  profileSchema,
  siteSchema,
  type Project,
  type Profile,
  type Site,
} from "../schemas";

type ContentDefinition = {
  path: string;
  schema: ZodType;
};

const contentDefinitions: ContentDefinition[] = [
  { path: "content/site.json", schema: siteSchema },
  { path: "content/profile.pt.json", schema: profileSchema },
  { path: "content/profile.en.json", schema: profileSchema },
  { path: "content/products.json", schema: productsSchema },
  { path: "content/projects.json", schema: projectsSchema },
  {
    path: "content/featured-projects.json",
    schema: featuredProjectsSchema,
  },
];

async function readJson(path: string): Promise<unknown> {
  const absolutePath = resolve(process.cwd(), path);
  const source = await readFile(absolutePath, "utf8");

  try {
    return JSON.parse(source) as unknown;
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Unknown error";
    throw new Error(`${path}: invalid JSON (${reason})`);
  }
}

function formatPath(path: PropertyKey[]) {
  return path.length === 0 ? "<root>" : path.map(String).join(".");
}

function assertMatchingIds(
  label: string,
  ptItems: Array<{ id: string }>,
  enItems: Array<{ id: string }>,
) {
  const ptIds = ptItems.map(({ id }) => id);
  const enIds = enItems.map(({ id }) => id);

  if (JSON.stringify(ptIds) !== JSON.stringify(enIds)) {
    throw new Error(
      `${label}: PT and EN must contain the same ids in the same order`,
    );
  }
}

function validateProfilePair(pt: Profile, en: Profile) {
  if (pt.locale !== "pt" || en.locale !== "en") {
    throw new Error("Profile locale must match its filename");
  }

  if (pt.name !== en.name) {
    throw new Error("PT and EN profiles must use the same professional name");
  }

  assertMatchingIds("metrics", pt.metrics, en.metrics);
  assertMatchingIds("experiences", pt.experiences, en.experiences);
  assertMatchingIds("education", pt.education, en.education);
  assertMatchingIds("skillGroups", pt.skillGroups, en.skillGroups);
  assertMatchingIds("certifications", pt.certifications, en.certifications);
  assertMatchingIds("awards", pt.awards, en.awards);
  assertMatchingIds("languages", pt.languages, en.languages);
}

function validateSiteProfiles(site: Site, profiles: Profile[]) {
  const profileLocales = new Set(profiles.map(({ locale }) => locale));

  for (const locale of site.availableLocales) {
    if (!profileLocales.has(locale)) {
      throw new Error(`Missing profile for configured locale: ${locale}`);
    }
  }

  for (const profile of profiles) {
    if (profile.links.linkedin !== site.social.linkedin) {
      throw new Error(`${profile.locale}: LinkedIn differs from site.json`);
    }

    if (profile.links.github !== site.social.github) {
      throw new Error(`${profile.locale}: GitHub differs from site.json`);
    }

    if (profile.links.email !== site.social.email) {
      throw new Error(`${profile.locale}: email differs from site.json`);
    }
  }
}

function validateFeaturedProjects(
  projects: Project[],
  featuredProjectIds: string[],
) {
  const projectsById = new Map(projects.map((project) => [project.id, project]));

  for (const projectId of featuredProjectIds) {
    const project = projectsById.get(projectId);

    if (!project) {
      throw new Error(
        `Featured project "${projectId}" does not exist in projects.json`,
      );
    }

    if (project.archived || project.fork) {
      throw new Error(
        `Featured project "${projectId}" cannot be archived or forked`,
      );
    }
  }
}

async function main() {
  const validated = new Map<string, unknown>();
  const errors: string[] = [];

  for (const definition of contentDefinitions) {
    try {
      const data = await readJson(definition.path);
      const result = definition.schema.safeParse(data);

      if (!result.success) {
        for (const issue of result.error.issues) {
          errors.push(
            `${definition.path}:${formatPath(issue.path)} — ${issue.message}`,
          );
        }

        continue;
      }

      validated.set(definition.path, result.data);
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  }

  if (errors.length > 0) {
    throw new Error(`Content validation failed:\n- ${errors.join("\n- ")}`);
  }

  const site = validated.get("content/site.json") as Site;
  const profilePt = validated.get("content/profile.pt.json") as Profile;
  const profileEn = validated.get("content/profile.en.json") as Profile;
  const projects = validated.get("content/projects.json") as Project[];
  const featuredProjectIds = validated.get(
    "content/featured-projects.json",
  ) as string[];

  validateProfilePair(profilePt, profileEn);
  validateSiteProfiles(site, [profilePt, profileEn]);
  validateFeaturedProjects(projects, featuredProjectIds);

  console.log(
    `Content valid: ${contentDefinitions.length} files, ${profilePt.experiences.length} experiences, ${profilePt.skillGroups.length} skill groups, ${projects.length} projects.`,
  );
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});

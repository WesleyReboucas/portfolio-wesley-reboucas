import featuredProjectsJson from "@/content/featured-projects.json";
import productsJson from "@/content/products.json";
import profileEnJson from "@/content/profile.en.json";
import profilePtJson from "@/content/profile.pt.json";
import projectsJson from "@/content/projects.json";
import siteJson from "@/content/site.json";
import {
  featuredProjectsSchema,
  projectsSchema,
  productsSchema,
  profileSchema,
  siteSchema,
  type Product,
  type Profile,
  type Project,
  type Site,
} from "@/schemas";

export type Locale = "pt" | "en";

const profiles: Record<Locale, Profile> = {
  pt: profileSchema.parse(profilePtJson),
  en: profileSchema.parse(profileEnJson),
};

const site = siteSchema.parse(siteJson);
const products = productsSchema.parse(productsJson);
const projects = projectsSchema.parse(projectsJson);
const featuredProjectIds = featuredProjectsSchema.parse(featuredProjectsJson);

export function getProfile(locale: Locale): Profile {
  return profiles[locale];
}

export function getSite(): Site {
  return site;
}

export function getProducts(options?: { visibleOnly?: boolean }): Product[] {
  if (options?.visibleOnly) {
    return products.filter((product) => product.visible);
  }

  return products;
}

export function getProjects(options?: {
  includeArchived?: boolean;
}): Project[] {
  if (options?.includeArchived) {
    return projects;
  }

  return projects.filter((project) => !project.archived);
}

export function getFeaturedProjects(): Project[] {
  const projectsById = new Map(projects.map((project) => [project.id, project]));

  return featuredProjectIds.flatMap((projectId) => {
    const project = projectsById.get(projectId);

    return project ? [project] : [];
  });
}

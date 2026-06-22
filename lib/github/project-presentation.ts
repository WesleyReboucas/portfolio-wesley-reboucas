import type { ProjectCardData } from "@/components/organisms";
import type { Project } from "@/schemas";

type ProjectLinkLabels = {
  demo: string;
  github: string;
};

export function toProjectCards(
  projects: Project[],
  labels: ProjectLinkLabels,
): ProjectCardData[] {
  return projects.map((project) => ({
    description: project.description,
    href: project.githubUrl,
    linkLabel: labels.github,
    name: project.name,
    secondaryLink: project.demoUrl
      ? {
          href: project.demoUrl,
          label: labels.demo,
        }
      : undefined,
    technologies: project.technologies,
  }));
}


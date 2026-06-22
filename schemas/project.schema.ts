import { z } from "zod";

import {
  idSchema,
  nonEmptyStringSchema,
  shortTextSchema,
  urlSchema,
} from "@/schemas/common.schema";

export const projectSchema = z
  .object({
    id: idSchema,
    name: shortTextSchema,
    description: nonEmptyStringSchema.max(240),
    technologies: z.array(shortTextSchema).max(8),
    language: shortTextSchema.nullable(),
    topics: z.array(shortTextSchema),
    stars: z.number().int().nonnegative(),
    githubUrl: urlSchema,
    demoUrl: urlSchema.nullable(),
    updatedAt: z.iso.datetime(),
    fork: z.boolean(),
    archived: z.boolean(),
  })
  .strict();

export const projectsSchema = z.array(projectSchema).superRefine((projects, context) => {
  const seen = new Set<string>();

  projects.forEach((project, index) => {
    if (seen.has(project.id)) {
      context.addIssue({
        code: "custom",
        message: `Duplicate project id: ${project.id}`,
        path: [index, "id"],
      });
    }

    seen.add(project.id);
  });
});

export const featuredProjectsSchema = z
  .array(idSchema)
  .min(1)
  .max(3)
  .superRefine((projectIds, context) => {
    const seen = new Set<string>();

    projectIds.forEach((projectId, index) => {
      if (seen.has(projectId)) {
        context.addIssue({
          code: "custom",
          message: `Duplicate featured project id: ${projectId}`,
          path: [index],
        });
      }

      seen.add(projectId);
    });
  });

export type Project = z.infer<typeof projectSchema>;

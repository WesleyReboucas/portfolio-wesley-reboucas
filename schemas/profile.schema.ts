import { z } from "zod";

import {
  emailSchema,
  idSchema,
  localeSchema,
  nonEmptyStringSchema,
  partialDateSchema,
  relativeFilePathSchema,
  shortTextSchema,
  urlSchema,
} from "@/schemas/common.schema";

const locationSchema = z
  .object({
    city: shortTextSchema,
    region: shortTextSchema,
    country: shortTextSchema,
    countryCode: z
      .string()
      .length(2)
      .regex(/^[A-Z]{2}$/, "Use an ISO 3166-1 alpha-2 country code"),
  })
  .strict();

const linksSchema = z
  .object({
    linkedin: urlSchema,
    github: urlSchema,
    email: emailSchema,
    website: urlSchema,
    resume: relativeFilePathSchema,
  })
  .strict();

const metricSchema = z
  .object({
    id: idSchema,
    value: shortTextSchema,
    label: shortTextSchema,
  })
  .strict();

const experienceSchema = z
  .object({
    id: idSchema,
    company: shortTextSchema,
    companyUrl: urlSchema,
    role: shortTextSchema,
    employmentType: shortTextSchema,
    startDate: partialDateSchema,
    endDate: partialDateSchema.nullable(),
    current: z.boolean(),
    location: shortTextSchema,
    summary: nonEmptyStringSchema.max(320),
    highlights: z.array(nonEmptyStringSchema.max(240)).max(3),
    skills: z.array(shortTextSchema).min(1).max(8),
  })
  .strict()
  .superRefine((experience, context) => {
    if (experience.current && experience.endDate !== null) {
      context.addIssue({
        code: "custom",
        message: "A current experience must have a null endDate",
        path: ["endDate"],
      });
    }

    if (!experience.current && experience.endDate === null) {
      context.addIssue({
        code: "custom",
        message: "A past experience must have an endDate",
        path: ["endDate"],
      });
    }

    if (
      experience.endDate !== null &&
      experience.endDate < experience.startDate
    ) {
      context.addIssue({
        code: "custom",
        message: "endDate cannot precede startDate",
        path: ["endDate"],
      });
    }
  });

const educationSchema = z
  .object({
    id: idSchema,
    degree: shortTextSchema,
    field: shortTextSchema,
    institution: shortTextSchema.optional(),
    startDate: partialDateSchema.optional(),
    endDate: partialDateSchema.nullable().optional(),
  })
  .strict();

const skillGroupSchema = z
  .object({
    id: idSchema,
    title: shortTextSchema,
    skills: z.array(shortTextSchema).min(1).max(8),
  })
  .strict();

const credentialSchema = z
  .object({
    id: idSchema,
    name: shortTextSchema,
    issuer: shortTextSchema,
    date: partialDateSchema.optional(),
    url: urlSchema.optional(),
  })
  .strict();

const awardSchema = z
  .object({
    id: idSchema,
    name: shortTextSchema,
    issuer: shortTextSchema.optional(),
    date: partialDateSchema.optional(),
    description: nonEmptyStringSchema.max(240).optional(),
  })
  .strict();

const languageSchema = z
  .object({
    id: idSchema,
    name: shortTextSchema,
    proficiency: shortTextSchema,
  })
  .strict();

export const profileSchema = z
  .object({
    locale: localeSchema,
    name: shortTextSchema,
    headline: nonEmptyStringSchema.max(180),
    summary: nonEmptyStringSchema.max(480),
    location: locationSchema,
    links: linksSchema,
    status: shortTextSchema,
    companies: z.array(shortTextSchema).min(1),
    metrics: z.array(metricSchema).min(1).max(4),
    experiences: z.array(experienceSchema).min(1),
    education: z.array(educationSchema).min(1),
    skillGroups: z.array(skillGroupSchema).min(1),
    certifications: z.array(credentialSchema),
    awards: z.array(awardSchema),
    languages: z.array(languageSchema).min(1),
  })
  .strict()
  .superRefine((profile, context) => {
    const collections = [
      ["metrics", profile.metrics],
      ["experiences", profile.experiences],
      ["education", profile.education],
      ["skillGroups", profile.skillGroups],
      ["certifications", profile.certifications],
      ["awards", profile.awards],
      ["languages", profile.languages],
    ] as const;

    for (const [collectionName, items] of collections) {
      const seen = new Set<string>();

      items.forEach((item, index) => {
        if (seen.has(item.id)) {
          context.addIssue({
            code: "custom",
            message: `Duplicate id: ${item.id}`,
            path: [collectionName, index, "id"],
          });
        }

        seen.add(item.id);
      });
    }

    const currentExperiences = profile.experiences.filter(
      ({ current }) => current,
    );

    if (currentExperiences.length > 1) {
      context.addIssue({
        code: "custom",
        message: "Only one experience can be marked as current",
        path: ["experiences"],
      });
    }

    for (let index = 1; index < profile.experiences.length; index += 1) {
      const previous = profile.experiences[index - 1];
      const current = profile.experiences[index];

      if (previous.startDate < current.startDate) {
        context.addIssue({
          code: "custom",
          message: "Experiences must use reverse chronological order",
          path: ["experiences", index, "startDate"],
        });
      }
    }
  });

export type Profile = z.infer<typeof profileSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;

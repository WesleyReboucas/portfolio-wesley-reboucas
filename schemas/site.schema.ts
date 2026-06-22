import { z } from "zod";

import {
  emailSchema,
  localeSchema,
  urlSchema,
} from "@/schemas/common.schema";

export const siteSchema = z
  .object({
    domain: z.hostname(),
    defaultLocale: localeSchema,
    availableLocales: z.array(localeSchema).min(2),
    social: z
      .object({
        linkedin: urlSchema,
        github: urlSchema,
        email: emailSchema,
      })
      .strict(),
  })
  .strict()
  .superRefine((site, context) => {
    const uniqueLocales = new Set(site.availableLocales);

    if (uniqueLocales.size !== site.availableLocales.length) {
      context.addIssue({
        code: "custom",
        message: "availableLocales cannot contain duplicates",
        path: ["availableLocales"],
      });
    }

    if (!uniqueLocales.has(site.defaultLocale)) {
      context.addIssue({
        code: "custom",
        message: "defaultLocale must be listed in availableLocales",
        path: ["defaultLocale"],
      });
    }
  });

export type Site = z.infer<typeof siteSchema>;


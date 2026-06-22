import { z } from "zod";

export const localeSchema = z.enum(["pt", "en"]);

export const idSchema = z
  .string()
  .min(2)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a lowercase kebab-case id");

export const nonEmptyStringSchema = z.string().trim().min(1);

export const shortTextSchema = nonEmptyStringSchema.max(160);

export const urlSchema = z.url({
  protocol: /^https?$/,
  hostname: z.regexes.domain,
});

export const emailSchema = z.email();

export const partialDateSchema = z
  .string()
  .regex(/^\d{4}(?:-(?:0[1-9]|1[0-2]))?$/, "Use YYYY or YYYY-MM");

export const relativeFilePathSchema = z
  .string()
  .regex(/^\/[a-z0-9][a-z0-9./-]*$/, "Use an absolute public path");


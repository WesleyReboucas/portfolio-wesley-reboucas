import { z } from "zod";

import {
  idSchema,
  nonEmptyStringSchema,
  shortTextSchema,
  urlSchema,
} from "@/schemas/common.schema";

export const productSchema = z
  .object({
    id: idSchema,
    name: shortTextSchema,
    category: shortTextSchema,
    description: nonEmptyStringSchema.max(240),
    reason: nonEmptyStringSchema.max(320),
    url: urlSchema,
    affiliate: z.boolean(),
    visible: z.boolean(),
    image: z.string().startsWith("/").optional(),
  })
  .strict();

export const productsSchema = z.array(productSchema).superRefine((products, context) => {
  const seen = new Set<string>();

  products.forEach((product, index) => {
    if (seen.has(product.id)) {
      context.addIssue({
        code: "custom",
        message: `Duplicate product id: ${product.id}`,
        path: [index, "id"],
      });
    }

    seen.add(product.id);
  });
});

export type Product = z.infer<typeof productSchema>;

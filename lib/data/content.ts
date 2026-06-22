import productsJson from "@/content/products.json";
import profileEnJson from "@/content/profile.en.json";
import profilePtJson from "@/content/profile.pt.json";
import siteJson from "@/content/site.json";
import {
  productsSchema,
  profileSchema,
  siteSchema,
  type Product,
  type Profile,
  type Site,
} from "@/schemas";

export type Locale = "pt" | "en";

const profiles: Record<Locale, Profile> = {
  pt: profileSchema.parse(profilePtJson),
  en: profileSchema.parse(profileEnJson),
};

const site = siteSchema.parse(siteJson);
const products = productsSchema.parse(productsJson);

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


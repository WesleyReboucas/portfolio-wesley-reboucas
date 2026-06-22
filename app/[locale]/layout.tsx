import { notFound } from "next/navigation";
import type { ReactNode } from "react";

const locales = ["pt", "en"] as const;

type Locale = (typeof locales)[number];

type LocaleLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
}>;

function isLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <div lang={locale === "pt" ? "pt-BR" : "en"} className="min-h-dvh">
      {children}
    </div>
  );
}

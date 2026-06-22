import Link from "next/link";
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

  const alternateLocale = locale === "pt" ? "en" : "pt";

  return (
    <div lang={locale === "pt" ? "pt-BR" : "en"} className="min-h-dvh">
      <header className="border-b border-white/10 bg-black text-off-white">
        <div className="container-page flex min-h-18 items-center justify-between">
          <Link
            className="text-sm font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            href={`/${locale}`}
          >
            WR
          </Link>
          <Link
            className="text-xs font-semibold uppercase tracking-label text-light-gray transition-colors duration-default hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            href={`/${alternateLocale}`}
            hrefLang={alternateLocale === "pt" ? "pt-BR" : "en"}
          >
            {locale === "pt" ? "EN" : "PT"}
          </Link>
        </div>
      </header>
      {children}
    </div>
  );
}


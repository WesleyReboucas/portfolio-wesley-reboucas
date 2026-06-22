import Link from "next/link";

import { cn } from "@/lib/utils/cn";

type LanguageOption = {
  href: string;
  label: string;
  locale: "pt" | "en";
};

type LanguageSwitcherProps = {
  activeLocale: "pt" | "en";
  options: LanguageOption[];
};

export function LanguageSwitcher({
  activeLocale,
  options,
}: LanguageSwitcherProps) {
  return (
    <nav aria-label="Language">
      <ul className="flex items-center gap-2 text-xs font-semibold">
        {options.map((option, index) => (
          <li className="flex items-center gap-2" key={option.locale}>
            {index > 0 ? (
              <span aria-hidden="true" className="text-medium-gray">
                /
              </span>
            ) : null}
            <Link
              aria-current={
                activeLocale === option.locale ? "page" : undefined
              }
              className={cn(
                "rounded-small py-2 uppercase tracking-wider transition-opacity duration-default hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue",
                activeLocale === option.locale
                  ? "text-black dark:text-white"
                  : "text-medium-gray",
              )}
              href={option.href}
              hrefLang={option.locale === "pt" ? "pt-BR" : "en"}
              lang={option.locale === "pt" ? "pt-BR" : "en"}
            >
              {option.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}


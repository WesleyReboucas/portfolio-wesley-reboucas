import { Container, Icon, Logo } from "@/components/atoms";
import {
  LanguageSwitcher,
  NavItem,
} from "@/components/molecules";

export type NavigationItem = {
  href: string;
  label: string;
};

type HeaderProps = {
  activeLocale: "pt" | "en";
  homeHref: string;
  languageHrefs?: {
    en: string;
    pt: string;
  };
  menuLabel: string;
  navigation: NavigationItem[];
};

export function Header({
  activeLocale,
  homeHref,
  languageHrefs = {
    en: "/en",
    pt: "/pt",
  },
  menuLabel,
  navigation,
}: HeaderProps) {
  const languages = [
    { href: languageHrefs.pt, label: "PT", locale: "pt" as const },
    { href: languageHrefs.en, label: "EN", locale: "en" as const },
  ];

  return (
    <header className="dark sticky top-0 z-50 border-b border-white/10 bg-black/90 text-white backdrop-blur-xl">
      <Container className="flex min-h-18 items-center justify-between gap-6">
        <Logo className="border-white/20" href={homeHref} />

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.length > 0 ? (
            <nav aria-label={menuLabel}>
              <ul className="flex items-center gap-7">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <NavItem href={item.href} label={item.label} />
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          <LanguageSwitcher
            activeLocale={activeLocale}
            options={languages}
          />
        </div>

        {navigation.length > 0 ? (
          <details className="group relative lg:hidden">
            <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-button text-light-gray transition-colors duration-default hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue [&::-webkit-details-marker]:hidden">
              <span className="sr-only">{menuLabel}</span>
              <Icon name="menu" size={20} />
            </summary>
            <div className="absolute right-0 top-[calc(100%+0.75rem)] w-[min(18rem,calc(100vw-2.5rem))] rounded-medium border border-white/10 bg-soft-black p-5 shadow-2xl">
              <nav aria-label={menuLabel}>
                <ul className="grid">
                  {navigation.map((item) => (
                    <li key={item.href}>
                      <NavItem href={item.href} label={item.label} />
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-4 border-t border-white/10 pt-3">
                <LanguageSwitcher
                  activeLocale={activeLocale}
                  options={languages}
                />
              </div>
            </div>
          </details>
        ) : (
          <div className="lg:hidden">
            <LanguageSwitcher
              activeLocale={activeLocale}
              options={languages}
            />
          </div>
        )}
      </Container>
    </header>
  );
}

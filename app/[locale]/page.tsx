import { notFound } from "next/navigation";

import { Footer, Header, HeroSection } from "@/components/organisms";
import { getProfile, getSite } from "@/lib/data";

const pageContent = {
  pt: {
    actions: {
      contact: "Contato",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    label: "Portfólio profissional",
    menuLabel: "Navegação principal",
    credit: "Projetado e desenvolvido por Wesley Rebouças.",
  },
  en: {
    actions: {
      contact: "Contact",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    label: "Professional portfolio",
    menuLabel: "Main navigation",
    credit: "Designed and built by Wesley Rebouças.",
  },
} as const;

type LocalePageProps = Readonly<{
  params: Promise<{
    locale: string;
  }>;
}>;

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (locale !== "pt" && locale !== "en") {
    notFound();
  }

  const content = pageContent[locale];
  const profile = getProfile(locale);
  const site = getSite();
  const homeHref = `/${locale}`;

  return (
    <>
      <Header
        activeLocale={locale}
        homeHref={homeHref}
        menuLabel={content.menuLabel}
        navigation={[]}
      />
      <main>
        <HeroSection
          actions={[
            {
              href: site.social.linkedin,
              icon: "external",
              variant: "primary",
              children: content.actions.linkedin,
            },
            {
              href: site.social.github,
              icon: "external",
              variant: "secondary",
              children: content.actions.github,
            },
            {
              href: `mailto:${site.social.email}`,
              icon: "email",
              variant: "ghost",
              children: content.actions.contact,
            },
          ]}
          headline={profile.headline}
          label={content.label}
          name={profile.name}
          socialLinks={[
            {
              href: site.social.linkedin,
              icon: "linkedin",
              label: "LinkedIn",
            },
            {
              href: site.social.github,
              icon: "github",
              label: "GitHub",
            },
            {
              href: `mailto:${site.social.email}`,
              icon: "email",
              label: "Email",
            },
          ]}
          status={profile.status}
          summary={profile.summary}
        />
      </main>
      <Footer
        copyright={`© ${new Date().getFullYear()} ${profile.name}`}
        credit={content.credit}
        homeHref={homeHref}
        links={[
          {
            href: site.social.linkedin,
            label: "LinkedIn",
          },
          {
            href: site.social.github,
            label: "GitHub",
          },
          {
            href: `mailto:${site.social.email}`,
            label: "Email",
          },
        ]}
      />
    </>
  );
}

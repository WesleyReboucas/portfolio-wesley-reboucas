import { notFound } from "next/navigation";

import { Footer, Header, HeroSection } from "@/components/organisms";

const pageContent = {
  pt: {
    actions: {
      contact: "Contato",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    footer: {
      copyright: `© ${new Date().getFullYear()} Wesley Rebouças`,
      credit: "Projetado e desenvolvido por Wesley Rebouças.",
    },
    headline:
      "Engenheiro de Software orientado a produto, construindo soluções úteis com design, clareza e impacto.",
    label: "Portfólio profissional",
    menuLabel: "Navegação principal",
    name: "Wesley Rebouças",
    status: "Design system configurado",
    summary:
      "A estrutura visual está pronta para receber o conteúdo profissional nas próximas fases.",
  },
  en: {
    actions: {
      contact: "Contact",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    footer: {
      copyright: `© ${new Date().getFullYear()} Wesley Rebouças`,
      credit: "Designed and built by Wesley Rebouças.",
    },
    headline:
      "Product-minded Full Stack Engineer building useful software with design, clarity and impact.",
    label: "Professional portfolio",
    menuLabel: "Main navigation",
    name: "Wesley Rebouças",
    status: "Design system configured",
    summary:
      "The visual foundation is ready to receive professional content in the next phases.",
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
              href: "https://www.linkedin.com/in/wesleyreboucas/",
              icon: "external",
              variant: "primary",
              children: content.actions.linkedin,
            },
            {
              href: "https://github.com/WesleyReboucas",
              icon: "external",
              variant: "secondary",
              children: content.actions.github,
            },
            {
              href: "mailto:wesley.reboucas@gmail.com",
              icon: "email",
              variant: "ghost",
              children: content.actions.contact,
            },
          ]}
          headline={content.headline}
          label={content.label}
          name={content.name}
          socialLinks={[
            {
              href: "https://www.linkedin.com/in/wesleyreboucas/",
              icon: "linkedin",
              label: "LinkedIn",
            },
            {
              href: "https://github.com/WesleyReboucas",
              icon: "github",
              label: "GitHub",
            },
            {
              href: "mailto:wesley.reboucas@gmail.com",
              icon: "email",
              label: "Email",
            },
          ]}
          status={content.status}
          summary={content.summary}
        />
      </main>
      <Footer
        copyright={content.footer.copyright}
        credit={content.footer.credit}
        homeHref={homeHref}
        links={[
          {
            href: "https://www.linkedin.com/in/wesleyreboucas/",
            label: "LinkedIn",
          },
          {
            href: "https://github.com/WesleyReboucas",
            label: "GitHub",
          },
          {
            href: "mailto:wesley.reboucas@gmail.com",
            label: "Email",
          },
        ]}
      />
    </>
  );
}

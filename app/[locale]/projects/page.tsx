import { notFound } from "next/navigation";

import { ProjectsTemplate } from "@/components/templates";
import {
  getProfile,
  getProjects,
  getSite,
  type Locale,
} from "@/lib/data";
import { toProjectCards } from "@/lib/github";

const pageContent = {
  pt: {
    navigation: {
      label: "Navegação principal",
      items: [
        { href: "/pt#about", label: "Sobre" },
        { href: "/pt#experience", label: "Experiência" },
        { href: "/pt#projects", label: "Projetos" },
        { href: "/pt#resume", label: "Currículo" },
        { href: "/pt#contact", label: "Contato" },
      ],
    },
    hero: {
      label: "Projetos",
      title: "Software público, organizado por relevância.",
      description:
        "Uma visão completa dos meus repositórios públicos. Projetos em destaque recebem curadoria na Home; aqui, todo o histórico técnico permanece acessível.",
    },
    projects: {
      label: "Todos os projetos",
      title: "Repositórios públicos.",
      description:
        "A lista é sincronizada com o GitHub e ordenada por relevância, documentação e atividade.",
      githubAction: "Ver no GitHub",
      demoAction: "Abrir demo",
      profileAction: "Abrir perfil no GitHub",
    },
    footer: {
      credit: "Projetado e desenvolvido por Wesley Rebouças.",
      navigationLabel: "Links do rodapé",
    },
  },
  en: {
    navigation: {
      label: "Main navigation",
      items: [
        { href: "/en#about", label: "About" },
        { href: "/en#experience", label: "Experience" },
        { href: "/en#projects", label: "Projects" },
        { href: "/en#resume", label: "Resume" },
        { href: "/en#contact", label: "Contact" },
      ],
    },
    hero: {
      label: "Projects",
      title: "Public software, organized by relevance.",
      description:
        "A complete view of my public repositories. Featured projects are curated on the Home page; the full technical history remains accessible here.",
    },
    projects: {
      label: "All projects",
      title: "Public repositories.",
      description:
        "The list is synchronized with GitHub and ordered by relevance, documentation and activity.",
      githubAction: "View on GitHub",
      demoAction: "Open demo",
      profileAction: "Open GitHub profile",
    },
    footer: {
      credit: "Designed and built by Wesley Rebouças.",
      navigationLabel: "Footer links",
    },
  },
} as const;

type ProjectsPageProps = Readonly<{
  params: Promise<{
    locale: string;
  }>;
}>;

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;

  if (locale !== "pt" && locale !== "en") {
    notFound();
  }

  const typedLocale: Locale = locale;
  const content = pageContent[typedLocale];
  const profile = getProfile(typedLocale);
  const site = getSite();
  const projects = getProjects({ includeArchived: true });
  const homeHref = `/${typedLocale}`;
  const emailHref = `mailto:${site.social.email}`;

  return (
    <ProjectsTemplate
      footer={{
        copyright: `© ${new Date().getFullYear()} ${profile.name}`,
        credit: content.footer.credit,
        homeHref,
        links: [
          { href: homeHref, label: profile.name },
          { href: site.social.linkedin, label: "LinkedIn" },
          { href: site.social.github, label: "GitHub" },
          { href: emailHref, label: "Email" },
        ],
        navigationLabel: content.footer.navigationLabel,
      }}
      header={{
        activeLocale: typedLocale,
        homeHref,
        languageHrefs: {
          en: "/en/projects",
          pt: "/pt/projects",
        },
        menuLabel: content.navigation.label,
        navigation: [...content.navigation.items],
      }}
      pageHero={content.hero}
      projects={{
        description: content.projects.description,
        id: "all-projects",
        label: content.projects.label,
        projects: toProjectCards(projects, {
          demo: content.projects.demoAction,
          github: content.projects.githubAction,
        }),
        title: content.projects.title,
        viewAll: {
          href: site.social.github,
          label: content.projects.profileAction,
        },
      }}
    />
  );
}


import { notFound } from "next/navigation";

import { HomeTemplate } from "@/components/templates";
import { getProfile, getSite, type Locale } from "@/lib/data";
import type { Experience } from "@/schemas";

const pageContent = {
  pt: {
    navigation: {
      label: "Navegação principal",
      items: [
        { href: "#about", label: "Sobre" },
        { href: "#experience", label: "Experiência" },
        { href: "#projects", label: "Projetos" },
        { href: "#resume", label: "Currículo" },
        { href: "#contact", label: "Contato" },
      ],
    },
    hero: {
      label: "Engenharia · Produto · Experiência",
      resumeAction: "Ver currículo",
      linkedinAction: "LinkedIn",
      contactAction: "Entrar em contato",
    },
    companies: {
      label: "Experiência construída com",
    },
    about: {
      label: "Sobre",
      title: "Tecnologia com contexto de produto.",
      description:
        "Formado em Engenharia de Computação, atuo desde 2020 no desenvolvimento de software entre frontend, mobile, backend e produto. Meu trabalho busca transformar problemas complexos em sistemas claros, úteis e sustentáveis.",
    },
    experience: {
      label: "Experiência",
      title: "Uma trajetória entre engenharia e produto.",
      description:
        "Experiências selecionadas em sistemas internos, aplicações digitais e produtos usados em contextos reais.",
      current: "Atual",
      viewAll: "Ver experiência completa no LinkedIn",
    },
    projects: {
      label: "Projetos em destaque",
      title: "Evidência técnica com contexto.",
      description:
        "Projetos públicos selecionados por relevância, qualidade de execução e relação com meu posicionamento profissional.",
      emptyTitle: "Projetos públicos disponíveis no GitHub.",
      emptyDescription:
        "A curadoria detalhada será apresentada aqui. Enquanto isso, os repositórios públicos continuam acessíveis diretamente no GitHub.",
      githubAction: "Explorar GitHub",
    },
    skills: {
      label: "Competências",
      title: "Capacidade ponta a ponta, com foco claro.",
      description:
        "Frontend, produto e liderança técnica são os eixos principais. Backend, mobile e infraestrutura sustentam entregas completas.",
    },
    resume: {
      label: "Currículo",
      title: "Uma visão objetiva da trajetória.",
      description:
        "Uma versão resumida da minha experiência profissional. Para detalhes completos sobre cargos, responsabilidades e formação, acesse meu LinkedIn.",
      linkedinAction: "Ver perfil completo",
    },
    contact: {
      label: "Contato",
      title: "Vamos conversar sobre produto e tecnologia.",
      description:
        "Para oportunidades profissionais, colaboração técnica ou networking, entre em contato por e-mail ou LinkedIn.",
      emailAction: "Enviar e-mail",
      linkedinAction: "Conectar no LinkedIn",
      githubAction: "Ver GitHub",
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
        { href: "#about", label: "About" },
        { href: "#experience", label: "Experience" },
        { href: "#projects", label: "Projects" },
        { href: "#resume", label: "Resume" },
        { href: "#contact", label: "Contact" },
      ],
    },
    hero: {
      label: "Engineering · Product · Experience",
      resumeAction: "View resume",
      linkedinAction: "LinkedIn",
      contactAction: "Get in touch",
    },
    companies: {
      label: "Experience built with",
    },
    about: {
      label: "About",
      title: "Technology with product context.",
      description:
        "With a background in Computer Engineering, I have worked in software development since 2020 across frontend, mobile, backend and product. My work turns complex problems into clear, useful and sustainable systems.",
    },
    experience: {
      label: "Experience",
      title: "A career across engineering and product.",
      description:
        "Selected experience building internal systems, digital applications and products used in real-world contexts.",
      current: "Present",
      viewAll: "View complete experience on LinkedIn",
    },
    projects: {
      label: "Featured projects",
      title: "Technical evidence with context.",
      description:
        "Public projects selected for relevance, execution quality and alignment with my professional positioning.",
      emptyTitle: "Public projects available on GitHub.",
      emptyDescription:
        "A detailed curation will be presented here. Public repositories remain available directly on GitHub in the meantime.",
      githubAction: "Explore GitHub",
    },
    skills: {
      label: "Skills",
      title: "End-to-end capability with a clear focus.",
      description:
        "Frontend, product and technical leadership are the main pillars. Backend, mobile and infrastructure support complete delivery.",
    },
    resume: {
      label: "Resume",
      title: "A focused view of my background.",
      description:
        "A concise summary of my professional experience. For complete details about roles, responsibilities and education, visit my LinkedIn.",
      linkedinAction: "View complete profile",
    },
    contact: {
      label: "Contact",
      title: "Let’s talk about product and technology.",
      description:
        "For professional opportunities, technical collaboration or networking, reach out by email or LinkedIn.",
      emailAction: "Send an email",
      linkedinAction: "Connect on LinkedIn",
      githubAction: "View GitHub",
    },
    footer: {
      credit: "Designed and built by Wesley Rebouças.",
      navigationLabel: "Footer links",
    },
  },
} as const;

type LocalePageProps = Readonly<{
  params: Promise<{
    locale: string;
  }>;
}>;

function formatPeriod(
  experience: Experience,
  currentLabel: string,
): string {
  return `${experience.startDate} — ${experience.endDate ?? currentLabel}`;
}

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (locale !== "pt" && locale !== "en") {
    notFound();
  }

  const typedLocale: Locale = locale;
  const content = pageContent[typedLocale];
  const profile = getProfile(typedLocale);
  const site = getSite();
  const homeHref = `/${typedLocale}`;
  const emailHref = `mailto:${site.social.email}`;

  return (
    <HomeTemplate
      about={{
        description: content.about.description,
        label: content.about.label,
        metrics: profile.metrics,
        title: content.about.title,
      }}
      companies={{
        companies: profile.companies,
        label: content.companies.label,
      }}
      contact={{
        actions: [
          {
            children: content.contact.emailAction,
            href: emailHref,
            icon: "email",
            variant: "primary",
          },
          {
            children: content.contact.linkedinAction,
            href: site.social.linkedin,
            icon: "external",
            variant: "secondary",
          },
          {
            children: content.contact.githubAction,
            href: site.social.github,
            icon: "github",
            variant: "ghost",
          },
        ],
        description: content.contact.description,
        label: content.contact.label,
        title: content.contact.title,
      }}
      experience={{
        description: content.experience.description,
        experiences: profile.experiences.map((experience) => ({
          company: experience.company,
          description: experience.summary,
          period: formatPeriod(experience, content.experience.current),
          role: experience.role,
        })),
        label: content.experience.label,
        link: {
          href: site.social.linkedin,
          label: content.experience.viewAll,
        },
        title: content.experience.title,
      }}
      footer={{
        copyright: `© ${new Date().getFullYear()} ${profile.name}`,
        credit: content.footer.credit,
        homeHref,
        links: [
          ...content.navigation.items,
          { href: site.social.linkedin, label: "LinkedIn" },
          { href: site.social.github, label: "GitHub" },
          { href: emailHref, label: "Email" },
        ],
        navigationLabel: content.footer.navigationLabel,
      }}
      header={{
        activeLocale: typedLocale,
        homeHref,
        menuLabel: content.navigation.label,
        navigation: [...content.navigation.items],
      }}
      hero={{
        actions: [
          {
            children: content.hero.resumeAction,
            href: "#resume",
            icon: "arrow",
            variant: "primary",
          },
          {
            children: content.hero.linkedinAction,
            href: site.social.linkedin,
            icon: "external",
            variant: "secondary",
          },
          {
            children: content.hero.contactAction,
            href: "#contact",
            icon: "email",
            variant: "ghost",
          },
        ],
        headline: profile.headline,
        label: content.hero.label,
        name: profile.name,
        socialLinks: [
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
            href: emailHref,
            icon: "email",
            label: "Email",
          },
        ],
        status: profile.status,
        summary: profile.summary,
      }}
      projects={{
        description: content.projects.description,
        emptyState: {
          description: content.projects.emptyDescription,
          link: {
            href: site.social.github,
            label: content.projects.githubAction,
          },
          title: content.projects.emptyTitle,
        },
        label: content.projects.label,
        projects: [],
        title: content.projects.title,
      }}
      resume={{
        actions: [
          {
            children: content.resume.linkedinAction,
            href: site.social.linkedin,
            icon: "external",
            variant: "primary",
          },
        ],
        description: content.resume.description,
        label: content.resume.label,
        title: content.resume.title,
      }}
      skills={{
        description: content.skills.description,
        groups: profile.skillGroups,
        label: content.skills.label,
        title: content.skills.title,
      }}
    />
  );
}

import type { ComponentProps } from "react";

import {
  AboutSection,
  CompanyStrip,
  ContactSection,
  ExperienceSection,
  Footer,
  Header,
  HeroSection,
  ProjectsSection,
  RecommendationsSection,
  ResumeSection,
  SkillsSection,
} from "@/components/organisms";

type HomeTemplateProps = {
  about: ComponentProps<typeof AboutSection>;
  companies: ComponentProps<typeof CompanyStrip>;
  contact: ComponentProps<typeof ContactSection>;
  experience: ComponentProps<typeof ExperienceSection>;
  footer: ComponentProps<typeof Footer>;
  header: ComponentProps<typeof Header>;
  hero: ComponentProps<typeof HeroSection>;
  projects: ComponentProps<typeof ProjectsSection>;
  recommendations?: ComponentProps<typeof RecommendationsSection>;
  resume: ComponentProps<typeof ResumeSection>;
  skills: ComponentProps<typeof SkillsSection>;
};

export function HomeTemplate({
  about,
  companies,
  contact,
  experience,
  footer,
  header,
  hero,
  projects,
  recommendations,
  resume,
  skills,
}: HomeTemplateProps) {
  return (
    <>
      <Header {...header} />
      <main>
        <HeroSection {...hero} />
        <CompanyStrip {...companies} />
        <AboutSection {...about} />
        <ExperienceSection {...experience} />
        <ProjectsSection {...projects} />
        <SkillsSection {...skills} />
        <ResumeSection {...resume} />
        <ContactSection {...contact} />
        {recommendations ? (
          <RecommendationsSection {...recommendations} />
        ) : null}
      </main>
      <Footer {...footer} />
    </>
  );
}


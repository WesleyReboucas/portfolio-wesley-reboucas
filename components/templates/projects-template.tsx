import type { ComponentProps } from "react";

import { Container, Heading, Text } from "@/components/atoms";
import {
  Footer,
  Header,
  ProjectsSection,
} from "@/components/organisms";

type ProjectsTemplateProps = {
  footer: ComponentProps<typeof Footer>;
  header: ComponentProps<typeof Header>;
  pageHero: {
    description: string;
    label: string;
    title: string;
  };
  projects: ComponentProps<typeof ProjectsSection>;
};

export function ProjectsTemplate({
  footer,
  header,
  pageHero,
  projects,
}: ProjectsTemplateProps) {
  return (
    <>
      <Header {...header} />
      <main>
        <section className="bg-off-white py-section-mobile md:py-section">
          <Container>
            <Text className="text-medium-gray" variant="label">
              {pageHero.label}
            </Text>
            <Heading className="mt-6 max-w-4xl" level={1} size="hero">
              {pageHero.title}
            </Heading>
            <Text className="mt-7 max-w-2xl text-text-gray" variant="lead">
              {pageHero.description}
            </Text>
          </Container>
        </section>
        <ProjectsSection {...projects} />
      </main>
      <Footer {...footer} />
    </>
  );
}


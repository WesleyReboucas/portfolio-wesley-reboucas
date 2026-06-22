import type { ComponentProps, ReactNode } from "react";

import { Container, Heading, Text } from "@/components/atoms";
import {
  Footer,
  Header,
  ResumeSection,
} from "@/components/organisms";

type ResumeTemplateProps = {
  footer: ComponentProps<typeof Footer>;
  header: ComponentProps<typeof Header>;
  pageHero: {
    description: string;
    label: string;
    title: string;
  };
  preview?: ReactNode;
  resume: ComponentProps<typeof ResumeSection>;
};

export function ResumeTemplate({
  footer,
  header,
  pageHero,
  preview,
  resume,
}: ResumeTemplateProps) {
  return (
    <>
      <Header {...header} />
      <main>
        <section className="bg-black py-section-mobile text-white md:py-section">
          <Container>
            <Text className="text-medium-gray" variant="label">
              {pageHero.label}
            </Text>
            <Heading className="mt-6 max-w-4xl" level={1} size="hero">
              {pageHero.title}
            </Heading>
            <Text className="mt-7 max-w-2xl text-light-gray" variant="lead">
              {pageHero.description}
            </Text>
          </Container>
        </section>
        {preview ? (
          <section className="bg-white py-section-mobile md:py-section">
            <Container>{preview}</Container>
          </section>
        ) : null}
        <ResumeSection {...resume} />
      </main>
      <Footer {...footer} />
    </>
  );
}


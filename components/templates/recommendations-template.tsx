import type { ComponentProps } from "react";

import { Container, Heading, Text } from "@/components/atoms";
import {
  Footer,
  Header,
  RecommendationsSection,
} from "@/components/organisms";

type RecommendationsTemplateProps = {
  footer: ComponentProps<typeof Footer>;
  header: ComponentProps<typeof Header>;
  pageHero: {
    description: string;
    label: string;
    title: string;
  };
  recommendations: ComponentProps<typeof RecommendationsSection>;
};

export function RecommendationsTemplate({
  footer,
  header,
  pageHero,
  recommendations,
}: RecommendationsTemplateProps) {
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
        <RecommendationsSection {...recommendations} />
      </main>
      <Footer {...footer} />
    </>
  );
}


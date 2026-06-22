import { Container, Heading, Text } from "@/components/atoms";
import {
  CTAGroup,
  type SocialLink,
  SocialLinks,
} from "@/components/molecules";
import type { ButtonProps } from "@/components/atoms";

type HeroSectionProps = {
  actions: ButtonProps[];
  headline: string;
  label: string;
  name: string;
  socialLinks: SocialLink[];
  status: string;
  summary: string;
};

export function HeroSection({
  actions,
  headline,
  label,
  name,
  socialLinks,
  status,
  summary,
}: HeroSectionProps) {
  return (
    <section className="dark bg-black text-off-white">
      <Container className="grid min-h-[calc(100dvh-4.5rem)] items-center gap-14 py-section-mobile md:py-section lg:grid-cols-12">
        <div className="lg:col-span-10 xl:col-span-9">
          <Text className="text-medium-gray" variant="label">
            {label}
          </Text>
          <Heading className="mt-6 text-white" level={1} size="hero">
            {name}
          </Heading>
          <Text className="mt-8 max-w-5xl text-light-gray" variant="lead">
            {headline}
          </Text>
          <Text className="mt-6 max-w-2xl text-medium-gray" variant="body">
            {summary}
          </Text>
          <div className="mt-10">
            <CTAGroup actions={actions} />
          </div>
          <div className="mt-8">
            <SocialLinks links={socialLinks} />
          </div>
          <Text
            className="mt-12 flex items-center gap-3 text-medium-gray"
            variant="caption"
          >
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-accent-green"
            />
            {status}
          </Text>
        </div>
      </Container>
    </section>
  );
}


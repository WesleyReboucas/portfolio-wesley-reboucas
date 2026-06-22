import { Container, Text } from "@/components/atoms";
import {
  MetricItem,
  SectionHeading,
} from "@/components/molecules";

type Metric = {
  label: string;
  value: string;
};

type AboutSectionProps = {
  description: string;
  id?: string;
  label: string;
  metrics: Metric[];
  title: string;
};

export function AboutSection({
  description,
  id = "about",
  label,
  metrics,
  title,
}: AboutSectionProps) {
  return (
    <section
      className="scroll-mt-18 bg-off-white py-section-mobile md:py-section"
      id={id}
    >
      <Container className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading label={label} title={title} />
          <Text className="mt-8 max-w-3xl text-text-gray" variant="lead">
            {description}
          </Text>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5">
          {metrics.map((metric) => (
            <MetricItem {...metric} key={`${metric.value}-${metric.label}`} />
          ))}
        </div>
      </Container>
    </section>
  );
}

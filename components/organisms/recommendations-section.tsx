import {
  Container,
  Heading,
  LinkText,
  Text,
} from "@/components/atoms";
import { SectionHeading } from "@/components/molecules";

export type RecommendationData = {
  category: string;
  description: string;
  href: string;
  name: string;
};

type RecommendationsSectionProps = {
  description?: string;
  disclaimer: string;
  items: RecommendationData[];
  label: string;
  title: string;
  viewAll?: {
    href: string;
    label: string;
  };
};

export function RecommendationsSection({
  description,
  disclaimer,
  items,
  label,
  title,
  viewAll,
}: RecommendationsSectionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="bg-off-white py-20 md:py-24">
      <Container>
        <SectionHeading
          description={description}
          label={label}
          title={title}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              className="rounded-medium border border-border-gray bg-white p-6"
              key={item.name}
            >
              <Text className="text-medium-gray" variant="label">
                {item.category}
              </Text>
              <Heading className="mt-5" level={3} size="small">
                {item.name}
              </Heading>
              <Text className="mt-3 text-text-gray" variant="caption">
                {item.description}
              </Text>
              <LinkText className="mt-5" href={item.href} icon="external">
                {item.name}
              </LinkText>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Text className="text-medium-gray" variant="caption">
            {disclaimer}
          </Text>
          {viewAll ? (
            <LinkText href={viewAll.href}>{viewAll.label}</LinkText>
          ) : null}
        </div>
      </Container>
    </section>
  );
}


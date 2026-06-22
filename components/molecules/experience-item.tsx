import { Heading, Text } from "@/components/atoms";

export type ExperienceItemData = {
  company: string;
  description: string;
  period: string;
  role: string;
};

export function ExperienceItem({
  company,
  description,
  period,
  role,
}: ExperienceItemData) {
  return (
    <article className="grid gap-4 border-t border-border-gray py-8 md:grid-cols-12 md:gap-8">
      <Text
        className="text-medium-gray md:col-span-3"
        variant="caption"
      >
        {period}
      </Text>
      <div className="md:col-span-4">
        <Heading level={3} size="small">
          {role}
        </Heading>
        <Text className="mt-1 text-text-gray" variant="caption">
          {company}
        </Text>
      </div>
      <Text className="text-text-gray md:col-span-5" variant="body">
        {description}
      </Text>
    </article>
  );
}


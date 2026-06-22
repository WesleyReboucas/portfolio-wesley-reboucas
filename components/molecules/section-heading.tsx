import { Heading, Text } from "@/components/atoms";

type SectionHeadingProps = {
  description?: string;
  label: string;
  title: string;
};

export function SectionHeading({
  description,
  label,
  title,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <Text className="text-medium-gray" variant="label">
        {label}
      </Text>
      <Heading className="mt-5" level={2} size="section">
        {title}
      </Heading>
      {description ? (
        <Text className="mt-5 max-w-2xl text-text-gray" variant="body">
          {description}
        </Text>
      ) : null}
    </div>
  );
}


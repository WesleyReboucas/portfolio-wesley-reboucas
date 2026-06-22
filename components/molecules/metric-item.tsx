import { Text } from "@/components/atoms";

type MetricItemProps = {
  label: string;
  value: string;
};

export function MetricItem({ label, value }: MetricItemProps) {
  return (
    <div className="border-t border-border-gray pt-5">
      <Text
        as="strong"
        className="block text-2xl font-semibold tracking-tight text-black md:text-3xl"
        variant="lead"
      >
        {value}
      </Text>
      <Text className="mt-2 text-text-gray" variant="caption">
        {label}
      </Text>
    </div>
  );
}


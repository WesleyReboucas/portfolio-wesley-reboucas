import { Container, Text } from "@/components/atoms";

type CompanyStripProps = {
  companies: string[];
  label: string;
};

export function CompanyStrip({ companies, label }: CompanyStripProps) {
  return (
    <section className="border-b border-border-gray bg-off-white py-8">
      <Container>
        <Text className="text-medium-gray" variant="label">
          {label}
        </Text>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-4 md:gap-x-12">
          {companies.map((company) => (
            <li
              className="text-sm font-semibold tracking-tight text-text-gray md:text-base"
              key={company}
            >
              {company}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}


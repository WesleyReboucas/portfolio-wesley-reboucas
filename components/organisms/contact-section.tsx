import { Container } from "@/components/atoms";
import { CTAGroup, SectionHeading } from "@/components/molecules";
import type { ButtonProps } from "@/components/atoms";

type ContactSectionProps = {
  actions: ButtonProps[];
  description: string;
  id?: string;
  label: string;
  title: string;
};

export function ContactSection({
  actions,
  description,
  id = "contact",
  label,
  title,
}: ContactSectionProps) {
  return (
    <section
      className="scroll-mt-18 bg-white py-section-mobile md:py-section"
      id={id}
    >
      <Container>
        <SectionHeading
          description={description}
          label={label}
          title={title}
        />
        <div className="mt-10">
          <CTAGroup actions={actions} />
        </div>
      </Container>
    </section>
  );
}

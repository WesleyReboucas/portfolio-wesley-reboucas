import { Container } from "@/components/atoms";
import { CTAGroup, SectionHeading } from "@/components/molecules";
import type { ButtonProps } from "@/components/atoms";

type ResumeSectionProps = {
  actions: ButtonProps[];
  description: string;
  id?: string;
  label: string;
  title: string;
};

export function ResumeSection({
  actions,
  description,
  id = "resume",
  label,
  title,
}: ResumeSectionProps) {
  return (
    <section
      className="scroll-mt-18 bg-off-white py-section-mobile md:py-section"
      id={id}
    >
      <Container className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SectionHeading
            description={description}
            label={label}
            title={title}
          />
        </div>
        <div className="lg:col-span-4 lg:flex lg:justify-end">
          <CTAGroup actions={actions} />
        </div>
      </Container>
    </section>
  );
}

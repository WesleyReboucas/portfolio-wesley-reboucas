import { Container } from "@/components/atoms";
import {
  SectionHeading,
  SkillGroup,
} from "@/components/molecules";

export type SkillGroupData = {
  skills: string[];
  title: string;
};

type SkillsSectionProps = {
  description?: string;
  groups: SkillGroupData[];
  id?: string;
  label: string;
  title: string;
};

export function SkillsSection({
  description,
  groups,
  id = "skills",
  label,
  title,
}: SkillsSectionProps) {
  return (
    <section
      className="dark scroll-mt-18 bg-black py-section-mobile text-white md:py-section"
      id={id}
    >
      <Container>
        <div className="[&_.text-black]:text-white [&_.text-text-gray]:text-medium-gray">
          <SectionHeading
            description={description}
            label={label}
            title={title}
          />
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <SkillGroup {...group} key={group.title} />
          ))}
        </div>
      </Container>
    </section>
  );
}

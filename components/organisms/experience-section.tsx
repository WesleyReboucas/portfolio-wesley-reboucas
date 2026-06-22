import { Container, LinkText } from "@/components/atoms";
import {
  ExperienceItem,
  type ExperienceItemData,
  SectionHeading,
} from "@/components/molecules";

type ExperienceSectionProps = {
  description?: string;
  experiences: ExperienceItemData[];
  id?: string;
  label: string;
  link?: {
    href: string;
    label: string;
  };
  title: string;
};

export function ExperienceSection({
  description,
  experiences,
  id = "experience",
  label,
  link,
  title,
}: ExperienceSectionProps) {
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
        <div className="mt-14">
          {experiences.map((experience) => (
            <ExperienceItem
              {...experience}
              key={`${experience.company}-${experience.role}`}
            />
          ))}
        </div>
        {link ? (
          <LinkText className="mt-6" href={link.href} icon="external">
            {link.label}
          </LinkText>
        ) : null}
      </Container>
    </section>
  );
}

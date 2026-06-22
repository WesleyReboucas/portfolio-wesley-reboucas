import {
  Container,
  Heading,
  LinkText,
  Text,
} from "@/components/atoms";
import {
  ProjectMeta,
  SectionHeading,
} from "@/components/molecules";

export type ProjectCardData = {
  description: string;
  href: string;
  linkLabel: string;
  name: string;
  technologies: string[];
};

type ProjectsSectionProps = {
  description?: string;
  id?: string;
  label: string;
  projects: ProjectCardData[];
  title: string;
  viewAll?: {
    href: string;
    label: string;
  };
};

export function ProjectsSection({
  description,
  id = "projects",
  label,
  projects,
  title,
  viewAll,
}: ProjectsSectionProps) {
  return (
    <section className="dark scroll-mt-18 bg-soft-black py-section-mobile text-white md:py-section" id={id}>
      <Container>
        <div className="[&_.text-black]:text-white [&_.text-text-gray]:text-medium-gray">
          <SectionHeading
            description={description}
            label={label}
            title={title}
          />
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              className="flex min-h-96 flex-col rounded-large border border-white/10 bg-graphite p-7 transition-[border-color,transform] duration-default hover:-translate-y-1 hover:border-white/25 md:p-8"
              key={project.name}
            >
              <Text className="text-medium-gray" variant="label">
                {String(index + 1).padStart(2, "0")}
              </Text>
              <Heading className="mt-10 text-white" level={3} size="card">
                {project.name}
              </Heading>
              <Text className="mt-4 text-medium-gray" variant="body">
                {project.description}
              </Text>
              <ProjectMeta
                href={project.href}
                linkLabel={project.linkLabel}
                technologies={project.technologies}
              />
            </article>
          ))}
        </div>
        {viewAll ? (
          <LinkText className="mt-10 text-light-gray" href={viewAll.href}>
            {viewAll.label}
          </LinkText>
        ) : null}
      </Container>
    </section>
  );
}

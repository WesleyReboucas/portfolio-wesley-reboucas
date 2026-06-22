import { Badge, LinkText } from "@/components/atoms";

type ProjectMetaProps = {
  href: string;
  linkLabel: string;
  technologies: string[];
};

export function ProjectMeta({
  href,
  linkLabel,
  technologies,
}: ProjectMetaProps) {
  return (
    <div className="mt-auto pt-8">
      <ul className="flex flex-wrap gap-2">
        {technologies.slice(0, 4).map((technology) => (
          <li key={technology}>
            <Badge className="dark" variant="outline">
              {technology}
            </Badge>
          </li>
        ))}
      </ul>
      <LinkText className="mt-6 text-light-gray" href={href} icon="external">
        {linkLabel}
      </LinkText>
    </div>
  );
}


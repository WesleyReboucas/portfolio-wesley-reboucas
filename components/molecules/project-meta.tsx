import { Badge, LinkText } from "@/components/atoms";

type ProjectMetaProps = {
  href: string;
  linkLabel: string;
  secondaryLink?: {
    href: string;
    label: string;
  };
  technologies: string[];
};

export function ProjectMeta({
  href,
  linkLabel,
  secondaryLink,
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
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
        <LinkText className="text-light-gray" href={href} icon="external">
          {linkLabel}
        </LinkText>
        {secondaryLink ? (
          <LinkText
            className="text-light-gray"
            href={secondaryLink.href}
            icon="external"
          >
            {secondaryLink.label}
          </LinkText>
        ) : null}
      </div>
    </div>
  );
}

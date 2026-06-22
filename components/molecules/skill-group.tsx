import { Badge, Heading } from "@/components/atoms";

type SkillGroupProps = {
  skills: string[];
  title: string;
};

export function SkillGroup({ skills, title }: SkillGroupProps) {
  return (
    <article className="border-t border-white/15 pt-6">
      <Heading className="text-white" level={3} size="small">
        {title}
      </Heading>
      <ul className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill}>
            <Badge className="dark" variant="outline">
              {skill}
            </Badge>
          </li>
        ))}
      </ul>
    </article>
  );
}


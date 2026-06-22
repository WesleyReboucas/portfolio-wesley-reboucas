import type { ReactNode } from "react";

import { Divider, Heading, Text } from "@/components/atoms";

type ResumePdfSection = {
  content: ReactNode;
  title: string;
};

type ResumePdfTemplateProps = {
  headline: string;
  links: string[];
  name: string;
  sections: ResumePdfSection[];
  summary: string;
};

export function ResumePdfTemplate({
  headline,
  links,
  name,
  sections,
  summary,
}: ResumePdfTemplateProps) {
  return (
    <main className="mx-auto min-h-[297mm] w-[210mm] bg-white p-[14mm] text-black print:p-[12mm]">
      <header>
        <Heading level={1} size="section">
          {name}
        </Heading>
        <Text className="mt-2 font-medium" variant="caption">
          {headline}
        </Text>
        <Text className="mt-2 text-text-gray" variant="caption">
          {links.join(" · ")}
        </Text>
        <Text className="mt-5 text-text-gray" variant="caption">
          {summary}
        </Text>
      </header>
      <Divider className="my-7" />
      <div className="grid gap-7">
        {sections.map((section) => (
          <section key={section.title}>
            <Text className="text-medium-gray" variant="label">
              {section.title}
            </Text>
            <div className="mt-3">{section.content}</div>
          </section>
        ))}
      </div>
    </main>
  );
}


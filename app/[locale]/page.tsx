import { notFound } from "next/navigation";

const pageContent = {
  pt: {
    eyebrow: "Portfólio profissional",
    title: "Wesley Rebouças",
    headline:
      "Engenheiro de Software orientado a produto, construindo soluções úteis com design, clareza e impacto.",
    status: "Base técnica configurada",
  },
  en: {
    eyebrow: "Professional portfolio",
    title: "Wesley Rebouças",
    headline:
      "Product-minded Full Stack Engineer building useful software with design, clarity and impact.",
    status: "Technical foundation configured",
  },
} as const;

type LocalePageProps = Readonly<{
  params: Promise<{
    locale: string;
  }>;
}>;

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (locale !== "pt" && locale !== "en") {
    notFound();
  }

  const content = pageContent[locale];

  return (
    <main>
      <section className="bg-black text-off-white">
        <div className="container-page flex min-h-[calc(100dvh-4.5rem)] flex-col justify-center py-section-mobile md:py-section">
          <p className="label text-medium-gray">{content.eyebrow}</p>
          <h1 className="mt-6 text-hero-mobile font-semibold leading-hero tracking-hero md:text-hero">
            {content.title}
          </h1>
          <p className="mt-8 max-w-4xl text-2xl leading-snug tracking-tight text-light-gray md:text-4xl">
            {content.headline}
          </p>
          <p className="mt-12 flex items-center gap-3 text-sm text-medium-gray">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-accent-green"
            />
            {content.status}
          </p>
        </div>
      </section>
    </main>
  );
}


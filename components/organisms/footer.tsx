import Link from "next/link";

import { Container, Logo, Text } from "@/components/atoms";

type FooterLink = {
  href: string;
  label: string;
};

type FooterProps = {
  copyright: string;
  credit: string;
  homeHref: string;
  links: FooterLink[];
  navigationLabel?: string;
};

export function Footer({
  copyright,
  credit,
  homeHref,
  links,
  navigationLabel = "Footer",
}: FooterProps) {
  return (
    <footer className="dark bg-black py-12 text-white">
      <Container className="grid gap-10 md:grid-cols-[auto_1fr] md:items-end">
        <Logo className="border-white/20" href={homeHref} />
        <div className="md:text-right">
          <nav aria-label={navigationLabel}>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    className="text-sm text-light-gray transition-colors duration-default hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-blue"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Text className="mt-8 text-medium-gray" variant="caption">
            {credit}
          </Text>
          <Text className="mt-1 text-medium-gray" variant="caption">
            {copyright}
          </Text>
        </div>
      </Container>
    </footer>
  );
}

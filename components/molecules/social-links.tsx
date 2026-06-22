import Link from "next/link";

import { Icon, type IconName } from "@/components/atoms";

export type SocialLink = {
  href: string;
  icon: Extract<IconName, "email" | "github" | "linkedin">;
  label: string;
};

type SocialLinksProps = {
  links: SocialLink[];
};

export function SocialLinks({ links }: SocialLinksProps) {
  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            className="inline-flex min-h-11 items-center gap-2 text-sm text-light-gray transition-colors duration-default hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-blue"
            href={link.href}
          >
            <Icon name={link.icon} size={17} />
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}


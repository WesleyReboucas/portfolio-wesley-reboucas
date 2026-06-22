import Link from "next/link";

import { cn } from "@/lib/utils/cn";

type NavItemProps = {
  active?: boolean;
  href: string;
  label: string;
};

export function NavItem({ active = false, href, label }: NavItemProps) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex min-h-11 items-center text-sm transition-colors duration-default after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-default hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-blue",
        active ? "text-black after:scale-x-100 dark:text-white" : "text-text-gray dark:text-light-gray",
      )}
      href={href}
    >
      {label}
    </Link>
  );
}


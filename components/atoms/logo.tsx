import Link from "next/link";

import { cn } from "@/lib/utils/cn";

type LogoProps = {
  className?: string;
  href?: string;
  label?: string;
};

export function Logo({
  className,
  href = "/",
  label = "Wesley Rebouças",
}: LogoProps) {
  return (
    <Link
      aria-label={label}
      className={cn(
        "inline-grid size-10 place-items-center rounded-small border border-current/20 text-sm font-semibold tracking-[-0.04em] transition-opacity duration-default hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-blue",
        className,
      )}
      href={href}
    >
      WR
    </Link>
  );
}


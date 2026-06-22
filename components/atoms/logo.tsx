import Image from "next/image";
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
        "inline-grid size-10 place-items-center transition-opacity duration-default hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-blue",
        className,
      )}
      href={href}
    >
      <Image
        src="/images/wr-logo-white-blue.svg"
        alt={label}
        width={32}
        height={32}
        className="h-8 w-8"
      />
    </Link>
  );
}

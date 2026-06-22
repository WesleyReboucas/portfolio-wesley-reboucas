import Link from "next/link";
import type { ReactNode } from "react";

import { Icon, type IconName } from "@/components/atoms/icon";
import { cn } from "@/lib/utils/cn";

type LinkTextProps = {
  children: ReactNode;
  className?: string;
  href: string;
  icon?: IconName;
};

export function LinkText({
  children,
  className,
  href,
  icon = "arrow",
}: LinkTextProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 transition-colors duration-default hover:text-accent-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-blue",
        className,
      )}
      href={href}
    >
      {children}
      <Icon name={icon} size={15} />
    </Link>
  );
}


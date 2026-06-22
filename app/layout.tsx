import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Wesley Rebouças",
    template: "%s — Wesley Rebouças",
  },
  description:
    "Portfólio profissional de Wesley Rebouças, engenheiro de software orientado a produto.",
  icons: {
    icon: "/images/wr-logo-white-blue.svg",
    shortcut: "/images/wr-logo-white-blue.svg",
  },
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

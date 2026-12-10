import type { Metadata } from "next";
import type { ReactNode } from "react";
import RootShell from "@/components/RootShell";

export const metadata: Metadata = {
  title: "Nair Teca — Business Analyst",
  description: "Business Analyst com experiência em desenvolvimento full-stack. Estudos de caso, dos requisitos ao software a funcionar.",
  alternates: { languages: { en: "/", pt: "/pt" } },
};

export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="pt">{children}</RootShell>;
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import RootShell from "@/components/RootShell";

export const metadata: Metadata = {
  title: "Nair Teca — Business Analyst",
  description: "Business Analyst with a full-stack developer's background. Case studies from requirements to working software.",
  alternates: { languages: { en: "/", pt: "/pt" } },
};

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}

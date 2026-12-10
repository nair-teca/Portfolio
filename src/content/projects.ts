import type { Locale } from "@/i18n/dictionaries";

export type Project = {
  name: string;
  stack: string;
  description: Record<Locale, string>;
  url: string; // GitHub or live link
};

// Add your personal projects here. The section stays hidden while this list is empty.
export const projects: Project[] = [
  // {
  //   name: "My project",
  //   stack: "React · Node",
  //   description: { en: "One line about it.", pt: "Uma frase sobre o projeto." },
  //   url: "https://github.com/nair-teca/my-project",
  // },
];

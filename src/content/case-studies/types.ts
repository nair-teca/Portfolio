import type { Locale } from "@/i18n/dictionaries";

export type L = Record<Locale, string>;

export type Img = { src: string; alt: L; width: number; height: number };

type Base = { id: string; title: L };

// Simplified diagrams drawn in HTML, so they stay readable on a phone.
export type Diagram = { caption?: L; original?: Img } & (
  | {
      kind: "entities";
      center: { name: L; note: L };
      groups: { relation: string; name: L; note: L; children?: { relation: string; name: L; note: L }[] }[];
    }
  | { kind: "layers"; layers: { name: L; items: L[] }[] }
  | { kind: "flow"; steps: { actor: L; text: L; user?: boolean }[] }
);

export type Section =
  | (Base & { type: "text"; body: L[] })
  | (Base & { type: "list"; intro?: L; items: L[] })
  | (Base & { type: "cards"; intro?: L; items: { label?: L; title: L; text: L; highlight?: boolean }[] })
  | (Base & {
      type: "stakeholders";
      quadrants: { keepSatisfied: L; manageClosely: L; monitor: L; keepInformed: L };
    })
  | (Base & {
      type: "process";
      intro?: L;
      asIs: { lane: L; text: L }[];
      toBe: { lane: L; text: L }[];
      asIsNote: L;
      toBeNote: L;
      footnote?: L;
    })
  | (Base & {
      type: "requirements";
      functional: { id: string; text: L }[];
      nonFunctional: { id: string; text: L }[];
      stories?: { id: string; text: L }[];
    })
  | (Base & {
      type: "storyTrace";
      intro: L;
      stories: { id: string; priority: L; story: L; criteria: L[]; screen: L; test: L; image?: Img }[];
    })
  | (Base & { type: "stats"; stats: { value: string; label: L }[]; body?: L; figures?: { image: Img; caption?: L }[]; diagrams?: Diagram[] })
  | (Base & { type: "figure"; body?: L; image: Img; caption?: L })
  | (Base & { type: "diagram"; body?: L; diagram: Diagram })
  | (Base & { type: "gallery"; intro?: L; screens: { title: L; text: L; image: Img }[] })
  | (Base & { type: "video"; intro?: L; src: string; poster: string; chapters: { start: number; label: L }[]; note?: L });

export type CaseStudy = {
  slug: string;
  status?: L; // e.g. "In development"
  eyebrow: L;
  title: L;
  lead: L;
  summary: { label: L; value: L }[];
  sections: Section[];
};

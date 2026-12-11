import { gaudiumFidei } from "./gaudium-fidei";
import { simBackoffice } from "./sim-backoffice";
import type { CaseStudy } from "./types";

export const caseStudies: CaseStudy[] = [gaudiumFidei, simBackoffice];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export type { CaseStudy, Section } from "./types";

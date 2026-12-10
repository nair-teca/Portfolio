import type { Locale } from "@/i18n/dictionaries";

type Localized = Record<Locale, string>;

export type CardImage = {
  src: string;
  alt: Localized;
  width: number;
  height: number;
};

export type CaseStudyCard = {
  slug: string;
  context: Localized;
  title: Localized;
  description: Localized;
  role: Localized;
  status?: Localized; // e.g. "In development"
  artefacts: Localized[];
  images: [CardImage, CardImage];
  imagePanel: "dark" | "beige";
};

// Short card data for the home page. The full case study content comes in step 3.
export const caseStudyCards: CaseStudyCard[] = [
  {
    slug: "gaudium-fidei",
    context: {
      en: "Volunteer · Community platform · 2026",
      pt: "Voluntariado · Plataforma comunitária · 2026",
    },
    title: {
      en: "Angolan Catholic Community Platform",
      pt: "Plataforma da Comunidade Católica Angolana",
    },
    description: {
      en: "A digital home for the Gaudium Fidei community in Lisbon: public website, members area and an admin panel that replaces paper-based treasury records.",
      pt: "Uma casa digital para a comunidade Gaudium Fidei, em Lisboa: site público, área de membros e um painel de administração que substitui os registos de tesouraria em papel.",
    },
    role: {
      en: "Business analysis, UX/UI design, development",
      pt: "Análise de negócio, design UX/UI, desenvolvimento",
    },
    status: { en: "In development", pt: "Em desenvolvimento" },
    artefacts: [
      { en: "Stakeholder map", pt: "Mapa de stakeholders" },
      { en: "BPMN AS-IS / TO-BE", pt: "BPMN AS-IS / TO-BE" },
      { en: "User stories", pt: "User stories" },
      { en: "ADRs", pt: "ADRs" },
      { en: "Clickable prototype", pt: "Protótipo clicável" },
    ],
    images: [
      {
        src: "/images/case-studies/gaudium-home.jpg",
        alt: { en: "Gaudium Fidei home screen", pt: "Ecrã inicial do Gaudium Fidei" },
        width: 420,
        height: 944,
      },
      {
        src: "/images/case-studies/gaudium-activities.jpg",
        alt: { en: "Gaudium Fidei activities screen", pt: "Ecrã de atividades do Gaudium Fidei" },
        width: 420,
        height: 944,
      },
    ],
    imagePanel: "dark",
  },
  {
    slug: "sim-backoffice",
    context: {
      en: "Internship · CP — Comboios de Portugal · Apr–Aug 2026",
      pt: "Estágio · CP — Comboios de Portugal · abr–ago 2026",
    },
    title: { en: "SIM Backoffice", pt: "SIM Backoffice" },
    description: {
      en: "Accessibility data for 400+ train stations lived in one long spreadsheet. I analysed the need and built a platform to manage it, from requirements to deployment.",
      pt: "Os dados de acessibilidade de mais de 400 estações estavam numa longa folha de cálculo. Analisei a necessidade e construí uma plataforma para os gerir, dos requisitos ao deploy.",
    },
    role: {
      en: "Functional analysis and full-stack development",
      pt: "Análise funcional e desenvolvimento full-stack",
    },
    artefacts: [
      { en: "Requirements · use cases", pt: "Requisitos · casos de uso" },
      { en: "Business rules", pt: "Regras de negócio" },
      { en: "Data model 17 → 11 tables", pt: "Modelo de dados 17 → 11 tabelas" },
      { en: "REST API integration", pt: "Integração com API REST" },
      { en: "Stakeholder demos", pt: "Demos com stakeholders" },
    ],
    images: [
      {
        src: "/images/case-studies/sim-search.png",
        alt: { en: "SIM Backoffice station search", pt: "Pesquisa de estações no SIM Backoffice" },
        width: 508,
        height: 887,
      },
      {
        src: "/images/case-studies/sim-station.png",
        alt: { en: "SIM Backoffice station accessibility details", pt: "Detalhes de acessibilidade de uma estação no SIM Backoffice" },
        width: 499,
        height: 887,
      },
    ],
    imagePanel: "beige",
  },
];

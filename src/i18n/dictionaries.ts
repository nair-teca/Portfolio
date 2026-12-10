export type Locale = "en" | "pt";

const en = {
  nav: {
    about: "About",
    caseStudies: "Case studies",
    projects: "Projects",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  hero: {
    eyebrow: "Business Analyst · Full-stack developer",
    tagline: "I turn messy processes into clear requirements — and I can build the software too.",
    ctaCases: "See case studies",
    ctaCv: "View my CV",
  },
  footer: {
    talk: "Let's talk",
    rights: "All rights reserved.",
  },
};

export type Dictionary = typeof en;

const pt: Dictionary = {
  nav: {
    about: "Sobre mim",
    caseStudies: "Estudos de caso",
    projects: "Projetos",
    contact: "Contacto",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Business Analyst · Programadora full-stack",
    tagline: "Transformo processos confusos em requisitos claros — e também sei construir o software.",
    ctaCases: "Ver estudos de caso",
    ctaCv: "Ver o meu CV",
  },
  footer: {
    talk: "Vamos falar",
    rights: "Todos os direitos reservados.",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, pt };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

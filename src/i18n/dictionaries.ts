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
    tagline: "I turn messy processes into clear requirements - and I can build the software too.",
    ctaCases: "See case studies",
    ctaCv: "See my CV",
    skillsLabel: "Skills",
    illustration: {
      title: "A building made of three layers",
      description: "An isometric building that opens into three layers: a floor plan for the requirements, a flow for the process and screens for the product. A woman stands on top, pointing at an idea.",
      layers: [
        { name: "Foundation", text: "the requirements" },
        { name: "Structure", text: "the process" },
        { name: "Interface", text: "the product" },
      ],
    },
  },
  about: {
    eyebrow: "About",
    title: "From buildings to systems",
    paragraphs: [
      "I started in architecture: a four-year technical course in secondary school and six months working in practice, learning to turn a client's needs into a design that works for the people who use it. Along the way I got curious about the software architects rely on, and how it is built. So I switched to Computer Engineering.",
      "Near the end of the degree, I realised that what drew me in was not only writing code. It was everything before it: understanding the problem, asking the right questions and shaping the solution. That's where business analysis comes in, and where I bring both backgrounds together.",
    ],
    timeline: [
      {
        when: "4 years + 6 months in practice",
        title: "Architecture",
        text: "Client needs, spatial thinking, technical drawing",
      },
      {
        when: "3-year degree · ISTEC",
        title: "Computer Engineering",
        text: "Full-stack development, databases",
      },
      {
        when: "2026 → where I'm heading",
        title: "Business Analysis",
        text: "Requirements and use cases at CP; analysis for a platform for a religious community",
      },
    ],
  },
  cases: {
    title: "Case studies",
    subtitle: "From problem to working solution",
    role: "My role:",
    artefacts: "Artefacts",
    view: "Take a look",
  },
  projects: {
    title: "Personal projects",
    viewCode: "View code",
  },
  caseStudy: {
    back: "All case studies",
    lifecycle: "BA lifecycle",
    sections: "Sections",
    power: "Power",
    interest: "Interest",
    keepSatisfied: "Keep satisfied",
    manageClosely: "Manage closely",
    monitor: "Monitor",
    keepInformed: "Keep informed",
    processView: "Process view",
    functional: "Functional",
    nonFunctional: "Non-functional",
    userStories: "User stories",
    screen: "Screen",
    testCase: "Test case",
    acceptance: "Acceptance criteria",
    screens: "Screens",
    onThisPage: "On this page",
    asIs: "AS-IS",
    toBe: "TO-BE",
    noScreen: "Screen not shown here yet",
    chapters: "Chapters",
    videoLabel: "Prototype walkthrough video",
    viewOriginal: "See the full diagram",
  },
  contact: {
    label: "Contact",
    email: "Send me an email",
    linkedin: "LinkedIn profile (opens in a new tab)",
    github: "GitHub profile (opens in a new tab)",
  },
  footer: {
    talk: "Let's talk",
    intro: "Open to Business Analyst and Functional Analyst opportunities. Happy to chat about a role, a project or a process that needs untangling.",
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
    tagline: "Transformo processos confusos em requisitos claros - e também sei construir o software.",
    ctaCases: "Ver estudos de caso",
    ctaCv: "Ver o meu CV",
    skillsLabel: "Competências",
    illustration: {
      title: "Um edifício feito de três camadas",
      description: "Um edifício isométrico que se abre em três camadas: uma planta para os requisitos, um fluxo para o processo e ecrãs para o produto. No topo, uma mulher aponta para uma ideia.",
      layers: [
        { name: "Fundação", text: "os requisitos" },
        { name: "Estrutura", text: "o processo" },
        { name: "Interface", text: "o produto" },
      ],
    },
  },
  about: {
    eyebrow: "Sobre mim",
    title: "Dos edifícios aos sistemas",
    paragraphs: [
      "Comecei pela arquitetura: quatro anos de curso técnico no ensino secundário e seis meses de experiência profissional, a aprender a transformar as necessidades de um cliente num projeto que funciona para quem o usa. Pelo caminho, fiquei curiosa sobre o software em que os arquitetos se apoiam e sobre como é construído. Por isso, mudei para Engenharia Informática.",
      "Já perto do fim do curso, percebi que o que me atraía não era só escrever código. Era tudo o que vem antes: perceber o problema, fazer as perguntas certas e dar forma à solução. É aí que entra a análise de negócio, e é aí que junto as duas formações.",
    ],
    timeline: [
      {
        when: "4 anos + 6 meses de prática",
        title: "Arquitetura",
        text: "Necessidades do cliente, pensamento espacial, desenho técnico",
      },
      {
        when: "Licenciatura · 3 anos · ISTEC",
        title: "Engenharia Informática",
        text: "Desenvolvimento full-stack, bases de dados",
      },
      {
        when: "2026 → para onde vou",
        title: "Business Analysis",
        text: "Requisitos e casos de uso na CP Comboios de Portugal; análise para o desenvolvimento de uma plataforma para uma comunidade religiosa",
      },
    ],
  },
  cases: {
    title: "Estudos de caso",
    subtitle: "Do problema à solução a funcionar",
    role: "O meu papel:",
    artefacts: "Artefactos",
    view: "Ver estudo de caso",
  },
  projects: {
    title: "Projetos pessoais",
    viewCode: "Ver código",
  },
  caseStudy: {
    back: "Todos os estudos de caso",
    lifecycle: "Ciclo de BA",
    sections: "Secções",
    power: "Poder",
    interest: "Interesse",
    keepSatisfied: "Manter satisfeito",
    manageClosely: "Gerir de perto",
    monitor: "Monitorizar",
    keepInformed: "Manter informado",
    processView: "Vista do processo",
    functional: "Funcionais",
    nonFunctional: "Não funcionais",
    userStories: "User stories",
    screen: "Ecrã",
    testCase: "Caso de teste",
    acceptance: "Critérios de aceitação",
    screens: "Ecrãs",
    onThisPage: "Nesta página",
    asIs: "AS-IS",
    toBe: "TO-BE",
    noScreen: "Ecrã ainda não mostrado aqui",
    chapters: "Capítulos",
    videoLabel: "Vídeo da visita ao protótipo",
    viewOriginal: "Ver o diagrama completo",
  },
  contact: {
    label: "Contacto",
    email: "Enviar-me um email",
    linkedin: "Perfil de LinkedIn (abre num novo separador)",
    github: "Perfil de GitHub (abre num novo separador)",
  },
  footer: {
    talk: "Vamos falar",
    intro: "Disponível para oportunidades como Business Analyst ou Functional Analyst. Feliz por falar sobre uma vaga, um projeto ou um processo que precise de ser descomplicado.",
    rights: "Todos os direitos reservados.",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, pt };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

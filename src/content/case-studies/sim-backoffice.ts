import type { CaseStudy, Img } from "./types";

const shot = (file: string, w: number, h: number, en: string, pt: string): Img => ({
  src: `/images/case-studies/${file}`,
  alt: { en, pt },
  width: w,
  height: h,
});

export const simBackoffice: CaseStudy = {
  slug: "sim-backoffice",
  eyebrow: { en: "Case study · Internship at CP — Comboios de Portugal", pt: "Estudo de caso · Estágio na CP — Comboios de Portugal" },
  title: { en: "SIM Backoffice", pt: "SIM Backoffice" },
  lead: {
    en: "Accessibility information for 400+ train stations, moved from a long spreadsheet into one platform that CP's teams can search, update and monitor.",
    pt: "Informação de acessibilidade de mais de 400 estações, passada de uma longa folha de cálculo para uma plataforma onde as equipas da CP pesquisam, atualizam e acompanham os dados.",
  },
  summary: [
    { label: { en: "Problem", pt: "Problema" }, value: { en: "Station accessibility data lived in a 400+ row spreadsheet", pt: "Os dados de acessibilidade estavam numa folha com mais de 400 linhas" } },
    { label: { en: "My role", pt: "O meu papel" }, value: { en: "Functional analysis and full-stack development", pt: "Análise funcional e desenvolvimento full-stack" } },
    { label: { en: "Duration", pt: "Duração" }, value: { en: "5 months · Apr–Aug 2026", pt: "5 meses · abr–ago 2026" } },
    { label: { en: "Stack", pt: "Tecnologias" }, value: { en: "Spring Boot, Next.js, SQL Server, Entra ID, GitLab CI/CD", pt: "Spring Boot, Next.js, SQL Server, Entra ID, GitLab CI/CD" } },
    { label: { en: "Outcome", pt: "Resultado" }, value: { en: "Ready for integration by CP's software team; piloted with real stations", pt: "Pronto para integração pela equipa de software da CP; testado com estações reais" } },
  ],
  sections: [
    {
      id: "problem",
      type: "text",
      title: { en: "The problem", pt: "O problema" },
      body: [
        {
          en: "Ramps, lifts and the SIM assistance service for passengers with specific needs were listed in one spreadsheet of more than 400 stations. Finding one station was slow, and keeping the data current was harder. The data itself was spread across a field study, the 2026 IP Network Statement and an internal CP file.",
          pt: "Rampas, elevadores e o serviço de assistência SIM para passageiros com necessidades específicas estavam numa folha de cálculo com mais de 400 estações. Encontrar uma estação era lento e manter os dados atualizados era ainda mais difícil. Os dados vinham de um estudo de campo, do Diretório da Rede 2026 da IP e de um ficheiro interno da CP.",
        },
      ],
    },
    {
      id: "stakeholders",
      type: "stakeholders",
      title: { en: "Stakeholders", pt: "Stakeholders" },
      quadrants: {
        keepSatisfied: { en: "CP's software team (future integration) · Internship supervisor", pt: "Equipa de software da CP (integração futura) · Orientadora de estágio" },
        manageClosely: { en: "Commercial team", pt: "Equipa comercial" },
        monitor: { en: "Other CP staff who look up station data", pt: "Restantes trabalhadores da CP que consultam dados das estações" },
        keepInformed: { en: "Maintenance entities: IP, PO, COL, COP", pt: "Entidades de manutenção: IP, PO, COL, COP" },
      },
    },
    {
      id: "users",
      type: "cards",
      title: { en: "Users & roles", pt: "Utilizadores e perfis" },
      items: [
        { title: { en: "Authenticated user", pt: "Utilizador autenticado" }, text: { en: "Any CP account: looks up a station's accessibility.", pt: "Qualquer conta CP: consulta a acessibilidade de uma estação." } },
        { title: { en: "Manager", pt: "Gestor" }, text: { en: "Edits data, tracks lift failures, reads network-wide indicators.", pt: "Edita dados, acompanha avarias de elevadores e consulta indicadores da rede." }, highlight: true },
        { title: { en: "Maintenance entities", pt: "Entidades de manutenção" }, text: { en: "IP, PO, COL, COP: receive failure notifications by email.", pt: "IP, PO, COL, COP: recebem notificações de avaria por email." } },
        { title: { en: "Commercial team", pt: "Equipa comercial" }, text: { en: "Key stakeholder: interviewed, shown two demos, provided pilot stations.", pt: "Stakeholder principal: entrevistada, assistiu a duas demonstrações e indicou estações-piloto." } },
      ],
    },
    {
      id: "elicitation",
      type: "cards",
      title: { en: "Elicitation", pt: "Levantamento" },
      items: [
        {
          title: { en: "Interviews", pt: "Entrevistas" },
          text: { en: "With the commercial team, who use and maintain the accessibility information.", pt: "Com a equipa comercial, que usa e mantém a informação de acessibilidade." },
          highlight: true,
        },
        {
          title: { en: "Document analysis", pt: "Análise documental" },
          text: {
            en: "The 400+ row spreadsheet, the field study, the 2026 IP Network Statement and an internal CP file.",
            pt: "A folha de cálculo com mais de 400 linhas, o estudo de campo, o Diretório da Rede 2026 da IP e um ficheiro interno da CP.",
          },
        },
        {
          title: { en: "Demos", pt: "Demonstrações" },
          text: { en: "Two demos to the commercial team, whose feedback led to testing with pilot stations.", pt: "Duas demonstrações à equipa comercial, cujo feedback levou a testes com estações-piloto." },
        },
      ],
    },
    {
      id: "process",
      type: "process",
      title: { en: "Station information: AS-IS → TO-BE", pt: "Informação das estações: AS-IS → TO-BE" },
      asIs: [
        { lane: { en: "CP staff", pt: "Trabalhadores da CP" }, text: { en: "Look the station up in a 400+ row spreadsheet", pt: "Procuram a estação numa folha de cálculo com mais de 400 linhas" } },
        { lane: { en: "CP staff", pt: "Trabalhadores da CP" }, text: { en: "Or ask a colleague who passes through that station", pt: "Ou perguntam a um colega que passe por essa estação" } },
        { lane: { en: "Field staff", pt: "Trabalhadores no terreno" }, text: { en: "When a lift breaks, leave a paper notice and warn the organisation responsible for the stations", pt: "Quando um elevador avaria, deixam um aviso em papel e avisam a entidade responsável pelas estações" } },
        { lane: { en: "Station desk", pt: "Balcão da estação" }, text: { en: "Or a passenger reports it at the desk, and it is noted down on a sheet", pt: "Ou um passageiro avisa no balcão, e fica anotado numa folha" } },
      ],
      toBe: [
        { lane: { en: "Any CP user", pt: "Qualquer utilizador CP" }, text: { en: "Searches the station by name or code and sees its accessibility", pt: "Pesquisa a estação por nome ou código e vê a sua acessibilidade" } },
        { lane: { en: "Manager", pt: "Gestor" }, text: { en: "Updates the data or marks a lift as out of order", pt: "Atualiza os dados ou marca um elevador como avariado" } },
        { lane: { en: "Platform", pt: "Plataforma" }, text: { en: "Logs the change in the lift's history and offers to notify the maintenance entities", pt: "Regista a mudança no histórico do elevador e propõe notificar as entidades de manutenção" } },
      ],
      asIsNote: {
        en: "Gap: the answer depends on who you ask, and lift failures leave no history anyone can search.",
        pt: "Falha: a resposta depende de a quem se pergunta, e as avarias não deixam um histórico que se possa consultar.",
      },
      toBeNote: {
        en: "Result: one source of truth for 400+ stations, with a history of every failure.",
        pt: "Resultado: uma só fonte de verdade para mais de 400 estações, com o histórico de cada avaria.",
      },
    },
    {
      id: "requirements",
      type: "requirements",
      title: { en: "Requirements", pt: "Requisitos" },
      functional: [
        { id: "RF_01", text: { en: "Search stations by code or name via CP's API", pt: "Pesquisar estações por código ou nome através da API da CP" } },
        { id: "RF_02", text: { en: "Add accessibility data to a station", pt: "Adicionar dados de acessibilidade a uma estação" } },
        { id: "RF_03", text: { en: "Show accessibility indicators, overall and by region", pt: "Mostrar indicadores de acessibilidade, gerais e por região" } },
        { id: "RF_04", text: { en: "Log each lift's status (working / out of order)", pt: "Registar o estado de cada elevador (operacional / avariado)" } },
      ],
      nonFunctional: [
        { id: "RNF_01", text: { en: "Fast responses when reading data", pt: "Respostas rápidas na consulta de dados" } },
        { id: "RNF_02", text: { en: "No validation of incomplete data", pt: "Sem validação de dados incompletos" } },
        { id: "RNF_03", text: { en: "Management features for signed-in users only", pt: "Funcionalidades de gestão só para utilizadores autenticados" } },
        { id: "RNF_04", text: { en: "An intuitive editing interface", pt: "Uma interface de edição intuitiva" } },
      ],
    },
    {
      id: "trace",
      type: "storyTrace",
      title: { en: "Requirements → screen → test", pt: "Requisitos → ecrã → teste" },
      intro: {
        en: "Pick a user story to see its acceptance criteria, the screen that delivers it and how it was tested.",
        pt: "Escolhe uma user story para ver os critérios de aceitação, o ecrã que a cumpre e como foi testada.",
      },
      stories: [
        {
          id: "US-01",
          priority: { en: "UC01", pt: "UC01" },
          story: {
            en: "As a CP user, I want to search a station by name or code, so that I can see its accessibility without going through a spreadsheet.",
            pt: "Como utilizador da CP, quero pesquisar uma estação por nome ou código, para ver a sua acessibilidade sem procurar numa folha de cálculo.",
          },
          criteria: [
            { en: "Given I am signed in with my CP account", pt: "Dado que tenho sessão iniciada com a conta da CP" },
            { en: "When I search by name or code", pt: "Quando pesquiso por nome ou código" },
            { en: "Then I see the matching stations and their accessibility level, and a clear message if CP's API is unavailable", pt: "Então vejo as estações correspondentes e o seu nível de acessibilidade, e uma mensagem clara se a API da CP estiver indisponível" },
          ],
          screen: { en: "Station search", pt: "Pesquisa de estações" },
          test: { en: "CT_EG01 · CP's API down", pt: "CT_EG01 · API da CP em baixo" },
          image: shot("sim-search.png", 508, 887, "Station search", "Pesquisa de estações"),
        },
        {
          id: "US-02",
          priority: { en: "UC02", pt: "UC02" },
          story: {
            en: "As a backoffice manager, I want to edit a station's accessibility data, so that it stays accurate.",
            pt: "Como gestor do backoffice, quero editar os dados de acessibilidade de uma estação, para que se mantenham corretos.",
          },
          criteria: [
            { en: "Given I have the manager role", pt: "Dado que tenho o perfil de gestor" },
            { en: "When I edit a station's SIM service, ramps or parking and save", pt: "Quando edito o serviço SIM, as rampas ou o estacionamento de uma estação e guardo" },
            { en: "Then the change is saved with my name and the date, and users without the role can't edit", pt: "Então a alteração fica guardada com o meu nome e a data, e quem não tem o perfil não consegue editar" },
          ],
          screen: { en: "Station details", pt: "Detalhes da estação" },
          test: { en: "Checked against UC02", pt: "Verificado contra o UC02" },
          image: shot("sim-station.png", 499, 887, "Station accessibility details", "Detalhes de acessibilidade da estação"),
        },
        {
          id: "US-03",
          priority: { en: "UC03", pt: "UC03" },
          story: {
            en: "As a backoffice manager, I want to mark a lift as out of order and see its history, so that failures are recorded and the right entities are told.",
            pt: "Como gestor do backoffice, quero marcar um elevador como avariado e ver o seu histórico, para as avarias ficarem registadas e as entidades certas serem avisadas.",
          },
          criteria: [
            { en: "Given a lift is working", pt: "Dado que um elevador está operacional" },
            { en: "When I mark it as out of order", pt: "Quando o marco como avariado" },
            { en: "Then the change goes into its history and the platform offers to notify the maintenance entities", pt: "Então a mudança entra no histórico e a plataforma propõe notificar as entidades de manutenção" },
          ],
          screen: { en: "Lift failure history", pt: "Histórico de avarias" },
          test: { en: "CT_UC03 · station with no failure history", pt: "CT_UC03 · estação sem histórico de avarias" },
          image: shot("sim-failures.png", 510, 884, "Lift failure history", "Histórico de avarias de elevadores"),
        },
        {
          id: "US-04",
          priority: { en: "UC04", pt: "UC04" },
          story: {
            en: "As a backoffice manager, I want to see network-wide accessibility levels, so that I can spot stations or regions that need attention.",
            pt: "Como gestor do backoffice, quero ver os níveis de acessibilidade de toda a rede, para identificar estações ou regiões que precisam de atenção.",
          },
          criteria: [
            { en: "Given station data has been filled in", pt: "Dado que os dados das estações estão preenchidos" },
            { en: "When I open the view by commercial line", pt: "Quando abro a vista por linha comercial" },
            { en: "Then each line shows how many stations are accessible, partial or limited", pt: "Então cada linha mostra quantas estações são acessíveis, parciais ou limitadas" },
          ],
          screen: { en: "By commercial line", pt: "Por linha comercial" },
          test: { en: "Checked against UC04", pt: "Verificado contra o UC04" },
          image: shot("sim-lines.png", 507, 884, "Stations by commercial line", "Estações por linha comercial"),
        },
      ],
    },
    {
      id: "rules",
      type: "list",
      title: { en: "Business rules", pt: "Regras de negócio" },
      items: [
        { en: "Any CP account can read accessibility data; editing, lift history and network indicators are for managers only.", pt: "Qualquer conta CP pode consultar os dados; a edição, o histórico de elevadores e os indicadores da rede são só para gestores." },
        { en: "A station's accessibility percentage is calculated from SIM service, lifts and ramps.", pt: "A percentagem de acessibilidade de uma estação é calculada a partir do serviço SIM, dos elevadores e das rampas." },
        { en: "A lift's downtime is counted automatically from the start of the failure.", pt: "O tempo de inatividade de um elevador é contado automaticamente desde o início da avaria." },
        { en: "A lift stays “out of order” until someone sets it back to working.", pt: "Um elevador fica “avariado” até alguém o voltar a marcar como operacional." },
      ],
    },
    {
      id: "data",
      type: "stats",
      title: { en: "Data & architecture", pt: "Dados e arquitetura" },
      stats: [
        { value: "17 → 11", label: { en: "tables in the data model I designed", pt: "tabelas no modelo de dados que desenhei" } },
        { value: "105", label: { en: "stations with no code in the API, documented", pt: "estações sem código na API, documentadas" } },
        { value: "33", label: { en: "stations with no line data yet, documented", pt: "estações ainda sem dados de linha, documentadas" } },
      ],
      body: {
        en: "Station is the central entity, keyed by the code CP's API returns, so names are never duplicated locally. Data that occurs once per station is 1:1; data that varies, such as lifts and platform segments, is 1:N.",
        pt: "A Estação é a entidade central, identificada pelo código que a API da CP devolve, para os nomes nunca serem duplicados localmente. Os dados que existem uma vez por estação são 1:1; os que variam, como elevadores e segmentos de plataforma, são 1:N.",
      },
      diagrams: [
        {
          kind: "entities",
          center: {
            name: { en: "Station", pt: "Estação" },
            note: { en: "Keyed by the code from CP's API · type · commercial line", pt: "Identificada pelo código da API da CP · tipo · linha comercial" },
          },
          groups: [
            {
              relation: "1:1",
              name: { en: "Accessibility", pt: "Acessibilidade" },
              note: { en: "Ramps, parking, accessible toilet, tactile paving, SIM service, restrictions", pt: "Rampas, estacionamento, WC acessível, piso tátil, serviço SIM, restrições" },
            },
            {
              relation: "1:N",
              name: { en: "Services and schedules", pt: "Serviços e horários" },
              note: { en: "Rail service, schedules, platform service type, mobility", pt: "Serviço ferroviário, horários, tipo de serviço na plataforma, mobilidade" },
            },
            {
              relation: "0:N",
              name: { en: "Contacts", pt: "Contactos" },
              note: { en: "Name and email of who to notify", pt: "Nome e email de quem notificar" },
            },
            {
              relation: "1:N",
              name: { en: "Lines", pt: "Linhas" },
              note: { en: "Line number, escalators", pt: "Número da linha, escadas rolantes" },
              children: [
                { relation: "1:N", name: { en: "Platform segments", pt: "Segmentos de plataforma" }, note: { en: "Platform height, length", pt: "Altura da plataforma, comprimento" } },
              ],
            },
            {
              relation: "1:N",
              name: { en: "Lifts", pt: "Elevadores" },
              note: { en: "Status, notes, when the current failure started", pt: "Estado, notas, início da avaria atual" },
              children: [
                { relation: "1:N", name: { en: "Lines served", pt: "Linhas servidas" }, note: { en: "Which platforms each lift reaches", pt: "A que plataformas chega cada elevador" } },
                { relation: "1:N", name: { en: "Status history", pt: "Histórico de estados" }, note: { en: "Previous → new status, when and by whom", pt: "Estado anterior → novo, quando e por quem" } },
              ],
            },
          ],
          caption: { en: "Simplified data model: what each table holds and how it relates to Station.", pt: "Modelo de dados simplificado: o que guarda cada tabela e como se liga à Estação." },
          original: shot("sim-der.png", 872, 690, "Full entity-relationship diagram", "Diagrama entidade-relação completo"),
        },
        {
          kind: "layers",
          layers: [
            { name: { en: "Presentation", pt: "Apresentação" }, items: [{ en: "CP website · Next.js front end", pt: "Website da CP · front end em Next.js" }] },
            {
              name: { en: "Application", pt: "Aplicação" },
              items: [
                { en: "REST API (Spring Boot)", pt: "API REST (Spring Boot)" },
                { en: "Search", pt: "Pesquisa" },
                { en: "View & edit", pt: "Consulta e edição" },
                { en: "Lift history", pt: "Histórico de elevadores" },
                { en: "Dashboard", pt: "Dashboard" },
              ],
            },
            {
              name: { en: "Business", pt: "Negócio" },
              items: [
                { en: "Auth", pt: "Autenticação" },
                { en: "Accessibility management", pt: "Gestão de acessibilidade" },
                { en: "Lift status", pt: "Estado dos elevadores" },
                { en: "Notifications", pt: "Notificações" },
                { en: "Station reference", pt: "Referência de estações" },
              ],
            },
            {
              name: { en: "Infrastructure", pt: "Infraestrutura" },
              items: [
                { en: "Microsoft Entra ID", pt: "Microsoft Entra ID" },
                { en: "SQL Server", pt: "SQL Server" },
                { en: "SMTP", pt: "SMTP" },
                { en: "CP's API", pt: "API da CP" },
              ],
            },
          ],
          caption: { en: "Four-layer architecture, from the screen down to the external services.", pt: "Arquitetura em quatro camadas, do ecrã até aos serviços externos." },
          original: shot("sim-architecture.png", 1004, 690, "Full architecture diagram", "Diagrama de arquitetura completo"),
        },
      ],
    },
    {
      id: "decisions",
      type: "cards",
      title: { en: "Design decisions", pt: "Decisões de design" },
      items: [
        {
          label: { en: "ADR-01", pt: "ADR-01" },
          title: { en: "CP's station code is the primary key", pt: "O código da estação da CP é a chave primária" },
          text: {
            en: "The name is resolved at runtime from CP's API, never stored locally. No duplicated data, and nothing goes stale if CP renames a station.",
            pt: "O nome é obtido em tempo real da API da CP e nunca é guardado localmente. Não há dados duplicados e nada fica desatualizado se a CP mudar o nome de uma estação.",
          },
        },
        {
          label: { en: "ADR-02", pt: "ADR-02" },
          title: { en: "Roles come from Microsoft Entra ID", pt: "Os perfis vêm do Microsoft Entra ID" },
          text: {
            en: "User or manager is decided by Entra ID, not a local table. One source of permissions; the database only records who edited (updated_by).",
            pt: "Ser utilizador ou gestor é decidido pelo Entra ID, não por uma tabela local. Uma só fonte de permissões; a base de dados só regista quem editou (updated_by).",
          },
        },
        {
          label: { en: "ADR-03", pt: "ADR-03" },
          title: { en: "Failure alerts are confirmed by a person", pt: "Os alertas de avaria são confirmados por uma pessoa" },
          text: {
            en: "The email is pre-filled and the recipients can be edited before sending, instead of an automatic alert. The manager stays in control and avoids false alarms.",
            pt: "O email vem pré-preenchido e os destinatários podem ser editados antes de enviar, em vez de um alerta automático. O gestor mantém o controlo e evitam-se falsos alarmes.",
          },
        },
        {
          label: { en: "ADR-04", pt: "ADR-04" },
          title: { en: "Lift history is recorded automatically", pt: "O histórico dos elevadores é automático" },
          text: {
            en: "Every status change is logged without extra work for the manager. That is what makes downtime measurable.",
            pt: "Cada mudança de estado fica registada sem trabalho extra para o gestor. É isso que permite medir o tempo de avaria.",
          },
        },
      ],
    },
    {
      id: "flow",
      type: "diagram",
      title: { en: "Key flow: reporting a lift failure", pt: "Fluxo principal: comunicar uma avaria" },
      body: {
        en: "When a manager marks a lift as out of order, the platform offers to notify the maintenance entities, pre-fills the message and sends it by email.",
        pt: "Quando um gestor marca um elevador como avariado, a plataforma propõe notificar as entidades de manutenção, pré-preenche a mensagem e envia-a por email.",
      },
      diagram: {
        kind: "flow",
        steps: [
          { actor: { en: "Manager", pt: "Gestor" }, text: { en: "Marks a lift as out of order and saves", pt: "Marca um elevador como avariado e guarda" }, user: true },
          { actor: { en: "Platform", pt: "Plataforma" }, text: { en: "Detects the change and asks: notify the entities?", pt: "Deteta a mudança e pergunta: notificar as entidades?" } },
          { actor: { en: "Platform", pt: "Plataforma" }, text: { en: "Opens an email preview with the subject and message pre-filled", pt: "Abre a pré-visualização do email com assunto e mensagem pré-preenchidos" } },
          { actor: { en: "Manager", pt: "Gestor" }, text: { en: "Reviews and adjusts the recipients", pt: "Revê e ajusta os destinatários" }, user: true },
          { actor: { en: "Platform", pt: "Plataforma" }, text: { en: "Adds the entities by default: IP, COL/CP and PO, and builds the report", pt: "Junta as entidades por defeito: IP, COL/CP e PO, e gera o relatório" } },
          { actor: { en: "Platform", pt: "Plataforma" }, text: { en: "Sends the email with the report by SMTP", pt: "Envia o email com o relatório por SMTP" } },
        ],
        caption: { en: "Highlighted steps are done by the manager; the rest is automatic.", pt: "Os passos destacados são feitos pelo gestor; o resto é automático." },
        original: shot("sim-failure-flow.png", 1029, 326, "Full technical flow", "Fluxo técnico completo"),
      },
    },
    {
      id: "platform",
      type: "gallery",
      title: { en: "The platform", pt: "A plataforma" },
      screens: [
        { title: { en: "Station search", pt: "Pesquisa de estações" }, text: { en: "All stations with their accessibility level at a glance.", pt: "Todas as estações e o seu nível de acessibilidade num relance." }, image: shot("sim-search.png", 508, 887, "Station search", "Pesquisa de estações") },
        { title: { en: "By commercial line", pt: "Por linha comercial" }, text: { en: "Each line shows how many stations are accessible, partial or limited.", pt: "Cada linha mostra quantas estações são acessíveis, parciais ou limitadas." }, image: shot("sim-lines.png", 507, 884, "Stations by commercial line", "Estações por linha comercial") },
        { title: { en: "Station details", pt: "Detalhes da estação" }, text: { en: "SIM service, ramps, parking and more, editable by managers.", pt: "Serviço SIM, rampas, estacionamento e mais, editáveis por gestores." }, image: shot("sim-station.png", 499, 887, "Station accessibility details", "Detalhes de acessibilidade da estação") },
        { title: { en: "Platform access", pt: "Acessos às plataformas" }, text: { en: "Each lift, the platforms it serves and its current status.", pt: "Cada elevador, as plataformas que serve e o estado atual." }, image: shot("sim-access.png", 506, 885, "Lifts and platform access", "Elevadores e acessos às plataformas") },
        { title: { en: "Lift failure history", pt: "Histórico de avarias" }, text: { en: "Network-wide failures, date filters and the notify button.", pt: "Avarias em toda a rede, filtros por data e o botão de notificar." }, image: shot("sim-failures.png", 510, 884, "Lift failure history", "Histórico de avarias de elevadores") },
      ],
    },
    {
      id: "validation",
      type: "cards",
      title: { en: "Validation", pt: "Validação" },
      items: [
        { label: { en: "With users", pt: "Com utilizadores" }, title: { en: "Two demos", pt: "Duas demonstrações" }, text: { en: "Shown to the commercial team, who then provided pilot station profiles to test with real data.", pt: "Apresentadas à equipa comercial, que indicou estações-piloto para testar com dados reais." } },
        { label: { en: "Against use cases", pt: "Contra os casos de uso" }, title: { en: "UC01–UC04", pt: "UC01–UC04" }, text: { en: "Each feature checked against its use case, including role-based access to editing and history.", pt: "Cada funcionalidade verificada contra o seu caso de uso, incluindo o acesso por perfil à edição e ao histórico." } },
        { label: { en: "Edge cases", pt: "Casos limite" }, title: { en: "CT_EG01 · CT_UC03", pt: "CT_EG01 · CT_UC03" }, text: { en: "CP's API is down; a station with no failure history. Endpoints tested in Postman.", pt: "A API da CP em baixo; uma estação sem histórico de avarias. Endpoints testados no Postman." } },
      ],
    },
    {
      id: "learned",
      type: "text",
      title: { en: "What I learned", pt: "O que aprendi" },
      body: [
        {
          en: "Communication became my most-used skill: the project depended on constant contact with stakeholders. I also learned how teamwork works in a company, and how much each person's contribution shapes the quality and pace of the result.",
          pt: "A comunicação tornou-se a competência que mais usei, porque o projeto dependia de contacto constante com os stakeholders. Também aprendi como funciona o trabalho em equipa numa empresa, e o quanto o contributo de cada pessoa influencia a qualidade e o ritmo do resultado.",
        },
      ],
    },
    {
      id: "next",
      type: "list",
      title: { en: "Recommendations", pt: "Recomendações" },
      items: [
        { en: "Make the API address configurable per environment before going to production.", pt: "Tornar o endereço da API configurável por ambiente antes de ir para produção." },
        { en: "Keep filling in stations without a code or line data as new Network Statements come out.", pt: "Continuar a preencher as estações sem código ou sem dados de linha à medida que saem novos Diretórios da Rede." },
        { en: "Give the platform its own Entra ID app registration.", pt: "Dar à plataforma o seu próprio registo de aplicação no Entra ID." },
        { en: "Keep the feedback loop with the commercial team going during integration.", pt: "Manter o contacto com a equipa comercial durante a integração." },
      ],
    },
  ],
};

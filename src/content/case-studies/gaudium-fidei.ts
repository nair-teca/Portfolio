import type { CaseStudy, Img } from "./types";

const shot = (file: string, en: string, pt: string): Img => ({
  src: `/images/case-studies/${file}`,
  alt: { en, pt },
  width: 420,
  height: 944,
});

export const gaudiumFidei: CaseStudy = {
  slug: "comunidade-catolica-angolana",
  status: { en: "In development", pt: "Em desenvolvimento" },
  eyebrow: { en: "Case study · Volunteer project", pt: "Estudo de caso · Projeto voluntário" },
  title: { en: "Angolan Catholic Community Platform", pt: "Plataforma da Comunidade Católica Angolana" },
  lead: {
    en: "A digital home for the Angolan Catholic Community in Lisbon: from WhatsApp chains, temporary forms and paper sheets to one platform.",
    pt: "Uma casa digital para a Comunidade Católica Angolana, em Lisboa: de correntes de WhatsApp, formulários temporários e folhas de papel para uma só plataforma.",
  },
  summary: [
    { label: { en: "Problem", pt: "Problema" }, value: { en: "Information and processes scattered across WhatsApp, paper and people", pt: "Informação e processos espalhados entre WhatsApp, papel e pessoas" } },
    { label: { en: "My role", pt: "O meu papel" }, value: { en: "Business analysis, UX/UI design, development", pt: "Análise de negócio, design UX/UI, desenvolvimento" } },
    { label: { en: "Timeline", pt: "Duração" }, value: { en: "Since November 2026", pt: "Desde novembro de 2026" } },
    { label: { en: "Tools", pt: "Ferramentas" }, value: { en: "Figma, Penpot, BPMN, user stories", pt: "Figma, Penpot, BPMN, user stories" } },
    { label: { en: "Status", pt: "Estado" }, value: { en: "Public site prototyped; members area and admin designed", pt: "Site público prototipado; área de membros e administração desenhadas" } },
  ],
  sections: [
    {
      id: "problem",
      type: "cards",
      title: { en: "The problem", pt: "O problema" },
      intro: {
        en: "The community runs on goodwill, but very little of its work is digital. Information and processes are scattered across WhatsApp groups, paper sheets and the memory of a few people, and it shows up everywhere:",
        pt: "A comunidade funciona com muita boa vontade, mas pouco do seu trabalho está digitalizado. A informação e os processos estão espalhados por grupos de WhatsApp, folhas de papel e pela memória de algumas pessoas, e isso nota-se em todo o lado:",
      },
      items: [
        {
          title: { en: "Activity payments", pt: "Pagamento de atividades" },
          text: {
            en: "Two IBANs shared with everyone, a temporary Google Form and payment proofs sent by message to two people, who match them by hand.",
            pt: "Dois IBANs partilhados com toda a gente, um Google Form temporário e comprovativos enviados por mensagem a duas pessoas, que os cruzam à mão.",
          },
          highlight: true,
        },
        {
          title: { en: "Monthly dues", pt: "Cotas mensais" },
          text: {
            en: "Several people collect the money and write the names down on paper sheets that then have to be kept.",
            pt: "Várias pessoas recebem o dinheiro e anotam os nomes em folhas de papel, que depois têm de ser guardadas.",
          },
        },
        {
          title: { en: "A new form for every activity", pt: "Um formulário novo por atividade" },
          text: {
            en: "Each activity means building a new Google Form from scratch, with the answers ending up in yet another place.",
            pt: "Cada atividade obriga a criar um Google Form de raiz, e as respostas acabam noutro sítio ainda.",
          },
        },
        {
          title: { en: "Long announcements, forwarded", pt: "Avisos longos, reencaminhados" },
          text: {
            en: "To inform the community, someone writes a long text and it gets forwarded from group to group on social media.",
            pt: "Para informar a comunidade, alguém escreve um texto longo que vai sendo reencaminhado de grupo em grupo nas redes sociais.",
          },
        },
        {
          title: { en: "Photos lost in chats", pt: "Fotografias perdidas em conversas" },
          text: {
            en: "Event photos travel from the WhatsApp group to the multimedia group, compressed, unorganised and dependent on someone forwarding them.",
            pt: "As fotografias dos eventos passam do grupo de WhatsApp para o grupo multimédia, comprimidas, sem organização e dependentes de alguém as reencaminhar.",
          },
        },
        {
          title: { en: "Questions after Mass", pt: "Dúvidas depois da missa" },
          text: {
            en: "Schedules, catechesis enrolment, documents for sacraments, group contacts: people have to find a coordinator or catechist after Mass to ask.",
            pt: "Horários, inscrições na catequese, documentos para sacramentos, contactos dos grupos: as pessoas têm de procurar um coordenador ou catequista depois da missa para perguntar.",
          },
        },
      ],
    },
    {
      id: "stakeholders",
      type: "stakeholders",
      title: { en: "Stakeholders", pt: "Stakeholders" },
      quadrants: {
        keepSatisfied: { en: "Parish of Santa Maria Madalena", pt: "Paróquia de Santa Maria Madalena" },
        manageClosely: { en: "Community coordination · Treasury", pt: "Coordenação da comunidade · Tesouraria" },
        monitor: { en: "Website visitors", pt: "Visitantes do site" },
        keepInformed: { en: "Members · Parents · Catechists · Group coordinators · Multimedia team", pt: "Membros · Pais · Catequistas · Coordenadores de grupos · Equipa multimédia" },
      },
    },
    {
      id: "elicitation",
      type: "cards",
      title: { en: "Elicitation", pt: "Levantamento" },
      items: [
        {
          title: { en: "Conversations", pt: "Conversas" },
          text: {
            en: "With the coordination team and members, about how activities, payments, dues, photos and announcements work today, and what people keep asking after Mass.",
            pt: "Com a coordenação e com membros, sobre como funcionam hoje as atividades, os pagamentos, as cotas, as fotografias e os avisos, e sobre o que as pessoas perguntam sempre depois da missa.",
          },
        },
        {
          title: { en: "Observation from the inside", pt: "Observação por dentro" },
          text: {
            en: "I helped the treasury with payments for several activities and saw first-hand how much work the shared IBANs and proofs by message created.",
            pt: "Ajudei a tesouraria nos pagamentos de várias atividades e vi por dentro o trabalho que davam os IBANs partilhados e os comprovativos por mensagem.",
          },
          highlight: true,
        },
        {
          title: { en: "Design walkthrough", pt: "Apresentação do design" },
          text: { en: "The design was presented to members with roles in the organisation.", pt: "O design foi apresentado a membros com cargos na organização." },
        },
      ],
    },
    {
      id: "process",
      type: "process",
      title: { en: "Activity payments: AS-IS → TO-BE", pt: "Pagamento de atividades: AS-IS → TO-BE" },
      intro: {
        en: "I modelled this process in detail because it is the one I observed directly, helping the treasury during activities.",
        pt: "Modelei este processo em detalhe porque foi o que observei diretamente, a ajudar a tesouraria durante as atividades.",
      },
      asIs: [
        { lane: { en: "Organisers", pt: "Organização" }, text: { en: "Share two IBANs with everyone", pt: "Partilha dois IBANs com toda a gente" } },
        { lane: { en: "Member", pt: "Membro" }, text: { en: "Fills in a temporary Google Form", pt: "Preenche um Google Form temporário" } },
        { lane: { en: "Member", pt: "Membro" }, text: { en: "Pays by bank transfer", pt: "Paga por transferência" } },
        { lane: { en: "Member", pt: "Membro" }, text: { en: "Sends the payment proof by message to two people", pt: "Envia o comprovativo por mensagem a duas pessoas" } },
        { lane: { en: "Treasury", pt: "Tesouraria" }, text: { en: "Matches proofs, transfers and the form list by hand", pt: "Cruza à mão comprovativos, transferências e a lista do formulário" } },
      ],
      toBe: [
        { lane: { en: "Member", pt: "Membro" }, text: { en: "Enrols in the platform and uploads the proof in the same step", pt: "Inscreve-se na plataforma e carrega o comprovativo no mesmo passo" } },
        { lane: { en: "Treasury", pt: "Tesouraria" }, text: { en: "Sees the activity's pending proofs and confirms them", pt: "Vê os comprovativos pendentes da atividade e confirma-os" } },
        { lane: { en: "Member", pt: "Membro" }, text: { en: "Sees the enrolment status: pending or confirmed", pt: "Vê o estado da inscrição: pendente ou confirmada" } },
      ],
      asIsNote: {
        en: "Gap: proofs are scattered across chats, nobody has one view of who has paid, and the work always falls on the same two people.",
        pt: "Falha: os comprovativos ficam espalhados por conversas, ninguém tem uma visão única de quem já pagou e o trabalho cai sempre sobre as mesmas duas pessoas.",
      },
      toBeNote: {
        en: "Result: every payment is tied to an enrolment, and the member always knows where it stands.",
        pt: "Resultado: cada pagamento fica ligado a uma inscrição, e o membro sabe sempre em que ponto está.",
      },
    },
    {
      id: "dues",
      type: "process",
      title: { en: "Monthly dues: AS-IS → TO-BE", pt: "Cotas mensais: AS-IS → TO-BE" },
      asIs: [
        { lane: { en: "Members", pt: "Membros" }, text: { en: "Several people receive the money", pt: "Várias pessoas recebem o dinheiro" } },
        { lane: { en: "Whoever receives", pt: "Quem recebe" }, text: { en: "Writes the names down on paper", pt: "Anota os nomes em papel" } },
        { lane: { en: "Treasury", pt: "Tesouraria" }, text: { en: "Keeps the sheets, which are hard to look up", pt: "Guarda as folhas, difíceis de consultar" } },
      ],
      toBe: [
        { lane: { en: "Whoever receives", pt: "Quem recebe" }, text: { en: "Records the amount per member and per month", pt: "Regista o valor por membro e por mês" } },
        { lane: { en: "Treasury", pt: "Tesouraria" }, text: { en: "Gets a monthly report automatically", pt: "Tem o relatório mensal automaticamente" } },
        { lane: { en: "Member", pt: "Membro" }, text: { en: "Sees whether their dues are up to date", pt: "Vê se tem as cotas em dia" } },
      ],
      asIsNote: { en: "Gap: nobody can quickly tell who is up to date.", pt: "Falha: ninguém consegue saber depressa quem tem as cotas em dia." },
      toBeNote: { en: "Result: every payment has a name, a month and a type.", pt: "Resultado: cada pagamento tem um nome, um mês e um tipo." },
    },
    {
      id: "requirements",
      type: "storyTrace",
      title: { en: "Requirements → screen → test", pt: "Requisitos → ecrã → teste" },
      intro: {
        en: "Pick a user story to see its acceptance criteria, the screen that delivers it and the test that will check it.",
        pt: "Escolhe uma user story para ver os critérios de aceitação, o ecrã que a cumpre e o teste que a vai verificar.",
      },
      stories: [
        {
          id: "US-01",
          priority: { en: "Must", pt: "Must" },
          story: {
            en: "As a member, I want to enrol in an activity and upload my payment proof in one place, so that I don't have to fill in temporary forms or send the proof by message.",
            pt: "Como membro, quero inscrever-me numa atividade e carregar o comprovativo no mesmo sítio, para não ter de preencher formulários temporários nem enviar o comprovativo por mensagem.",
          },
          criteria: [
            { en: "Given I am signed in and an activity is open for enrolment", pt: "Dado que tenho sessão iniciada e uma atividade tem inscrições abertas" },
            { en: "When I enrol and upload a PDF or image as proof", pt: "Quando me inscrevo e carrego um PDF ou uma imagem como comprovativo" },
            { en: "Then my enrolment is saved as Pending and the treasury can see it", pt: "Então a inscrição fica Pendente e a tesouraria consegue vê-la" },
          ],
          screen: { en: "Members › Activities", pt: "Membros › Atividades" },
          test: { en: "CT-01 · planned", pt: "CT-01 · planeado" },
          image: shot("gaudium-activities.jpg", "Activities and events screen", "Ecrã de atividades e eventos"),
        },
        {
          id: "US-02",
          priority: { en: "Must", pt: "Must" },
          story: {
            en: "As a treasurer, I want to see an activity's pending proofs and confirm them, so that I no longer match messages with bank transfers.",
            pt: "Como tesoureiro/a, quero ver os comprovativos pendentes de uma atividade e confirmá-los, para deixar de cruzar mensagens com transferências.",
          },
          criteria: [
            { en: "Given I have the treasury role", pt: "Dado que tenho o perfil de tesouraria" },
            { en: "When I open an activity's payments and confirm a proof", pt: "Quando abro os pagamentos de uma atividade e confirmo um comprovativo" },
            { en: "Then the enrolment changes to Confirmed and the member sees it", pt: "Então a inscrição passa a Confirmada e o membro vê a alteração" },
          ],
          screen: { en: "Admin › Treasury", pt: "Administração › Tesouraria" },
          test: { en: "CT-02 · planned", pt: "CT-02 · planeado" },
        },
        {
          id: "US-03",
          priority: { en: "Must", pt: "Must" },
          story: {
            en: "As a treasurer, I want to record each member's monthly dues, so that we stop keeping paper sheets and know who is up to date.",
            pt: "Como tesoureiro/a, quero registar a cota mensal de cada membro, para deixar de guardar folhas de papel e saber quem tem as cotas em dia.",
          },
          criteria: [
            { en: "Given I have the treasury role", pt: "Dado que tenho o perfil de tesouraria" },
            { en: "When I pick a member and a month and enter the amount", pt: "Quando escolho um membro e um mês e introduzo o valor" },
            { en: "Then the payment is saved with my name and the date, and appears in the monthly report", pt: "Então o pagamento fica guardado com o meu nome e a data, e aparece no relatório mensal" },
          ],
          screen: { en: "Admin › Treasury › Dues", pt: "Administração › Tesouraria › Cotas" },
          test: { en: "CT-03 · planned", pt: "CT-03 · planeado" },
        },
        {
          id: "US-04",
          priority: { en: "Should", pt: "Should" },
          story: {
            en: "As a parent, I want to see whether my child's catechesis enrolment and payment are confirmed, so that I don't have to ask the catechist.",
            pt: "Como encarregado/a de educação, quero ver se a inscrição e o pagamento do meu filho na catequese estão confirmados, para não ter de perguntar à catequista.",
          },
          criteria: [
            { en: "Given I am a guardian with a linked child", pt: "Dado que sou responsável com uma criança associada" },
            { en: "When I open the catechesis area", pt: "Quando abro a área da catequese" },
            { en: "Then I see the enrolment and payment status for each child", pt: "Então vejo o estado da inscrição e do pagamento de cada criança" },
          ],
          screen: { en: "Members › Catechesis", pt: "Membros › Catequese" },
          test: { en: "CT-04 · planned", pt: "CT-04 · planeado" },
        },
        {
          id: "US-05",
          priority: { en: "Should", pt: "Should" },
          story: {
            en: "As a member, I want each group to have a page with its schedules, enrolment, required documents and contacts, so that I don't have to find a coordinator after Mass to ask.",
            pt: "Como membro, quero que cada grupo tenha uma página com horários, inscrições, documentos necessários e contactos, para não ter de procurar um coordenador depois da missa para perguntar.",
          },
          criteria: [
            { en: "Given a group has filled in its page", pt: "Dado que um grupo preencheu a sua página" },
            { en: "When I open that group, e.g. Catechesis", pt: "Quando abro esse grupo, por exemplo a Catequese" },
            { en: "Then I see its schedules, how to enrol, the documents for each sacrament and who to contact", pt: "Então vejo os horários, como me inscrever, os documentos para cada sacramento e a quem contactar" },
          ],
          screen: { en: "Groups › Group page", pt: "Grupos › Página do grupo" },
          test: { en: "CT-05 · planned", pt: "CT-05 · planeado" },
        },
        {
          id: "US-06",
          priority: { en: "Should", pt: "Should" },
          story: {
            en: "As a member of the multimedia team, I want to receive and organise event photos in the platform, so that they stop getting lost and compressed in WhatsApp.",
            pt: "Como membro da equipa multimédia, quero receber e organizar as fotografias dos eventos na plataforma, para deixarem de se perder e de perder qualidade no WhatsApp.",
          },
          criteria: [
            { en: "Given I attended an event", pt: "Dado que estive num evento" },
            { en: "When I upload my photos to that event's album", pt: "Quando carrego as minhas fotografias para o álbum desse evento" },
            { en: "Then they keep their original quality and the multimedia team can pick which ones to publish", pt: "Então mantêm a qualidade original e a equipa multimédia escolhe quais publicar" },
          ],
          screen: { en: "Gallery", pt: "Galeria" },
          test: { en: "CT-06 · planned", pt: "CT-06 · planeado" },
          image: shot("gaudium-gallery.jpg", "Gallery screen with photos filtered by event", "Ecrã da galeria com fotografias filtradas por evento"),
        },
        {
          id: "US-07",
          priority: { en: "Could", pt: "Could" },
          story: {
            en: "As an administrator, I want to set the liturgical season, so that the public site's colours follow the calendar.",
            pt: "Como administrador/a, quero definir o tempo litúrgico, para as cores do site acompanharem o calendário.",
          },
          criteria: [
            { en: "Given I have the administrator role", pt: "Dado que tenho o perfil de administrador/a" },
            { en: "When I set the season to Advent in Settings", pt: "Quando escolho o Advento nas Definições" },
            { en: "Then the public site switches to purple, and members without the role don't see the option", pt: "Então o site público passa a roxo, e os membros sem esse perfil não veem a opção" },
          ],
          screen: { en: "Settings", pt: "Definições" },
          test: { en: "CT-07 · planned", pt: "CT-07 · planeado" },
          image: shot("gaudium-settings.jpg", "Settings screen", "Ecrã de definições"),
        },
      ],
    },
    {
      id: "rules",
      type: "list",
      title: { en: "Business rules", pt: "Regras de negócio" },
      items: [
        { en: "Only administrators can change the liturgical season.", pt: "Só quem administra pode mudar o tempo litúrgico." },
        { en: "Children don't have accounts: they are linked to a guardian's profile.", pt: "As crianças não têm conta: ficam associadas ao perfil de um responsável." },
        { en: "Dues are recorded per member and per month, together with who recorded them.", pt: "As cotas são registadas por membro e por mês, juntamente com quem as registou." },
        { en: "An enrolment only becomes Confirmed after the treasury confirms the payment proof.", pt: "Uma inscrição só fica Confirmada depois de a tesouraria confirmar o comprovativo." },
      ],
    },
    {
      id: "decisions",
      type: "cards",
      title: { en: "Design decisions", pt: "Decisões de design" },
      items: [
        {
          label: { en: "ADR-01 · Accepted", pt: "ADR-01 · Aceite" },
          title: { en: "Guardian profiles, not accounts for children", pt: "Perfis de responsável, não contas para crianças" },
          text: {
            en: "Parents hold a guardian profile with linked children. Children don't sign in, and data about minors stays under an adult's control.",
            pt: "Os pais têm um perfil de responsável com as crianças associadas. As crianças não iniciam sessão, e os dados de menores ficam sob controlo de um adulto.",
          },
        },
        {
          label: { en: "ADR-02 · Accepted", pt: "ADR-02 · Aceite" },
          title: { en: "Only admins change the liturgical season", pt: "Só quem administra muda o tempo litúrgico" },
          text: {
            en: "The season changes colours and some texts on the public site, so it sits behind the administrator role to avoid accidental changes.",
            pt: "O tempo litúrgico muda cores e alguns textos do site público, por isso fica reservado ao perfil de administrador para evitar alterações acidentais.",
          },
        },
        {
          label: { en: "ADR-03 · Proposed", pt: "ADR-03 · Proposta" },
          title: { en: "Payment proofs live in the platform", pt: "Os comprovativos ficam na plataforma" },
          text: {
            en: "Proofs are uploaded with the enrolment instead of sent by private message, and confirming them becomes the treasury's job.",
            pt: "Os comprovativos são carregados com a inscrição em vez de enviados por mensagem privada, e a confirmação passa a ser da tesouraria.",
          },
        },
        {
          label: { en: "ADR-04 · Proposed", pt: "ADR-04 · Proposta" },
          title: { en: "One destination account, shown at enrolment", pt: "Uma conta de destino, indicada na inscrição" },
          text: {
            en: "Replaces the two IBANs shared with everyone, so each payment arrives where the treasury expects it.",
            pt: "Substitui os dois IBANs partilhados com toda a gente, para cada pagamento chegar onde a tesouraria o espera.",
          },
        },
      ],
    },
    {
      id: "prototype",
      type: "video",
      title: { en: "Prototype walkthrough", pt: "Visita ao protótipo" },
      intro: {
        en: "The public site, made clickable in Penpot. Jump to a chapter:",
        pt: "O site público, tornado clicável no Penpot. Salta para um capítulo:",
      },
      src: "/videos/gaudium-prototype.mp4",
      poster: "/images/case-studies/gaudium-home.jpg",
      chapters: [
        { start: 0, label: { en: "Home page and live mass", pt: "Página inicial e missa em direto" } },
        { start: 66, label: { en: "Community, groups and joining a group", pt: "Comunidade, grupos e inscrição num grupo" } },
        { start: 168, label: { en: "Gallery and activities", pt: "Galeria e atividades" } },
        { start: 216, label: { en: "Settings and liturgical season", pt: "Definições e tempo litúrgico" } },
      ],
      note: { en: "Designed in Figma, prototyped in Penpot.", pt: "Desenhado no Figma, prototipado no Penpot." },
    },
    {
      id: "validation",
      type: "cards",
      title: { en: "Validation", pt: "Validação" },
      items: [
        {
          label: { en: "Done", pt: "Feito" },
          title: { en: "Design walkthrough", pt: "Apresentação do design" },
          text: { en: "Presented to members with roles in the community's organisation.", pt: "Apresentado a membros com cargos na organização da comunidade." },
        },
        {
          label: { en: "In progress", pt: "Em curso" },
          title: { en: "Structured feedback", pt: "Feedback estruturado" },
          text: { en: "A short form for the people who saw the design, to turn opinions into concrete changes.", pt: "Um formulário curto para quem viu o design, para transformar opiniões em alterações concretas." },
          highlight: true,
        },
        {
          label: { en: "Next", pt: "A seguir" },
          title: { en: "What I'll measure", pt: "O que vou medir" },
          text: { en: "Share of payments confirmed in the platform and of dues recorded digitally.", pt: "Percentagem de pagamentos confirmados na plataforma e de cotas registadas digitalmente." },
        },
      ],
    },
    {
      id: "learned",
      type: "text",
      title: { en: "What I learned", pt: "O que aprendi" },
      body: [
        {
          en: "I learned to apply analysis techniques with the client firmly in mind. The community brings together people of every age, and older members in particular can be wary of change: a proposal only makes sense to them when it touches a problem they already feel.",
          pt: "Aprendi a aplicar técnicas de análise a pensar fortemente no cliente. A comunidade junta pessoas de todas as idades, e os mais velhos, em particular, mostram alguma resistência à mudança: uma proposta só faz sentido para eles quando toca num problema que já sentem.",
        },
        {
          en: "As an independent project with no formal supervision, it also taught me to research on my own, and to use AI deliberately, as a tool that works in my favour.",
          pt: "Por ser um projeto independente, sem orientação formal, ensinou-me também a pesquisar por conta própria e a usar a IA de forma inteligente, como uma ferramenta a meu favor.",
        },
      ],
    },
    {
      id: "next",
      type: "list",
      title: { en: "Next steps", pt: "Próximos passos" },
      items: [
        { en: "Collect structured feedback and update the backlog.", pt: "Recolher feedback estruturado e atualizar o backlog." },
        { en: "Run a short usability test of enrolment and payment with a few members.", pt: "Fazer um teste de usabilidade curto da inscrição e do pagamento com alguns membros." },
        { en: "Build the Must stories first: enrolment with proof, treasury confirmation and dues.", pt: "Desenvolver primeiro as histórias Must: inscrição com comprovativo, confirmação da tesouraria e cotas." },
        { en: "Design the missing frames: group pages and an announcements area.", pt: "Desenhar os frames em falta: páginas dos grupos e uma área de avisos." },
      ],
    },
  ],
};

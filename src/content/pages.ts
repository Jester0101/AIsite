import type { ServiceSlug } from "@/lib/routes";

export type DiagnosticProblem = {
  id: string;
  prompt: string;
  title: string;
  impact: string;
  inspect: string;
  fix: string;
  service: ServiceSlug;
};

export type ServicePage = {
  slug: ServiceSlug;
  marker: string;
  label: string;
  title: string;
  headline: string;
  summary: string;
  situations: string[];
  touches: string[];
  builds: string[];
  deliverables: string[];
  outcome: string;
};

export type ProcessStage = {
  id: string;
  label: string;
  note: string;
  client: string;
  studio: string;
  systems: string;
  deliverable: string;
};

export type PagesContent = {
  nav: Record<"services" | "process" | "questions" | "data" | "studio" | "work" | "contact" | "menu" | "skip", string>;
  common: Record<"start" | "explore" | "viewService" | "whatWeTouch" | "whatWeBuild" | "deliverables" | "situations" | "outcome" | "client" | "studio" | "systems" | "handover", string>;
  homeProblems: { marker: string; title: string; lead: string; cards: { title: string; body: string; chips: string[] }[]; action: string };
  services: { marker: string; title: string; lead: string; items: ServicePage[] };
  process: {
    marker: string;
    title: string;
    lead: string;
    phases: [string, string, string, string];
    stages: ProcessStage[];
    closing: string;
    preview: {
      marker: string;
      title: string;
      lead: string;
      inputLabel: string;
      input: string;
      outputLabel: string;
      output: string;
      phaseAction: string;
      phaseResult: string;
    };
  };
  questions: {
    marker: string; title: string; lead: string; back: string; progress: string;
    /** One frequency scale, reused by every friction question. */
    scale: { label: string; perMonth: number }[];
    people: { prompt: string; note: string; options: { label: string; factor: number }[] };
    duration: { prompt: string; note: string; options: { label: string; hours: number }[] };
    result: {
      marker: string; unit: string; lead: string; formula: string;
      factorEvents: string;
      /** Both forms: a single person or a single hour must not read as plural. */
      factorPeople: string; factorPeopleOne: string;
      factorHours: string; factorHoursOne: string;
      honesty: string; routes: string; none: string; noneLead: string;
      action: string; noneAction: string; reset: string;
    };
    impact: string; inspect: string; fix: string;
    problems: DiagnosticProblem[];
  };
  data: { marker: string; title: string; lead: string; promise: string };
  studio: {
    marker: string;
    title: string;
    lead: string;
    principle: string;
    body: string[];
    photoPending: string;
    people: { id: "alexander" | "ivan"; name: string; role: string; body: string }[];
  };
  work: { marker: string; title: string; lead: string; noteTitle: string; noteBody: string; slots: { label: string; title: string; body: string }[] };
  contact: { marker: string; title: string; lead: string };
};

const en: PagesContent = {
  nav: { services: "Services", process: "Process", questions: "Questions", data: "Security & ownership", studio: "Studio", work: "Work", contact: "Start with an audit", menu: "Menu", skip: "Skip to content" },
  common: { start: "Start with an audit", explore: "See how it works", viewService: "View this service", whatWeTouch: "What we inspect and touch", whatWeBuild: "What we build", deliverables: "What lands with your team", situations: "This is usually the problem", outcome: "Useful outcome", client: "Your team", studio: "A&I", systems: "Systems + data", handover: "Deliverable" },
  homeProblems: {
    marker: "01 / Friction",
    title: "The expensive part is often hiding between your tools.",
    lead: "Before proposing software, we look for the handoffs where work gets copied, delayed, lost or rebuilt every week.",
    cards: [
      { title: "People retype the same information", body: "Mail, forms, spreadsheets and the CRM all hold a slightly different version.", chips: ["Mail", "Forms", "Spreadsheets", "CRM"] },
      { title: "A simple change needs a developer", body: "Your team waits to publish a page, fix a workflow or add one field.", chips: ["Your team", "Developer", "Publish"] },
      { title: "AI is either unused or uncontrolled", body: "Licences exist, but nobody has a safe task, review step or shared way of working.", chips: ["Licences", "Safe task", "Review step"] },
    ],
    action: "Run the free diagnostic",
  },
  services: {
    marker: "02 / Build",
    title: "One team for the parts that need to work together.",
    lead: "Web, software, integrations and applied AI are different surfaces of the same business system. We design and hand them over together.",
    items: [
      {
        slug: "web-development", marker: "WEB", label: "Web development", title: "Websites and web applications", headline: "A fast public face, connected to the work behind it.", summary: "Marketing sites, portals and web applications that remain quick on a phone and editable by the people who run them.",
        situations: ["Publishing is blocked by a developer", "The mobile experience loses enquiries", "The site and internal systems do not exchange data"],
        touches: ["Content and page structure", "Forms, CRM and analytics", "Access, dependencies and hosting boundaries"],
        builds: ["Marketing websites and landing pages", "Customer portals and internal web apps", "Reusable content systems and integrations"],
        deliverables: ["Reviewed source code in your repository", "Hosting and accounts in your name", "A release and editing workflow your team can use"],
        outcome: "Your team can publish and operate the site without waiting for us.",
      },
      {
        slug: "custom-software", marker: "SOFT", label: "Custom software", title: "Software and missing features", headline: "Build the missing part instead of living around it.", summary: "When an off-the-shelf tool stops short, we make the focused application, feature or service that closes the gap.",
        situations: ["A critical workflow lives in one spreadsheet", "A purchased tool cannot express your rules", "Staff maintain the same record in several places"],
        touches: ["The current workflow and edge cases", "Existing APIs, data and permissions", "Who maintains the result after launch"],
        builds: ["Internal tools and operational dashboards", "Features inside an existing product", "APIs, migrations and data utilities"],
        deliverables: ["Tested source code", "Technical and operator documentation", "A runbook for the next person"],
        outcome: "The missing capability becomes a maintainable part of your stack.",
      },
      {
        slug: "automation", marker: "FLOW", label: "Automation", title: "Automation and integrations", headline: "Remove the repeated handoff, while keeping the human decision.", summary: "We map how information moves, connect systems through their real APIs and make failure visible before it causes silent damage.",
        situations: ["Leads wait in a shared inbox", "Invoices or documents are re-entered by hand", "Reports are rebuilt from exports every week"],
        touches: ["Mailboxes, forms and document stores", "CRM, ERP and accounting systems", "Rules, exceptions and approval points"],
        builds: ["Lead intake and qualification routes", "Document and invoice processing", "Reliable reporting and system integrations"],
        deliverables: ["A readable system map", "Failure alerts and continuity checks", "Credentials and code in your accounts"],
        outcome: "Information arrives where it belongs without being retyped.",
      },
      {
        slug: "ai-enablement", marker: "AI", label: "AI enablement", title: "Applied AI and team training", headline: "Give AI one accountable job, then teach people to supervise it.", summary: "We identify useful tasks, define what a model may see and do, add human review and train the team that will operate it.",
        situations: ["Paid AI tools sit unused", "Staff use models with no shared rules", "An agent demo exists but nobody trusts it in production"],
        touches: ["The named task and acceptable failure", "Data boundaries and model choices", "Human review, logging and shutdown"],
        builds: ["Task-bounded agents and assistants", "Retrieval and document workflows", "Hands-on training and an internal AI playbook"],
        deliverables: ["A system your team can stop and inspect", "Plain-language operating rules", "People trained on their real work"],
        outcome: "Only reviewed, useful work continues into the business process.",
      },
    ],
  },
  process: {
    marker: "03 / Process",
    title: "See every system we touch, every decision we need, and what you receive.",
    lead: "The project stays legible from the first map to handover. The pipeline is the same for a site, an integration or an AI workflow.",
    preview: {
      marker: "How projects move",
      title: "From hidden friction to a system your team owns.",
      lead: "We expose the route, prove the risky part, connect the real stack and transfer every key.",
      inputLabel: "Starting point",
      input: "Work spread across people and tools",
      outputLabel: "Handover",
      output: "A working route in your accounts",
      phaseAction: "What changes",
      phaseResult: "You receive",
    },
    phases: ["01-02 / Expose the route", "03 / Test the risk", "04-05 / Build + connect", "06-07 / Launch + hand over"],
    stages: [
      { id: "understand", label: "Understand", note: "Name the useful result", client: "Shows the work as it happens today", studio: "Observes users and asks where time or trust is lost", systems: "Inventory of tools, accounts and data", deliverable: "Problem statement + success condition" },
      { id: "map", label: "Map", note: "Make the route visible", client: "Confirms owners, exceptions and approvals", studio: "Draws the flow and failure cases", systems: "Inputs, outputs, permissions and EU boundary", deliverable: "System map + agreed scope" },
      { id: "prototype", label: "Prototype", note: "Test the risky part first", client: "Uses a focused working slice", studio: "Builds the smallest proof with real constraints", systems: "Sandbox or safe sample data", deliverable: "Clickable or running proof" },
      { id: "build", label: "Build", note: "Ship useful slices", client: "Reviews real work, not slides", studio: "Implements interface, logic and tests", systems: "Repository, environments and audit trail", deliverable: "Production-ready increments" },
      { id: "connect", label: "Connect", note: "Wire the real stack", client: "Provides controlled access and owners", studio: "Integrates APIs and makes failure visible", systems: "CRM, ERP, mail, documents or models", deliverable: "Connected end-to-end route" },
      { id: "launch", label: "Launch", note: "Commission with the team", client: "Runs real cases and signs off", studio: "Monitors, fixes and documents", systems: "Production data with rollback available", deliverable: "Working production system" },
      { id: "own", label: "Own", note: "Remove dependency on us", client: "Receives access and operating knowledge", studio: "Transfers code, accounts and training", systems: "Everything stays in client-controlled accounts", deliverable: "Code + credentials + runbook" },
    ],
    closing: "We can keep improving the system, but it never depends on a private account only we control.",
  },
  questions: {
    marker: "Free diagnostic",
    title: "Where is your business losing time between systems?",
    lead: "Eight free questions about how the work actually moves. At the end you get the hours your answers add up to and the routes we would inspect first.",
    back: "Back",
    progress: "Question",
    scale: [
      { label: "Every day", perMonth: 20 },
      { label: "A few times a week", perMonth: 8 },
      { label: "A few times a month", perMonth: 3 },
      { label: "This is not us", perMonth: 0 },
    ],
    people: {
      prompt: "When one of these goes wrong, how many people get pulled in?",
      note: "Count everyone who has to stop what they were doing.",
      options: [
        { label: "One person sorts it out", factor: 1 },
        { label: "Two or three", factor: 2.5 },
        { label: "Four or more", factor: 5 },
      ],
    },
    duration: {
      prompt: "And how long does sorting it out usually take?",
      note: "From noticing the problem to the work being correct again.",
      options: [
        { label: "About fifteen minutes", hours: 0.25 },
        { label: "About half an hour", hours: 0.5 },
        { label: "About an hour", hours: 1 },
        { label: "Half a day or more", hours: 4 },
      ],
    },
    result: {
      marker: "Result",
      unit: "hours a month",
      lead: "That is what your own answers multiply out to. Nothing here is a benchmark and nothing is borrowed from another company.",
      formula: "How the number is built",
      factorEvents: "interruptions a month",
      factorPeople: "people pulled in",
      factorPeopleOne: "person pulled in",
      factorHours: "hours each time",
      factorHoursOne: "hour each time",
      honesty: "This is your estimate, not our measurement. We print the arithmetic so you can argue with it. A number worth acting on exists only after we watch the workflow.",
      routes: "The routes that are broken",
      none: "None of this sounds like your business.",
      noneLead: "That is a real answer, and we would rather have it than a form filled in for the sake of it. If something else is costing your team time, describe it and we will look at that instead.",
      action: "Discuss these problems",
      noneAction: "Tell us what it is instead",
      reset: "Start over",
    },
    impact: "What it costs", inspect: "What we inspect", fix: "Likely direction",
    problems: [
      { id: "copying", prompt: "People copy the same information between email, spreadsheets and another system.", title: "Duplicate data entry", impact: "Slow work, inconsistent records and errors nobody notices immediately.", inspect: "Where the record starts, every place it is retyped, and who resolves conflicts.", fix: "Connect the source to the system of record and surface exceptions for a person.", service: "automation" },
      { id: "leads", prompt: "Leads or requests wait in a shared inbox before anyone qualifies them.", title: "Slow lead intake", impact: "Late replies and good enquiries mixed with work that was never a fit.", inspect: "Forms, inbox rules, qualification criteria, CRM fields and response ownership.", fix: "Capture, enrich and route each enquiry against rules your team approves.", service: "automation" },
      { id: "publishing", prompt: "A simple website change still needs a developer or several handoffs.", title: "Publishing bottleneck", impact: "Campaigns wait, information gets stale and small improvements never ship.", inspect: "Page structure, content ownership, approval flow and mobile performance.", fix: "Build a structured editing workflow around reusable pages and components.", service: "web-development" },
      { id: "reporting", prompt: "Reports are rebuilt manually from exports every week or month.", title: "Manual reporting", impact: "Senior time assembles yesterday's numbers instead of acting on them.", inspect: "Source systems, definitions, reconciliations and who trusts which number.", fix: "Create a repeatable data route with visible checks and an owned output.", service: "custom-software" },
      { id: "ai", prompt: "Your team has AI licences, but no shared tasks, rules or review step.", title: "Uncontrolled or unused AI", impact: "Tools either sit idle or touch business data in inconsistent ways.", inspect: "Real tasks, allowed data, acceptable errors, model location and human review.", fix: "Pilot one bounded use case and train the people responsible for it.", service: "ai-enablement" },
      { id: "ownership", prompt: "A supplier controls code, credentials or data your operation depends on.", title: "Supplier dependency", impact: "Changing vendor becomes risky and nobody inside can inspect what is running.", inspect: "Repositories, cloud accounts, credentials, documentation and export paths.", fix: "Move delivery into client-owned accounts and document an exit route.", service: "custom-software" },
    ],
  },
  data: { marker: "Security & ownership", title: "Fast to build. Reviewed before release.", lead: "Security, data location, access and handover are designed into the system instead of added after launch.", promise: "We document what runs where, who can access it, which controls were checked and what still needs maintenance. This is an engineering practice, not a certification claim." },
  studio: {
    marker: "05 / Studio",
    title: "Audit and engineering stay connected from the first question to the final commit.",
    lead: "Ivan leads the business audit and growth questions. Alexander leads architecture, development and technical delivery.",
    principle: "Two roles, one accountable route.",
    body: ["Ivan helps identify what should change and why it matters to the business.", "Alexander designs and builds the technical solution, then both review each checkpoint with the client."],
    photoPending: "Portrait will be added here",
    people: [
      { id: "alexander", name: "Alexander", role: "Lead engineer / co-founder", body: "Architecture, software, integrations, AI implementation and technical quality." },
      { id: "ivan", name: "Ivan", role: "Audit and growth / co-founder", body: "Business diagnosis, client questions, marketing context and outcome definition." },
    ],
  },
  work: { marker: "06 / Work", title: "The project archive will show the work, not invented proof.", lead: "There are no public case studies or client photos to publish yet. The layout is ready for real material as projects are cleared for release.", noteTitle: "No placeholder logos. No fictional metrics.", noteBody: "Until there is evidence, the site earns trust through the mechanism: scope, system maps, working interfaces and the handover itself.", slots: [
    { label: "Project 01", title: "Interface + context", body: "Hero image, the operational problem and the shipped interface." },
    { label: "Project 02", title: "System map + result", body: "The tools touched, the route built and what changed for the operator." },
    { label: "Project 03", title: "Team + handover", body: "The people involved, documentation and the system inside client accounts." },
  ] },
  contact: { marker: "07 / Contact", title: "Start with one problem, not a full commitment.", lead: "The first diagnostic is free. Any paid work is agreed one phase at a time, after you know the scope and expected result." },
};

const fr: PagesContent = {
  nav: { services: "Services", process: "Méthode", questions: "Questions", data: "Sécurité & propriété", studio: "Studio", work: "Projets", contact: "Commencer par un audit", menu: "Menu", skip: "Aller au contenu" },
  common: { start: "Commencer par un audit", explore: "Voir le fonctionnement", viewService: "Voir ce service", whatWeTouch: "Ce que nous examinons et touchons", whatWeBuild: "Ce que nous construisons", deliverables: "Ce qui reste à votre équipe", situations: "Le problème ressemble souvent à ceci", outcome: "Résultat utile", client: "Votre équipe", studio: "A&I", systems: "Systèmes + données", handover: "Livrable" },
  homeProblems: {
    marker: "01 / Friction", title: "La partie coûteuse se cache souvent entre vos outils.", lead: "Avant de proposer un logiciel, nous cherchons les relais où le travail est recopié, retardé, perdu ou reconstruit chaque semaine.",
    cards: [
      { title: "La même information est ressaisie", body: "E-mails, formulaires, tableaux et CRM gardent chacun une version différente.", chips: ["E-mails", "Formulaires", "Tableaux", "CRM"] },
      { title: "Un petit changement exige un développeur", body: "Votre équipe attend pour publier une page, corriger un flux ou ajouter un champ.", chips: ["Votre équipe", "Développeur", "Publier"] },
      { title: "L'IA est inutilisée ou sans contrôle", body: "Les licences existent, mais pas de tâche sûre, de validation ni de méthode commune.", chips: ["Licences", "Tâche sûre", "Validation"] },
    ], action: "Faire le diagnostic gratuit",
  },
  services: {
    marker: "02 / Construire", title: "Une seule équipe pour les éléments qui doivent fonctionner ensemble.", lead: "Web, logiciel, intégrations et IA appliquée sont les surfaces d'un même système métier. Nous les concevons et les remettons ensemble.",
    items: [
      { slug: "web-development", marker: "WEB", label: "Développement web", title: "Sites et applications web", headline: "Une vitrine rapide, reliée au travail qui se passe derrière.", summary: "Sites, portails et applications rapides sur téléphone et modifiables par les personnes qui les exploitent.", situations: ["La publication dépend d'un développeur", "L'expérience mobile perd des demandes", "Le site et les systèmes internes ne communiquent pas"], touches: ["Contenu et structure des pages", "Formulaires, CRM et mesure", "Accès, dépendances et limites d'hébergement"], builds: ["Sites marketing et pages d'atterrissage", "Portails clients et outils internes", "Systèmes de contenu et intégrations"], deliverables: ["Code source relu dans votre dépôt", "Hébergement et comptes à votre nom", "Processus de mise en ligne et d'édition utilisable par l'équipe"], outcome: "Votre équipe publie et exploite le site sans nous attendre." },
      { slug: "custom-software", marker: "SOFT", label: "Logiciel sur mesure", title: "Logiciels et fonctionnalités manquantes", headline: "Construire la pièce manquante au lieu de la contourner.", summary: "Lorsqu'un outil standard s'arrête trop tôt, nous créons l'application ou la fonctionnalité ciblée qui ferme l'écart.", situations: ["Un flux critique vit dans un seul tableur", "Un outil acheté n'exprime pas vos règles", "Plusieurs endroits contiennent le même dossier"], touches: ["Flux actuel et exceptions", "API, données et autorisations", "Maintenance après lancement"], builds: ["Outils internes et tableaux opérationnels", "Fonctionnalités dans un produit", "API, migrations et utilitaires de données"], deliverables: ["Code source testé", "Documentation technique et opérateur", "Guide de reprise"], outcome: "La capacité manquante devient maintenable dans votre environnement." },
      { slug: "automation", marker: "FLOW", label: "Automatisation", title: "Automatisations et intégrations", headline: "Supprimer la ressaisie tout en gardant la décision humaine.", summary: "Nous cartographions l'information, relions les systèmes par leurs vraies API et rendons l'échec visible.", situations: ["Les demandes attendent dans une boîte partagée", "Factures ou documents sont ressaisis", "Les rapports sont reconstruits depuis des exports"], touches: ["Boîtes mail, formulaires et GED", "CRM, ERP et comptabilité", "Règles, exceptions et validations"], builds: ["Collecte et qualification de prospects", "Traitement de documents et factures", "Rapports fiables et intégrations"], deliverables: ["Schéma lisible du système", "Alertes et tests de continuité", "Accès et code dans vos comptes"], outcome: "L'information arrive au bon endroit sans être ressaisie." },
      { slug: "ai-enablement", marker: "AI", label: "Mise en pratique de l'IA", title: "IA appliquée et formation", headline: "Donner à l'IA une tâche responsable, puis apprendre à l'équipe à la superviser.", summary: "Nous identifions une tâche utile, définissons les données et actions permises, ajoutons une validation et formons l'équipe.", situations: ["Les outils IA payés restent inutilisés", "Chacun utilise les modèles sans règles", "Une démo d'agent existe mais personne ne lui fait confiance"], touches: ["Tâche précise et échec acceptable", "Limites de données et choix du modèle", "Validation, journalisation et arrêt"], builds: ["Agents et assistants limités", "Recherche documentaire", "Formation et guide IA interne"], deliverables: ["Système inspectable et arrêtable", "Règles d'usage claires", "Personnes formées sur leur vrai travail"], outcome: "Seul le travail relu et utile continue dans le processus." },
    ],
  },
  process: {
    marker: "03 / Méthode", title: "Chaque système touché, chaque décision attendue et chaque livrable restent visibles.", lead: "Le projet reste lisible de la première carte jusqu'à la remise, pour un site, une intégration ou un flux IA.",
    preview: {
      marker: "Le déroulement du projet",
      title: "D'un point de friction caché à un système que votre équipe maîtrise.",
      lead: "Nous exposons le circuit, testons le risque, connectons les vrais outils et transmettons chaque accès.",
      inputLabel: "Point de départ",
      input: "Un travail dispersé entre personnes et outils",
      outputLabel: "Transmission",
      output: "Un circuit actif dans vos comptes",
      phaseAction: "Ce qui change",
      phaseResult: "Vous recevez",
    },
    phases: ["01-02 / Rendre le circuit visible", "03 / Tester le risque", "04-05 / Construire + connecter", "06-07 / Mettre en service + transmettre"],
    stages: [
      { id: "understand", label: "Comprendre", note: "Nommer le résultat utile", client: "Montre le travail actuel", studio: "Observe les pertes de temps ou de confiance", systems: "Inventaire des outils, comptes et données", deliverable: "Problème + condition de réussite" },
      { id: "map", label: "Cartographier", note: "Rendre le circuit visible", client: "Confirme responsables et validations", studio: "Dessine le flux et les cas d'échec", systems: "Entrées, sorties, droits et limite UE", deliverable: "Carte système + périmètre" },
      { id: "prototype", label: "Prototyper", note: "Tester le risque d'abord", client: "Utilise une tranche ciblée", studio: "Construit une preuve sous vraies contraintes", systems: "Bac à sable ou données sûres", deliverable: "Preuve cliquable ou active" },
      { id: "build", label: "Construire", note: "Livrer par tranches utiles", client: "Relit le vrai travail", studio: "Implémente interface, logique et tests", systems: "Dépôt, environnements et traces", deliverable: "Incréments prêts à produire" },
      { id: "connect", label: "Connecter", note: "Câbler l'environnement réel", client: "Fournit accès et responsables", studio: "Intègre les API et expose l'échec", systems: "CRM, ERP, mail, documents ou modèles", deliverable: "Circuit complet connecté" },
      { id: "launch", label: "Mettre en service", note: "Démarrer avec l'équipe", client: "Exécute des cas réels et valide", studio: "Surveille, corrige et documente", systems: "Données réelles et retour arrière", deliverable: "Système actif en production" },
      { id: "own", label: "Transmettre", note: "Retirer la dépendance", client: "Reçoit les accès et le savoir", studio: "Transfère code, comptes et formation", systems: "Tout reste dans les comptes du client", deliverable: "Code + accès + guide" },
    ], closing: "Nous pouvons continuer à améliorer le système, mais il ne dépend jamais d'un compte privé que nous seuls contrôlons.",
  },
  questions: {
    marker: "Diagnostic gratuit",
    title: "Où votre entreprise perd-elle du temps entre ses systèmes ?",
    lead: "Huit questions gratuites sur la façon dont le travail circule vraiment. À la fin, vous obtenez les heures totalisées et les relais que nous examinerions en premier.",
    back: "Retour",
    progress: "Question",
    scale: [
      { label: "Tous les jours", perMonth: 20 },
      { label: "Plusieurs fois par semaine", perMonth: 8 },
      { label: "Quelques fois par mois", perMonth: 3 },
      { label: "Ce n'est pas notre cas", perMonth: 0 },
    ],
    people: {
      prompt: "Quand cela arrive, combien de personnes sont mobilisées ?",
      note: "Comptez tous ceux qui doivent interrompre leur travail.",
      options: [
        { label: "Une personne s'en charge", factor: 1 },
        { label: "Deux ou trois", factor: 2.5 },
        { label: "Quatre ou plus", factor: 5 },
      ],
    },
    duration: {
      prompt: "Et combien de temps faut-il pour rétablir la situation ?",
      note: "Du moment où le problème est vu jusqu'au travail redevenu correct.",
      options: [
        { label: "Environ quinze minutes", hours: 0.25 },
        { label: "Environ une demi-heure", hours: 0.5 },
        { label: "Environ une heure", hours: 1 },
        { label: "Une demi-journée ou plus", hours: 4 },
      ],
    },
    result: {
      marker: "Résultat",
      unit: "heures par mois",
      lead: "C'est le total de vos propres réponses. Rien ici n'est une moyenne de marché ni un chiffre emprunté à une autre entreprise.",
      formula: "Comment le chiffre est construit",
      factorEvents: "interruptions par mois",
      factorPeople: "personnes mobilisées",
      factorPeopleOne: "personne mobilisée",
      factorHours: "heures à chaque fois",
      factorHoursOne: "heure à chaque fois",
      honesty: "C'est votre estimation, pas notre mesure. Nous affichons le calcul pour que vous puissiez le contester. Un chiffre exploitable n'existe qu'après avoir observé le flux de travail.",
      routes: "Les relais qui sont rompus",
      none: "Rien de tout cela ne ressemble à votre entreprise.",
      noneLead: "C'est une vraie réponse, et nous la préférons à un formulaire rempli pour rien. Si autre chose coûte du temps à votre équipe, décrivez-le et nous regarderons cela.",
      action: "Parler de ces problèmes",
      noneAction: "Dites-nous plutôt ce que c'est",
      reset: "Recommencer",
    },
    impact: "Ce que cela coûte", inspect: "Ce que nous examinons", fix: "Direction probable",
    problems: [
      { id: "copying", prompt: "La même information est copiée entre e-mail, tableur et un autre système.", title: "Ressaisie de données", impact: "Travail lent, dossiers incohérents et erreurs tardives.", inspect: "Origine du dossier, chaque ressaisie et résolution des conflits.", fix: "Relier la source au système de référence et montrer les exceptions.", service: "automation" },
      { id: "leads", prompt: "Les prospects attendent dans une boîte partagée avant d'être qualifiés.", title: "Collecte de prospects lente", impact: "Réponses tardives et bonnes demandes mélangées aux mauvaises.", inspect: "Formulaires, règles de boîte, critères, champs CRM et responsable.", fix: "Capturer et orienter chaque demande selon des règles validées.", service: "automation" },
      { id: "publishing", prompt: "Un simple changement du site exige encore un développeur.", title: "Blocage de publication", impact: "Campagnes retardées, informations périmées et améliorations abandonnées.", inspect: "Structure, propriété du contenu, validation et mobile.", fix: "Créer un flux d'édition structuré avec composants réutilisables.", service: "web-development" },
      { id: "reporting", prompt: "Les rapports sont reconstruits manuellement depuis des exports.", title: "Reporting manuel", impact: "Du temps qualifié assemble les chiffres d'hier au lieu d'agir.", inspect: "Sources, définitions, rapprochements et confiance dans chaque chiffre.", fix: "Créer un circuit de données répétable avec contrôles visibles.", service: "custom-software" },
      { id: "ai", prompt: "L'équipe a des licences IA, mais pas de tâches, règles ou validation communes.", title: "IA inutilisée ou sans contrôle", impact: "Les outils restent fermés ou touchent les données de façon incohérente.", inspect: "Tâches, données permises, erreurs, modèle et validation.", fix: "Piloter un cas limité et former les responsables.", service: "ai-enablement" },
      { id: "ownership", prompt: "Un fournisseur contrôle du code, des accès ou des données critiques.", title: "Dépendance fournisseur", impact: "Changer devient risqué et personne en interne ne peut inspecter le système.", inspect: "Dépôts, comptes cloud, accès, documentation et exports.", fix: "Livrer dans les comptes du client et documenter la sortie.", service: "custom-software" },
    ],
  },
  data: { marker: "Sécurité & propriété", title: "Rapide à construire. Relu avant la mise en ligne.", lead: "Sécurité, localisation des données, accès et remise sont intégrés à la conception au lieu d'être ajoutés après le lancement.", promise: "Nous documentons ce qui tourne où, qui peut y accéder, quels contrôles ont été vérifiés et ce qui doit rester maintenu. C'est une pratique d'ingénierie, pas une certification revendiquée." },
  studio: {
    marker: "05 / Studio",
    title: "L'audit et l'ingénierie restent liés de la première question au dernier commit.",
    lead: "Ivan mène l'audit métier et les questions de croissance. Alexander dirige l'architecture, le développement et la livraison technique.",
    principle: "Deux rôles, un seul circuit responsable.",
    body: ["Ivan identifie ce qui doit changer et pourquoi cela compte pour l'entreprise.", "Alexander conçoit et construit la solution technique, puis tous deux présentent chaque point de contrôle au client."],
    photoPending: "Le portrait sera ajouté ici",
    people: [
      { id: "alexander", name: "Alexander", role: "Ingénieur principal / cofondateur", body: "Architecture, logiciel, intégrations, mise en œuvre de l'IA et qualité technique." },
      { id: "ivan", name: "Ivan", role: "Audit et croissance / cofondateur", body: "Diagnostic métier, questions client, contexte marketing et définition du résultat." },
    ],
  },
  work: { marker: "06 / Projets", title: "Les projets publiés montreront le travail, pas des preuves inventées.", lead: "Il n'y a pas encore de cas client ni de photos publiques. La mise en page attend du vrai matériel dès qu'un projet pourra être publié.", noteTitle: "Pas de faux logos. Pas de chiffres fictifs.", noteBody: "En attendant, le site gagne la confiance par le mécanisme : périmètre, carte système, interface active et remise.", slots: [
    { label: "Projet 01", title: "Interface + contexte", body: "Image principale, problème opérationnel et interface livrée." },
    { label: "Projet 02", title: "Carte système + résultat", body: "Outils touchés, circuit construit et changement pour l'opérateur." },
    { label: "Projet 03", title: "Équipe + remise", body: "Personnes impliquées, documentation et système dans les comptes du client." },
  ] },
  contact: { marker: "07 / Contact", title: "Commencez par un problème, pas par un engagement complet.", lead: "Le premier diagnostic est gratuit. Chaque travail payant est décidé étape par étape, avec un périmètre et un résultat attendus." },
};

export const pageContent = { en, fr } as const satisfies Record<"en" | "fr", PagesContent>;

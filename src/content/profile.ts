import type { Period } from "@/lib/dates";
import type { Localized } from "./localized";

// Source: .claude/knowledge/{profile,skills,projects}.md.

// How I work: one plain sentence or two each, no headings.
export const principles: Localized[] = [
  {
    en: "I write tests first for the rules people depend on: grades, credits, approval chains, balances. Libretto has about 1,500 tests and the HR platform had about 540 when I left it.",
    es: "Escribo primero los tests de las reglas de las que depende la gente: notas, créditos, cadenas de aprobación, saldos. Libretto tiene unos 1.500 tests y la plataforma de RR. HH. tenía unos 540 cuando la dejé.",
    it: "Scrivo prima i test delle regole su cui contano le persone: voti, crediti, catene di approvazione, saldi. Libretto ha circa 1.500 test e la piattaforma HR ne aveva circa 540 quando l’ho lasciata.",
    pt: "Escrevo primeiro os testes das regras de que as pessoas dependem: notas, créditos, cadeias de aprovação, saldos. O Libretto tem cerca de 1.500 testes, e a plataforma de RH tinha cerca de 540 quando a deixei.",
  },
  {
    en: "TypeScript runs in its strictest settings, with one contracts package shared by the API and the interface. A breaking change fails the build.",
    es: "TypeScript va en su configuración más estricta, con un paquete de contratos compartido entre la API y la interfaz. Un cambio incompatible rompe el build.",
    it: "TypeScript è nella configurazione più rigorosa, con un pacchetto di contratti condiviso tra API e interfaccia. Una modifica incompatibile fa fallire la build.",
    pt: "O TypeScript fica na configuração mais estrita, com um pacote de contratos compartilhado pela API e pela interface. Uma mudança incompatível quebra o build.",
  },
  {
    en: "Decisions, known traps and procedures are written down in the repository, next to the code. Libretto has 168 of those documents.",
    es: "Las decisiones, las trampas conocidas y los procedimientos quedan escritos en el repositorio, junto al código. Libretto tiene 168 de esos documentos.",
    it: "Decisioni, insidie note e procedure sono scritte nel repository, accanto al codice. Libretto ha 168 di questi documenti.",
    pt: "Decisões, armadilhas conhecidas e procedimentos ficam escritos no repositório, junto do código. O Libretto tem 168 desses documentos.",
  },
  {
    en: "I work with Claude Code every day, with my own skills and MCP servers, and I review what it writes before it ships.",
    es: "Trabajo con Claude Code todos los días, con skills y servidores MCP propios, y reviso lo que escribe antes de que salga a producción.",
    it: "Lavoro con Claude Code ogni giorno, con skill e server MCP miei, e rivedo quello che scrive prima che vada in produzione.",
    pt: "Trabalho com o Claude Code todos os dias, com skills e servidores MCP próprios, e reviso o que ele escreve antes de ir para produção.",
  },
];

export const stack: { area: Localized; items: string[] }[] = [
  { area: { en: "Languages", es: "Lenguajes", it: "Linguaggi", pt: "Linguagens" }, items: ["TypeScript", "JavaScript", "SQL", "Python", "PHP", "Ruby", "Bash"] },
  {
    area: { en: "Interface", es: "Interfaz", it: "Interfaccia", pt: "Interface" },
    items: ["Next.js (App Router, RSC)", "React 19", "Tailwind CSS", "shadcn/ui", "next-intl"],
  },
  {
    area: { en: "Back end", es: "Back end", it: "Back end", pt: "Back-end" },
    items: ["NestJS", "Node.js", "Express", "Ruby on Rails", "Prisma", "TypeORM", "Drizzle"],
  },
  { area: { en: "Data", es: "Datos", it: "Dati", pt: "Dados" }, items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"] },
  {
    area: { en: "Identity", es: "Identidad", it: "Identità", pt: "Identidade" },
    items: ["JWT + refresh rotation", "CSRF", "Microsoft Entra ID", "NextAuth", "Scoped RBAC", "Audit logs"],
  },
  {
    area: { en: "Infrastructure", es: "Infraestructura", it: "Infrastruttura", pt: "Infraestrutura" },
    items: ["Docker", "AWS (EC2, S3)", "GitHub Actions", "Vercel", "Google Cloud Build", "Linux"],
  },
  { area: { en: "Testing", es: "Testing", it: "Testing", pt: "Testes" }, items: ["Jest", "Vitest", "Playwright"] },
  {
    area: { en: "Integrations", es: "Integraciones", it: "Integrazioni", pt: "Integrações" },
    items: ["Microsoft Graph", "Stripe", "Excel & PDF generation", "Electron"],
  },
];

// Levels are written as they appear in the sentence (lowercase, except acronyms).
export const languages: { name: Localized; level: Localized }[] = [
  { name: { en: "Spanish", es: "español", it: "spagnolo", pt: "espanhol" }, level: { en: "native", es: "nativo", it: "madrelingua", pt: "nativo" } },
  { name: { en: "English", es: "inglés", it: "inglese", pt: "inglês" }, level: { en: "C2, EF SET 75/100", es: "C2, EF SET 75/100", it: "C2, EF SET 75/100", pt: "C2, EF SET 75/100" } },
  { name: { en: "Italian", es: "italiano", it: "italiano", pt: "italiano" }, level: { en: "professional working", es: "nivel profesional", it: "conoscenza professionale", pt: "proficiência profissional" } },
  { name: { en: "Portuguese", es: "portugués", it: "portoghese", pt: "português" }, level: { en: "limited working", es: "intermedio", it: "conoscenza professionale limitata", pt: "intermediário" } },
];

// Smaller work without a case study, one line each. Disclosure levels per
// projects.md: the real-estate SaaS is never named.
export const otherWork: { title: Localized; body: Localized; period: Period }[] = [
  {
    title: { en: "Dental laboratory management", es: "Gestión de un laboratorio dental", it: "Gestione di un laboratorio odontotecnico", pt: "Gestão de laboratório de prótese dentária" },
    body: {
      en: "Billing, payments and a credit ledger for Laboratorio Dental Valdense, on Next.js and MongoDB",
      es: "Facturación, pagos y cuenta corriente para Laboratorio Dental Valdense, en Next.js y MongoDB",
      it: "Fatturazione, pagamenti e registro dei crediti per Laboratorio Dental Valdense, in Next.js e MongoDB",
      pt: "Faturamento, pagamentos e controle de créditos para o Laboratorio Dental Valdense, em Next.js e MongoDB",
    },
    period: { from: "2023-10" },
  },
  {
    title: { en: "Radio staff absences", es: "Ausencias del personal de una radio", it: "Assenze del personale di una radio", pt: "Ausências da equipe de uma rádio" },
    body: {
      en: "Absences and on-air substitutions, with permissions an admin can edit, on Next.js and PostgreSQL",
      es: "Ausencias y reemplazos al aire, con permisos que edita un administrador, en Next.js y PostgreSQL",
      it: "Assenze e sostituzioni in onda, con permessi modificabili da un amministratore, in Next.js e PostgreSQL",
      pt: "Ausências e substituições no ar, com permissões que um administrador edita, em Next.js e PostgreSQL",
    },
    period: { from: "2025-07", to: "2026-08" },
  },
  {
    title: { en: "Planner wall display", es: "Tablero de Planner en pantalla", it: "Planner su schermo a parete", pt: "Painel de parede do Planner" },
    body: {
      en: "The team’s Microsoft Planner tasks on an office monitor, read-only, through Microsoft Graph",
      es: "Las tareas del equipo en Microsoft Planner en un monitor de la oficina, de solo lectura, con Microsoft Graph",
      it: "Le attività del team in Microsoft Planner su un monitor dell’ufficio, in sola lettura, tramite Microsoft Graph",
      pt: "As tarefas da equipe no Microsoft Planner em um monitor do escritório, só leitura, via Microsoft Graph",
    },
    period: { from: "2026-03", to: "2026-03" },
  },
  {
    title: { en: "Database backups to S3", es: "Backups de bases de datos a S3", it: "Backup dei database su S3", pt: "Backups de bancos de dados para o S3" },
    body: {
      en: "Dump, compress, verify, upload encrypted and expire after 60 days, for databases in Docker",
      es: "Volcar, comprimir, verificar, subir cifrado y vencer a los 60 días, para bases en Docker",
      it: "Dump, compressione, verifica, caricamento cifrato e scadenza dopo 60 giorni, per database in Docker",
      pt: "Dump, compressão, verificação, envio criptografado e expiração em 60 dias, para bancos em Docker",
    },
    period: { from: "2026-07", to: "2026-07" },
  },
  {
    title: { en: "Real-estate visit scheduling", es: "Agenda de visitas inmobiliarias", it: "Pianificazione di visite immobiliari", pt: "Agendamento de visitas a imóveis" },
    body: {
      en: "A SaaS for agencies: embeddable booking widget, WordPress plugin and Stripe subscriptions",
      es: "Un SaaS para inmobiliarias: widget de reservas embebible, plugin de WordPress y suscripciones con Stripe",
      it: "Un SaaS per agenzie: widget di prenotazione incorporabile, plugin WordPress e abbonamenti Stripe",
      pt: "Um SaaS para imobiliárias: widget de reservas incorporável, plugin WordPress e assinaturas com Stripe",
    },
    period: { from: "2025-09", to: "2025-12" },
  },
];

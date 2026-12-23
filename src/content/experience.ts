import type { Period } from "@/lib/dates";
import type { Localized } from "./localized";

// Source: .claude/knowledge/profile.md (timeline confirmed by Nicolás, 2026-10-14).

export type Role = {
  org: string;
  title: Localized;
  period: Period;
  place: Localized;
  points: Localized<string[]>;
};

export const roles: Role[] = [
  {
    org: "Universidad Adventista del Plata",
    title: { en: "Software developer, part-time", es: "Desarrollador de software, medio tiempo", it: "Sviluppatore software, part-time", pt: "Desenvolvedor de software, meio período" },
    period: { from: "2026-09" },
    place: { en: "Entre Ríos, Argentina", es: "Entre Ríos, Argentina", it: "Entre Ríos, Argentina", pt: "Entre Ríos, Argentina" },
    points: {
      en: [
        "Technical owner of the research-protocol platform: audited the inherited codebase and traced most of 20 reported bugs to their cause.",
        "Responsible for rewriting the accounts-payable system, from Progress 4GL (~53k lines) to a web application on PostgreSQL.",
      ],
      es: [
        "Responsable técnico de la plataforma de protocolos de investigación: audité el código heredado y rastreé hasta su causa la mayoría de los 20 bugs reportados.",
        "A cargo de reescribir el sistema de cuentas a pagar, de Progress 4GL (~53 mil líneas) a una aplicación web sobre PostgreSQL.",
      ],
      it: [
        "Responsabile tecnico della piattaforma per i protocolli di ricerca: ho fatto un audit della codebase ereditata e individuato la causa della maggior parte dei 20 bug segnalati.",
        "Responsabile della riscrittura del sistema di contabilità fornitori, da Progress 4GL (~53 mila righe) a un’applicazione web su PostgreSQL.",
      ],
      pt: [
        "Responsável técnico pela plataforma de protocolos de pesquisa: auditei a base de código herdada e rastreei até a causa a maioria dos 20 bugs relatados.",
        "Responsável por reescrever o sistema de contas a pagar, de Progress 4GL (~53 mil linhas) para uma aplicação web sobre PostgreSQL.",
      ],
    },
  },
  {
    org: "Villa Aurora",
    title: { en: "Freelance full-stack engineer", es: "Ingeniero full-stack freelance", it: "Full-stack engineer freelance", pt: "Engenheiro full-stack freelancer" },
    period: { from: "2026-08" },
    place: { en: "Remote, for Florence, Italy", es: "Remoto, para Florencia, Italia", it: "In remoto, per Firenze, Italia", pt: "Remoto, para Florença, Itália" },
    points: {
      en: [
        "Lead developer of Libretto, the faculty’s academic records system, and of the migration of its twenty-year-old database.",
      ],
      es: [
        "Desarrollador principal de Libretto, el sistema de registros académicos de la facultad, y de la migración de su base de datos de veinte años.",
      ],
      it: [
        "Lead developer di Libretto, il sistema di gestione delle carriere accademiche della facoltà, e della migrazione del suo database ventennale.",
      ],
      pt: [
        "Desenvolvedor principal do Libretto, o sistema de registros acadêmicos da faculdade, e da migração do seu banco de dados de vinte anos.",
      ],
    },
  },
  {
    org: "HopeMedia Italia",
    title: { en: "IT infrastructure & lead developer", es: "Infraestructura IT y desarrollador principal", it: "Infrastruttura IT e lead developer", pt: "Infraestrutura de TI e desenvolvedor principal" },
    period: { from: "2025-01", to: "2026-08" },
    place: { en: "Rome, Italy", es: "Roma, Italia", it: "Roma, Italia", pt: "Roma, Itália" },
    points: {
      en: [
        "Led a team of three developers, myself included, plus two rotating, building the HR and admin platform of the Italian Adventist Church Union.",
        "Built the radio station’s absence and on-air substitution system, and the video player for its Raspberry Pi screens.",
        "Ran production: Docker deploys on AWS EC2, CI/CD with GitHub Actions, encrypted database backups to S3 with 60-day retention.",
        "Started Libretto, which I continued as a freelancer.",
      ],
      es: [
        "Lideré un equipo de tres desarrolladores, incluido yo, más dos rotativos, en la plataforma de RR. HH. y administración de la Unión Italiana de Iglesias Adventistas.",
        "Construí el sistema de ausencias y reemplazos al aire de la radio, y el reproductor de video para sus pantallas con Raspberry Pi.",
        "Operé producción: deploys con Docker en AWS EC2, CI/CD con GitHub Actions, backups cifrados de bases de datos en S3 con retención de 60 días.",
        "Arranqué Libretto, que continué como freelance.",
      ],
      it: [
        "Ho guidato un team di tre sviluppatori, me compreso, più due a rotazione, nella realizzazione della piattaforma HR e amministrativa dell’Unione Italiana delle Chiese Cristiane Avventiste del 7° Giorno.",
        "Ho realizzato il sistema per le assenze e le sostituzioni in onda della radio, e il player video per i suoi schermi con Raspberry Pi.",
        "Ho gestito la produzione: deploy Docker su AWS EC2, CI/CD con GitHub Actions, backup cifrati dei database su S3 con conservazione di 60 giorni.",
        "Ho avviato Libretto, che ho poi proseguito come freelance.",
      ],
      pt: [
        "Liderei uma equipe de três desenvolvedores, contando comigo, mais dois em rodízio, na construção da plataforma de RH e administração da União Italiana das Igrejas Adventistas.",
        "Construí o sistema de ausências e substituições no ar da rádio, e o player de vídeo para as suas telas com Raspberry Pi.",
        "Operei a produção: deploys com Docker no EC2 da AWS, CI/CD com GitHub Actions, backups criptografados de bancos de dados no S3 com retenção de 60 dias.",
        "Comecei o Libretto, que continuei como freelancer.",
      ],
    },
  },
  {
    org: "Freelance",
    title: { en: "Full-stack developer", es: "Desarrollador full-stack", it: "Sviluppatore full-stack", pt: "Desenvolvedor full-stack" },
    period: { from: "2023-10" },
    place: { en: "Remote", es: "Remoto", it: "In remoto", pt: "Remoto" },
    points: {
      en: [
        "Management system for a dental laboratory: co-developed the 2023 version and led its 2026 migration to Next.js.",
        "A real-estate visit-scheduling SaaS, co-built with a partner in 2025: embeddable booking widget, WordPress plugin, Stripe subscriptions.",
      ],
      es: [
        "Sistema de gestión para un laboratorio dental: codesarrollé la versión de 2023 y lideré su migración a Next.js en 2026.",
        "Un SaaS de agenda de visitas inmobiliarias, hecho con un socio en 2025: widget de reservas embebible, plugin de WordPress, suscripciones con Stripe.",
      ],
      it: [
        "Gestionale per un laboratorio odontotecnico: ho collaborato allo sviluppo della versione del 2023 e guidato la sua migrazione a Next.js nel 2026.",
        "Un SaaS per la pianificazione di visite immobiliari, realizzato con un socio nel 2025: widget di prenotazione incorporabile, plugin WordPress, abbonamenti Stripe.",
      ],
      pt: [
        "Sistema de gestão para um laboratório de prótese dentária: codesenvolvi a versão de 2023 e liderei sua migração para Next.js em 2026.",
        "Um SaaS de agendamento de visitas a imóveis, feito com um sócio em 2025: widget de reservas incorporável, plugin de WordPress, assinaturas com Stripe.",
      ],
    },
  },
  {
    org: "Universidad Adventista del Plata",
    title: { en: "Junior developer", es: "Programador auxiliar", it: "Sviluppatore junior", pt: "Desenvolvedor júnior" },
    period: { from: "2023-03", to: "2024-12" },
    place: { en: "Entre Ríos, Argentina", es: "Entre Ríos, Argentina", it: "Entre Ríos, Argentina", pt: "Entre Ríos, Argentina" },
    points: {
      en: [
        "Upgraded three production systems to the latest Ruby on Rails.",
        "Built an internal tool to keep the university’s database organized, and started two new systems: an expense-reimbursement assistant and an early-warning system for students at risk of dropping out.",
      ],
      es: [
        "Actualicé tres sistemas en producción a la última versión de Ruby on Rails.",
        "Construí una herramienta interna para mantener ordenada la base de datos de la universidad, y arranqué dos sistemas nuevos: un asistente de reintegros y un sistema de alerta temprana de deserción estudiantil.",
      ],
      it: [
        "Ho aggiornato tre sistemi in produzione all’ultima versione di Ruby on Rails.",
        "Ho realizzato uno strumento interno per mantenere in ordine il database dell’università e avviato due nuovi sistemi: un assistente per i rimborsi spese e un sistema di allerta precoce per gli studenti a rischio di abbandono.",
      ],
      pt: [
        "Atualizei três sistemas em produção para a versão mais recente do Ruby on Rails.",
        "Construí uma ferramenta interna para manter organizado o banco de dados da universidade e comecei dois sistemas novos: um assistente de reembolso de despesas e um sistema de alerta precoce para alunos em risco de evasão.",
      ],
    },
  },
];

export const education: { title: Localized; period: Period }[] = [
  { title: { en: "Systems Engineering (Ingeniero en Sistemas)", es: "Ingeniero en Sistemas", it: "Ingegneria dei sistemi (Ingeniero en Sistemas)", pt: "Engenharia de Sistemas (Ingeniero en Sistemas)" }, period: { from: "2023-03", to: "2024-11" } },
  { title: { en: "Systems Analysis (Analista en Sistemas)", es: "Analista en Sistemas", it: "Analisi dei sistemi (Analista en Sistemas)", pt: "Análise de Sistemas (Analista en Sistemas)" }, period: { from: "2020-03", to: "2022-11" } },
];

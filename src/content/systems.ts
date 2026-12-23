import type { Localized } from "./localized";
import type { ProjectSlug } from "./projects";

/*
 * The parts of each system, top to bottom, for the plate next to its case
 * study. `on` lists the sections of the page that talk about that part (the
 * data-spy keys in case-study.tsx); the plate highlights it while they're read.
 * "built" lights nothing: that section is about the whole system.
 * Same confidentiality rules as projects.ts.
 */
export type SystemPart = { name: Localized; note: Localized; on: string[] };

// Product names are the same in every language.
const same = (name: string): Localized => ({ en: name, es: name, it: name, pt: name });

export const systems: Record<ProjectSlug, SystemPart[]> = {
  libretto: [
    {
      name: { en: "Browser", es: "Navegador", it: "Browser", pt: "Navegador" },
      note: {
        en: "Keeps the access token in memory only",
        es: "Guarda el token de acceso solo en memoria",
        it: "Tiene il token di accesso solo in memoria",
        pt: "Guarda o token de acesso só em memória",
      },
      on: ["hard:1"],
    },
    {
      name: same("Next.js 16"),
      note: {
        en: "The interface, and route handlers in front of the API",
        es: "La interfaz, y los route handlers delante de la API",
        it: "L’interfaccia, e i route handler davanti all’API",
        pt: "A interface, e os route handlers na frente da API",
      },
      on: [],
    },
    {
      name: same("NestJS 11"),
      note: {
        en: "Resolves the permission and its scope on every request",
        es: "Resuelve el permiso y su alcance en cada request",
        it: "Risolve il permesso e il suo ambito a ogni richiesta",
        pt: "Resolve a permissão e o seu escopo a cada requisição",
      },
      on: ["hard:0"],
    },
    {
      name: same("MySQL 8"),
      note: {
        en: "Each change and its audit entry, in one transaction",
        es: "Cada cambio y su registro de auditoría, en una transacción",
        it: "Ogni modifica e la sua voce di audit, in una transazione",
        pt: "Cada alteração e o seu registro de auditoria, em uma transação",
      },
      on: ["result"],
    },
    {
      name: { en: "The old database", es: "La base de datos vieja", it: "Il vecchio database", pt: "O banco de dados antigo" },
      note: {
        en: "Synced into Libretto until October 2026",
        es: "Sincronizada con Libretto hasta octubre de 2026",
        it: "Sincronizzato con Libretto fino a ottobre 2026",
        pt: "Sincronizado com o Libretto até outubro de 2026",
      },
      on: ["problem", "hard:2"],
    },
  ],
  "legacy-migration": [
    {
      name: { en: "The old database", es: "La base de datos vieja", it: "Il vecchio database", pt: "O banco de dados antigo" },
      note: {
        en: "46 tables, several encodings",
        es: "46 tablas, varias codificaciones",
        it: "46 tabelle, più codifiche",
        pt: "46 tabelas, várias codificações",
      },
      on: ["problem"],
    },
    {
      name: { en: "Read", es: "Leer", it: "Lettura", pt: "Leitura" },
      note: {
        en: "Every text column as hexadecimal",
        es: "Cada columna de texto, en hexadecimal",
        it: "Ogni colonna di testo, in esadecimale",
        pt: "Cada coluna de texto, em hexadecimal",
      },
      on: ["hard:0"],
    },
    {
      name: { en: "Decode", es: "Decodificar", it: "Decodifica", pt: "Decodificação" },
      note: {
        en: "With the codec of each column",
        es: "Con el códec de cada columna",
        it: "Con il codec di ogni colonna",
        pt: "Com o codec de cada coluna",
      },
      on: ["hard:1"],
    },
    {
      name: { en: "Match", es: "Identificar", it: "Identificazione", pt: "Identificação" },
      note: {
        en: "Three sources of people become one",
        es: "Tres fuentes de personas pasan a ser una",
        it: "Tre fonti di persone diventano una",
        pt: "Três fontes de pessoas viram uma",
      },
      on: ["hard:3"],
    },
    {
      name: { en: "Check", es: "Controlar", it: "Controllo", pt: "Verificação" },
      note: {
        en: "One U+FFFD in the plan and nothing is written",
        es: "Un solo U+FFFD en el plan y no se escribe nada",
        it: "Un solo U+FFFD nel piano e non si scrive nulla",
        pt: "Um único U+FFFD no plano e nada é gravado",
      },
      on: ["hard:2"],
    },
    {
      name: same("Libretto"),
      note: {
        en: "Insert-only, one transaction per logical unit",
        es: "Solo inserta, una transacción por unidad lógica",
        it: "Solo inserimenti, una transazione per unità logica",
        pt: "Só insere, uma transação por unidade lógica",
      },
      on: ["constraints", "result"],
    },
  ],
  "himnova-live": [
    {
      name: { en: "Control window", es: "Ventana de control", it: "Finestra di controllo", pt: "Janela de controle" },
      note: {
        en: "Where the operator picks, previews and sends",
        es: "Donde se elige, se revisa y se manda al aire",
        it: "Dove si sceglie, si controlla e si manda in onda",
        pt: "Onde se escolhe, se confere e se manda ao vivo",
      },
      on: ["problem"],
    },
    {
      name: { en: "IPC contract", es: "Contrato IPC", it: "Contratto IPC", pt: "Contrato IPC" },
      note: {
        en: "Every message between processes, declared once",
        es: "Cada mensaje entre procesos, declarado una vez",
        it: "Ogni messaggio tra processi, dichiarato una volta",
        pt: "Cada mensagem entre processos, declarada uma vez",
      },
      on: ["hard:0"],
    },
    {
      name: { en: "Main process", es: "Proceso principal", it: "Processo principale", pt: "Processo principal" },
      note: {
        en: "Owns the state and the SQLite database",
        es: "Dueño del estado y de la base SQLite",
        it: "Gestisce lo stato e il database SQLite",
        pt: "Dono do estado e do banco SQLite",
      },
      on: ["constraints"],
    },
    {
      name: { en: "Slides worker", es: "Worker de diapositivas", it: "Worker delle diapositive", pt: "Worker de slides" },
      note: {
        en: "Reads .pptx, .ppt, .pps and .odp by itself",
        es: "Lee .pptx, .ppt, .pps y .odp por su cuenta",
        it: "Legge .pptx, .ppt, .pps e .odp da solo",
        pt: "Lê .pptx, .ppt, .pps e .odp sozinho",
      },
      on: ["hard:1"],
    },
    {
      name: { en: "Projection window", es: "Ventana de proyección", it: "Finestra di proiezione", pt: "Janela de projeção" },
      note: {
        en: "Draws the last output it received",
        es: "Dibuja la última salida que recibió",
        it: "Disegna l’ultimo output ricevuto",
        pt: "Desenha a última saída que recebeu",
      },
      on: ["constraints"],
    },
    {
      name: { en: "Public releases", es: "Versiones públicas", it: "Versioni pubbliche", pt: "Versões públicas" },
      note: {
        en: "GPL-3.0, for Windows, macOS and Linux",
        es: "GPL-3.0, para Windows, macOS y Linux",
        it: "GPL-3.0, per Windows, macOS e Linux",
        pt: "GPL-3.0, para Windows, macOS e Linux",
      },
      on: ["hard:2", "hard:3", "result"],
    },
  ],
  "hr-platform": [
    {
      name: { en: "Microsoft sign-in", es: "Inicio de sesión Microsoft", it: "Accesso Microsoft", pt: "Login Microsoft" },
      note: {
        en: "The accounts people already had",
        es: "Las cuentas que ya tenían",
        it: "Gli account che le persone avevano già",
        pt: "As contas que as pessoas já tinham",
      },
      on: ["constraints", "hard:3"],
    },
    {
      name: { en: "Request", es: "Solicitud", it: "Richiesta", pt: "Solicitação" },
      note: {
        en: "An absence, an expense or a trip",
        es: "Una ausencia, un gasto o un viaje",
        it: "Un’assenza, una spesa o un viaggio",
        pt: "Uma ausência, uma despesa ou uma viagem",
      },
      on: ["problem"],
    },
    {
      name: { en: "Approval chain", es: "Cadena de aprobación", it: "Catena di approvazione", pt: "Cadeia de aprovação" },
      note: {
        en: "One step per level of the hierarchy, then a final one",
        es: "Un paso por nivel de la jerarquía y uno final",
        it: "Un passaggio per livello della gerarchia e uno finale",
        pt: "Um passo por nível da hierarquia e um final",
      },
      on: ["problem", "hard:0"],
    },
    {
      name: { en: "Monthly report", es: "Reporte mensual", it: "Rapporto mensile", pt: "Relatório mensal" },
      note: {
        en: "Approved absences fill in their own days",
        es: "Las ausencias aprobadas completan sus días",
        it: "Le assenze approvate compilano i propri giorni",
        pt: "As ausências aprovadas preenchem os seus dias",
      },
      on: ["hard:1", "hard:2"],
    },
    {
      name: { en: "Exports", es: "Exportaciones", it: "Esportazioni", pt: "Exportações" },
      note: {
        en: "For treasury and the secretariat",
        es: "Para tesorería y secretaría",
        it: "Per la tesoreria e la segreteria",
        pt: "Para a tesouraria e a secretaria",
      },
      on: ["problem", "result"],
    },
  ],
  "university-systems": [
    {
      name: { en: "4GL sources", es: "Fuentes 4GL", it: "Sorgenti 4GL", pt: "Fontes 4GL" },
      note: {
        en: "77 programs, a schema and their RCS history",
        es: "77 programas, un esquema y su historial RCS",
        it: "77 programmi, uno schema e la cronologia RCS",
        pt: "77 programas, um schema e o histórico RCS",
      },
      on: ["problem"],
    },
    {
      name: { en: "Map", es: "Mapa", it: "Mappa", pt: "Mapa" },
      note: {
        en: "Which program reads or writes each table",
        es: "Qué programa lee o escribe cada tabla",
        it: "Quale programma legge o scrive ogni tabella",
        pt: "Qual programa lê ou grava cada tabela",
      },
      on: ["constraints", "hard:0"],
    },
    {
      name: { en: "Staging", es: "Staging", it: "Staging", pt: "Staging" },
      note: {
        en: "The old tables, loaded one-to-one",
        es: "Las tablas viejas, cargadas 1:1",
        it: "Le vecchie tabelle, caricate 1:1",
        pt: "As tabelas antigas, carregadas 1:1",
      },
      on: [],
    },
    {
      name: same("PostgreSQL 18"),
      note: {
        en: "Rules enforced by the database, totals reconciled",
        es: "Reglas que impone la base, totales conciliados",
        it: "Regole imposte dal database, totali riconciliati",
        pt: "Regras impostas pelo banco, totais conciliados",
      },
      on: ["constraints", "hard:1", "result"],
    },
    {
      name: { en: "Research platform", es: "Plataforma de investigación", it: "Piattaforma per la ricerca", pt: "Plataforma de pesquisa" },
      note: {
        en: "The other system: built by others, now mine to maintain",
        es: "El otro sistema: lo hicieron otros, hoy lo mantengo yo",
        it: "L’altro sistema: fatto da altri, oggi lo mantengo io",
        pt: "O outro sistema: feito por outros, hoje mantido por mim",
      },
      on: ["problem", "hard:2", "result"],
    },
  ],
};

import { type Lang, routeFor } from "../i18n";
import type { ServicePage } from "./types";

export const ai: Record<Lang, ServicePage> = {
  de: {
    route: "ai",
    service: "ai",
    seo: {
      title: "KI-Agenten & KI-Integration für Unternehmen",
      description:
        "KI-Assistenten, KI-Agenten mit Freigabe und Workflow-Automatisierung für Ihre bestehenden Systeme. Mit Festpreis-Angebot und Datenschutz von Anfang an.",
    },
    hero: {
      label: "KI & Automation",
      title: ["KI-Agenten", "für Ihre Systeme."],
      lede: "Ich verbinde Ihr Postfach, Ihr CRM und Ihre Website. Der Agent recherchiert, bereitet Antworten vor und legt sie Ihrem Team zur Freigabe vor.",
      primary: "Projekt besprechen",
      secondary: { label: "Demo ansehen", href: "#demo" },
      facts: [
        { label: "Einstieg", value: "Kleiner Pilot mit festem Umfang" },
        { label: "Freigabe", value: "Ein Mensch prüft, bevor etwas rausgeht" },
        { label: "Kosten", value: "Festpreis für den Bau, Modellkosten nach Nutzung" },
        { label: "Kontakt", value: "Direkt mit mir, vom Erstgespräch bis zum Start" },
      ],
    },
    problem: {
      title: "„Wo bleibt meine Bestellung?“",
      intro:
        "Eine kurze Mail, drei offene Systeme. So würde ich einen KI-Agenten für Ihren Support bauen.",
      points: [
        {
          title: "Die Anfrage verstehen",
          body: "Der Agent erkennt eine Lieferanfrage und liest die Bestellnummer aus der Mail. Fehlt sie, entwirft er eine Rückfrage.",
        },
        {
          title: "Den Auftrag prüfen",
          body: "Eine feste Regel prüft, ob die Absenderadresse zur Bestellung passt. Bei einer Abweichung übernimmt Ihr Team.",
        },
        {
          title: "Den Versandstatus abrufen",
          body: "Über eine Schnittstelle liest der Agent die letzte Meldung des Paketdienstes. Ohne bestätigten Liefertermin bleibt das Datum offen.",
        },
        {
          title: "Die Antwort vorlegen",
          body: "Im Postfach stehen Entwurf und Quelle nebeneinander. Ihr Team prüft und sendet. Der Agent selbst hat kein Senderecht.",
        },
      ],
    },
    solution: {
      title: "Was ein Agent darf, legen wir fest.",
      intro:
        "Ich trenne Lesen, Schreiben und Veröffentlichen. Ein Redaktionsagent darf zum Beispiel in WordPress einen Entwurf anlegen. Das Recht zur Veröffentlichung bleibt bei der Redaktion.",
    },
    deliverables: {
      title: "KI-Integration und Automatisierung",
      items: [
        {
          title: "KI in bestehenden Websites",
          body: "Zusammenfassungen, Formulierungshilfen oder Klassifizierung als Funktion Ihrer vorhandenen Website. Der API-Schlüssel bleibt auf dem Server.",
        },
        {
          title: "Assistenten auf Basis Ihrer Inhalte",
          body: "Ein Assistent ruft Antworten aus Ihren Seiten, Dokumenten und FAQ ab (Retrieval) und nennt die Quelle. Was dort nicht steht, gibt er an Ihr Team weiter.",
        },
        {
          title: "KI-Agenten mit Freigabeschritten",
          body: "Agenten erledigen mehrere Schritte selbst, etwa Daten nachschlagen und einen Entwurf anlegen. Vor jeder Aktion mit Außenwirkung warten sie auf eine Freigabe.",
        },
        {
          title: "Workflow-Automatisierung",
          body: "Feste Abläufe zwischen Formular, Postfach, Tabelle und Kalender. Mit Regeln, wo Regeln reichen.",
        },
        {
          title: "Anfragen als strukturierte Daten",
          body: "Eingehende Anfragen werden ausgelesen, in Felder zerlegt und an CRM, Postfach oder Ticketsystem übergeben. Unklare Fälle landen bei einem Menschen.",
        },
        {
          title: "KI in WordPress",
          body: "Entwürfe für die Redaktion, Antworten auf Produktfragen, eine interne Suche über Ihre Inhalte. Zur Plattform selbst lesen Sie mehr auf unserer WordPress-Seite.",
        },
        {
          title: "Protokoll und Kostengrenzen",
          body: "Nachvollziehbare Protokolle der KI-Aufrufe ohne unnötige personenbezogene Daten. Nutzungsgrenzen halten die Modellkosten im geplanten Rahmen.",
        },
      ],
    },
    useCases: {
      title: "Typische Einsatzfälle",
      intro:
        "Abläufe, die sich als Pilot eignen. Welcher bei Ihnen passt, klären wir im Erstgespräch.",
      items: [
        {
          title: "Anfrage-Eingang",
          body: "Der Agent übernimmt Anliegen, Budget und Frist ins CRM und legt eine Antwort im Postfach bereit.",
        },
        {
          title: "Support-Assistent",
          body: "Beantwortet häufige Fragen aus Handbuch und FAQ, nennt die Quelle und übergibt alles Unklare an Ihr Team.",
        },
        {
          title: "Redaktions-Entwürfe",
          body: "Aus einem kurzen Briefing entsteht ein gegliederter Entwurf in WordPress, den die Redaktion prüft und freigibt.",
        },
        {
          title: "Produktfragen im Shop",
          body: "Kundschaft fragt nach Maßen, Material oder Kompatibilität. Die Antwort stützt sich auf Ihre Produktdaten.",
        },
        {
          title: "Interne Suche",
          body: "Ihr Team findet Richtlinien, Vorlagen und frühere Antworten mit einer Frage in normaler Sprache.",
        },
        {
          title: "Dokumente vorsortieren",
          body: "Eingehende PDFs und Mails werden nach Art erkannt, benannt und dem richtigen Vorgang zugeordnet.",
        },
      ],
    },
    process: {
      title: "In vier Schritten zum laufenden System",
      steps: [
        {
          title: "Verstehen",
          body: "Wir sehen uns den Ablauf an, wie er heute läuft: wer was tut, welche Daten fließen, wo Fehler entstehen.",
        },
        {
          title: "Entwerfen",
          body: "Wir legen fest, was automatisch läuft, wo KI hilft, wo ein Mensch freigibt und welche Daten das System sehen darf.",
        },
        {
          title: "Bauen",
          body: "Ich teste mit anonymisierten Fällen aus Ihrem Alltag. Was passiert bei einer falschen Bestellnummer, einer leeren Antwort der Schnittstelle oder zwei widersprüchlichen Quellen?",
        },
        {
          title: "Auswerten",
          body: "Vor dem Start vergleichen wir Bearbeitungszeit, Korrekturen und Kosten pro Vorgang mit Ihrem bisherigen Ablauf.",
        },
      ],
    },
    pricing: {
      title: "Festpreis für den Bau, Modellkosten nach Nutzung",
      body: "Für KI- und Automatisierungsprojekte gibt es keine Pauschalpreise, dafür unterscheiden sich Abläufe und Systeme zu stark. Den Bau bieten wir zum Festpreis an. Dazu kommen laufende Kosten beim Modellanbieter, die nach Nutzung (Tokens) abgerechnet werden. Diese schätzen wir im Angebot anhand Ihres erwarteten Volumens.",
      points: [
        "Kostenloses Erstgespräch, 15 Minuten",
        "Ziel und Umfang schriftlich festhalten",
        "Festpreis-Angebot mit Schätzung der laufenden Modellkosten",
        "Arbeitsbeginn erst nach Ihrer schriftlichen Freigabe",
      ],
    },
    proof: {
      title: "Wie ich Systeme verbinde",
      intro:
        "Bei lk media verbinde ich Bestellungen, Formulare und Projektverwaltung. Dafür reichen feste Regeln. Pfotenweb und FiveRP zeigen meine Arbeit an Plattformen und mit WordPress.",
      items: [
        {
          client: "Eigene Kundenpipeline",
          body: "Für unsere Website-Pakete läuft eine Automatisierung in Produktion: Bestellung über Stripe, Onboarding-Formular mit Bild-Upload, jeder Auftrag als Vorgang in GitHub, eine Statusseite mit Rückfragen und Bestätigungsmails. Scheitert die Ablage, geht der Auftrag per Mail an uns. Die Pipeline arbeitet mit festen Regeln, ohne KI.",
          href: routeFor("doctors", "de"),
          hrefLang: "de",
        },
        {
          client: "Pfotenweb",
          body: "Plattform für Tierschutzvereine: Vereinswebsite, Tierprofile, ein Postfach für Vermittlungsanfragen und Schutzverträge an einem Ort.",
          href: "/cases/pfotenweb",
          hrefLang: "de",
        },
        {
          client: "FiveRP",
          body: "WordPress-Portal mit FiveM-Serverliste, Anleitungen und Ressourcen für Spieler und Serverbetreiber.",
          href: "/cases/five-rp",
          hrefLang: "de",
        },
      ],
    },
    faq: {
      title: "Häufige Fragen zu KI und Automatisierung",
      items: [
        {
          q: "Braucht jede Automatisierung KI?",
          a: "Nein. Viele Abläufe lassen sich mit festen Regeln zuverlässiger und günstiger automatisieren. KI setzen wir ein, wenn Text verstanden oder formuliert werden muss, etwa bei frei geschriebenen Anfragen.",
        },
        {
          q: "Wie gehen Sie mit Datenschutz um?",
          a: "API-Schlüssel liegen nur auf dem Server. An das Modell gehen nur die Daten, die für die Aufgabe nötig sind. Mit dem Modellanbieter schließen Sie einen Vertrag zur Auftragsverarbeitung; wo der Anbieter Verarbeitung in der EU anbietet, nutzen wir sie. Ob ein Anbieter für Ihren Fall zulässig ist, klären Sie mit Ihrem Datenschutzbeauftragten. Rechtsberatung leisten wir nicht.",
        },
        {
          q: "Kann die KI Fehler machen?",
          a: "Ja. Sprachmodelle können falsche Aussagen überzeugend formulieren. Deshalb prüft standardmäßig ein Mensch, bevor etwas an Kundschaft geht, und Assistenten stützen sich auf Ihre freigegebenen Inhalte und nennen die Quelle.",
        },
        {
          q: "Welches KI-Modell setzen Sie ein?",
          a: "Das hängt von Aufgabe, Datenschutzanforderungen und Kosten ab. Wir binden das Modell so an, dass es sich später austauschen lässt.",
        },
        {
          q: "Was kostet der laufende Betrieb?",
          a: "Modellanbieter rechnen nach Nutzung ab, meist nach verarbeitetem Textumfang (Tokens). Die Höhe hängt davon ab, wie oft das System läuft und wie viel Text es verarbeitet. Wir schätzen die Kosten im Angebot und setzen Nutzungsgrenzen.",
        },
        {
          q: "Funktioniert das mit unserer bestehenden Software?",
          a: "Wenn Ihr CRM, Ticketsystem oder Shop eine Schnittstelle (API) oder einen Import bietet, meistens ja. Das klären wir im ersten Schritt, bevor ein Angebot entsteht.",
        },
        {
          q: "Wie fangen wir am besten an?",
          a: "Mit einem Ablauf, der häufig vorkommt und dessen Ergebnis sich gut prüfen lässt. Daraus wird ein Pilot mit festem Umfang. Bewährt er sich, bauen wir weiter.",
        },
      ],
    },
    cta: {
      title: "Welcher Ablauf kostet Sie die meiste Zeit?",
      body: "Beschreiben Sie kurz, was heute von Hand passiert. Sie bekommen eine ehrliche Einschätzung, ob sich KI, einfache Automatisierung oder keins von beidem lohnt.",
      formTitle: "Ablauf beschreiben",
      next: [
        "Ich antworte Ihnen persönlich per E-Mail",
        "Kostenloses 15-Minuten-Gespräch zu Ihrem Ablauf",
        "Festpreis-Angebot mit Schätzung der Modellkosten",
        "Start nach Ihrer schriftlichen Freigabe",
      ],
    },
  },
  en: {
    route: "ai",
    service: "ai",
    seo: {
      title: "AI agents, integration and workflow automation",
      description:
        "AI assistants, AI agents with human approval and workflow automation for the systems you already use. Fixed-price quotes, data protection built in.",
    },
    hero: {
      label: "AI & Automation",
      title: ["AI agents", "for your systems."],
      lede: "I connect your inbox, CRM and website. An agent looks up the facts and drafts a reply for your team to review before it goes out.",
      primary: "Discuss a project",
      secondary: { label: "Try the demo", href: "#demo" },
      facts: [
        { label: "Start", value: "A small pilot with a fixed scope" },
        { label: "Review", value: "A person approves before anything goes out" },
        { label: "Cost", value: "Fixed price to build, model usage billed as used" },
        { label: "Contact", value: "Work directly with me from first call to launch" },
      ],
    },
    problem: {
      title: "“Where’s my order?”",
      intro:
        "One short email sends a support rep into three different systems. Here’s how I’d build an agent to help.",
      points: [
        {
          title: "Read the request",
          body: "The agent recognises a delivery question and extracts the order number. If it’s missing, it drafts a follow-up.",
        },
        {
          title: "Check the order",
          body: "A fixed rule checks that the sender’s address matches the order. If it doesn’t, your team takes over.",
        },
        {
          title: "Look up the shipment",
          body: "The agent retrieves the latest carrier update via an API. If there’s no confirmed delivery date, it leaves the date out.",
        },
        {
          title: "Prepare a reply",
          body: "Your team sees the draft and its source together in the inbox. Only a team member has permission to send it.",
        },
      ],
    },
    solution: {
      title: "You decide what the agent can do.",
      intro:
        "I set separate permissions for reading, writing and publishing. An editorial agent can save a draft in WordPress while only your editors can publish it.",
    },
    deliverables: {
      title: "What we build",
      items: [
        {
          title: "AI inside your existing website",
          body: "Summaries, writing help or classification as a feature of the site you already have. API keys stay on the server.",
        },
        {
          title: "Assistants grounded in your content",
          body: "An assistant retrieves answers from your pages, documents and FAQ and cites the source. Anything not covered there goes to your team.",
        },
        {
          title: "AI agents with approval steps",
          body: "Agents handle several steps on their own, such as looking up data and preparing a draft. Before any action that leaves the building, they wait for approval.",
        },
        {
          title: "Workflow automation",
          body: "Fixed flows between forms, inbox, spreadsheets and calendar. Plain rules wherever rules will do.",
        },
        {
          title: "Inquiries as structured data",
          body: "Incoming requests are read, split into fields and passed to your CRM, inbox or ticket system. Unclear cases go to a person.",
        },
        {
          title: "AI in WordPress",
          body: "Drafts for editors, answers to product questions, internal search across your content. For the platform itself, see our WordPress page.",
        },
        {
          title: "Logging and cost limits",
          body: "Traceable logs of AI calls without unnecessary personal data. Usage limits keep model costs within the agreed budget.",
        },
      ],
    },
    useCases: {
      title: "Typical use cases",
      intro:
        "Processes that work well as a pilot. We figure out which one fits you on the first call.",
      items: [
        {
          title: "Inquiry intake",
          body: "The agent extracts the request, budget and deadline for your CRM and drafts a reply in your inbox.",
        },
        {
          title: "Support assistant",
          body: "Answers common questions from your manual and FAQ, cites the source and hands anything unclear to your team.",
        },
        {
          title: "Editorial drafts",
          body: "A short brief becomes a structured draft in WordPress, which an editor reviews and publishes.",
        },
        {
          title: "Product questions in your shop",
          body: "Customers ask about size, material or compatibility. The answer is based on your product data.",
        },
        {
          title: "Internal search",
          body: "Your team finds policies, templates and past answers by asking a question in plain language.",
        },
        {
          title: "Document triage",
          body: "Incoming PDFs and emails are recognised by type, named and attached to the right case.",
        },
      ],
    },
    process: {
      title: "Four steps to a working system",
      steps: [
        {
          title: "Discover",
          body: "We map the process as it runs today: who does what, which data moves where, and where errors happen.",
        },
        {
          title: "Design",
          body: "We decide what runs automatically, where AI helps, where a person approves and which data the system may see.",
        },
        {
          title: "Build",
          body: "I test anonymised cases from your day-to-day work. What happens when an order number is wrong, an API returns nothing or two sources disagree?",
        },
        {
          title: "Evaluate",
          body: "Before launch we compare handling time, corrections and cost per request with your current process.",
        },
      ],
    },
    pricing: {
      title: "Fixed price to build, usage-based model costs",
      body: "There are no package prices for AI and automation work; processes and systems differ too much. We quote the build at a fixed price. On top of that, the model provider bills usage (tokens). We estimate those running costs in the quote based on the volume you expect.",
      points: [
        "Free 15-minute intro call",
        "Goals and scope agreed in writing",
        "Fixed-price quote including an estimate of running model costs",
        "Work starts only after your written approval",
      ],
    },
    proof: {
      title: "Systems I’ve connected",
      intro:
        "The order workflow at lk media runs on fixed rules. Pfotenweb and FiveRP show the platforms I build on. These projects illustrate integration work without AI.",
      items: [
        {
          client: "Our own customer pipeline",
          body: "Our website packages run on an automation in production: Stripe checkout, an onboarding form with image upload, every order logged as an issue in GitHub, a status page with follow-up questions, and confirmation emails. If filing fails, the order reaches us by email. The pipeline runs on fixed rules, without AI.",
          href: routeFor("doctors", "de"),
          hrefLang: "de",
        },
        {
          client: "Pfotenweb",
          body: "A platform for animal-welfare groups: club website, animal profiles, an inbox for adoption inquiries and contracts in one place.",
          href: "/cases/pfotenweb",
          hrefLang: "de",
        },
        {
          client: "FiveRP",
          body: "A WordPress portal with a FiveM server list, guides and resources for players and server owners.",
          href: "/cases/five-rp",
          hrefLang: "de",
        },
      ],
    },
    faq: {
      title: "Questions about AI and automation",
      items: [
        {
          q: "Does every automation need AI?",
          a: "No. Many processes are automated more reliably and more cheaply with fixed rules. We use AI when text has to be understood or written, for example free-form inquiries.",
        },
        {
          q: "How do you handle data protection?",
          a: "API keys live on the server only. The model receives only the data the task needs. You sign a data processing agreement with the model provider, and where the provider offers processing in the EU, we use it. Whether a provider is acceptable for your case is for you and your data protection officer to decide; we do not give legal advice.",
        },
        {
          q: "Can the AI get things wrong?",
          a: "Yes. Language models can state wrong things convincingly. That is why a person reviews by default before anything reaches a customer, and assistants rely on your approved content and cite their source.",
        },
        {
          q: "Which AI model do you use?",
          a: "That depends on the task, your data protection requirements and cost. We connect the model so it can be swapped later.",
        },
        {
          q: "What does it cost to run?",
          a: "Model providers bill by usage, usually by the amount of text processed (tokens). The total depends on how often the system runs and how much text it handles. We estimate it in the quote and set usage limits.",
        },
        {
          q: "Will it work with our existing software?",
          a: "If your CRM, ticket system or shop offers an API or an import, usually yes. We check this in the first step, before you get a quote.",
        },
        {
          q: "Where should we start?",
          a: "With a process that happens often and whose result is easy to check. That becomes a pilot with a fixed scope. If it works, we build on it.",
        },
      ],
    },
    cta: {
      title: "Which process costs you the most time?",
      body: "Tell us briefly what happens by hand today. You get an honest view on whether AI, simple automation or neither is worth it.",
      formTitle: "Describe the process",
      next: [
        "I’ll reply personally by email",
        "A free 15-minute call about your process",
        "A fixed-price quote with estimated model costs",
        "Work starts after your written approval",
      ],
    },
  },
};

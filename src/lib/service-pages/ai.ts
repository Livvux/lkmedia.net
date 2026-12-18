import { type Lang, routeFor } from "../i18n";
import type { ServicePage } from "./types";

export const ai: Record<Lang, ServicePage> = {
  de: {
    route: "ai",
    service: "ai",
    seo: {
      title: "KI-Automatisierung für Onlineshops | Support mit Freigabe",
      description:
        "Lucas Kleipödszus baut KI-Automatisierung für den Shop-Support. Testen Sie den Ablauf vom Bestellstatus bis zum geprüften Antwortentwurf in einer Simulation.",
    },
    hero: {
      label: "KI-Automatisierung",
      title: ["KI-Automatisierung", "für Onlineshops."],
      lede: "Ich bin Lucas Kleipödszus und betreibe selbst einen Onlineshop. Ich baue Support-Abläufe, die den Bestellstatus prüfen und Antworten vorbereiten. Ihr Team sieht die Quelle und gibt den Text frei.",
      primary: "Pilotprojekt anfragen",
      secondary: { label: "Demo ausprobieren", href: "#demo" },
      facts: [
        { label: "Pilot", value: "Anfragen zum Bestellstatus" },
        { label: "Daten", value: "Fiktive Bestellungen" },
        { label: "Freigabe", value: "Durch Ihr Support-Team" },
        { label: "Angebot", value: "Festpreis für den vereinbarten Umfang" },
      ],
    },
    problem: {
      title: "„Wo bleibt mein Paket?“",
      intro:
        "Ein gedrucktes Versandetikett verrät noch nicht, ob das Paket das Lager verlassen hat. Genau dieser Unterschied zählt im Support.",
      points: [
        {
          title: "Wer fragt an?",
          body: "Bevor Ihr Team Auskunft gibt, muss feststehen, dass die Person zur Bestellung gehört. Bei Zweifeln übernimmt ein Mensch.",
        },
        {
          title: "Was ist belegt?",
          body: "Erst wenn der Paketdienst die Übernahme bestätigt, darf die Antwort sagen, dass das Paket unterwegs ist.",
        },
        {
          title: "Was darf raus?",
          body: "Ihr Team vergleicht Antwort und Quelle, korrigiert den Text bei Bedarf und entscheidet über den Versand.",
        },
      ],
    },
    solution: {
      title: "Erst der Beleg, dann der Entwurf",
      intro:
        "Im Pilotprojekt prüfen feste Regeln die Zuordnung und den Status anhand fiktiver Bestellungen. Wir entscheiden gemeinsam, ob ein Sprachmodell oder feste Textbausteine die Antwort formulieren. Bei widersprüchlichen Angaben stoppt der Ablauf vor dem Entwurf.",
    },
    deliverables: {
      title: "Was Sie für Ihren Shop bekommen",
      items: [
        {
          title: "Einen begrenzten Test",
          body: "Wir bilden eine Frage zum Bestellstatus mit fiktiven Bestellungen und einer vereinbarten Testquelle ab.",
        },
        {
          title: "Eine Ansicht zur Prüfung",
          body: "Zu jedem Entwurf sieht Ihr Team den Beleg. Für unklare Fälle legen wir fest, wer sie persönlich prüft.",
        },
        {
          title: "Ein Prüfprotokoll",
          body: "Sie sehen für jeden Testfall, welche Antwort erwartet wurde, was tatsächlich herauskam und wo Korrekturen nötig waren.",
        },
      ],
    },
    useCases: {
      title: "Woran Sie das Pilotprojekt messen",
      intro:
        "Vergleichen Sie dieselben Fälle mit und ohne Entwurf. Mit dem Rechner können Sie vorab eigene Annahmen durchspielen.",
      items: [
        { title: "Richtigkeit", body: "Deckt die Quelle jede Aussage in der Antwort?" },
        {
          title: "Diskretion",
          body: "Bleiben Bestelldetails bei einer unbekannten Person verborgen?",
        },
        {
          title: "Aufwand",
          body: "Wie lange dauert der gesamte Fall samt Quellenprüfung und Korrektur?",
        },
      ],
    },
    process: {
      title: "Vom Beispiel zur Entscheidung",
      steps: [
        {
          title: "Fall auswählen",
          body: "Sie beschreiben eine typische Anfrage ohne Kundendaten.",
        },
        {
          title: "Grenzen festlegen",
          body: "Wir vereinbaren die Testdaten, die erlaubten Aussagen und die Gründe für eine Übergabe.",
        },
        {
          title: "Varianten testen",
          body: "Ihr Team prüft normale Anfragen ebenso wie falsche Nummern und fehlende Nachweise.",
        },
        {
          title: "Ergebnis bewerten",
          body: "Anhand des Protokolls entscheiden Sie, ob sich eine Anbindung an Ihren Shop lohnt.",
        },
      ],
    },
    pricing: {
      title: "Ein Festpreisangebot für das Pilotprojekt",
      body: "Im schriftlichen Angebot steht, ob wir ein Sprachmodell testen und welche Kosten dafür zusätzlich zum Festpreis anfallen. Wir testen ohne Zugriff auf Ihren Live-Shop und ohne Nachrichtenversand.",
      points: [
        "Ein Anfragetyp mit fiktiven Testfällen",
        "Gemeinsam festgelegte Abnahmekriterien",
        "Dokumentierte Ergebnisse je Testfall",
        "Start nach Ihrer schriftlichen Freigabe",
      ],
    },
    proof: {
      title: "Einblick in meine Arbeit",
      intro:
        "Ich entwickle eigene Produkte und kenne den Shop-Alltag aus eigener Erfahrung. Diese Beispiele zeigen meine Arbeit an Bestellabläufen und Plattformen. Die Support-Demo oben ist eine eigenständige Simulation.",
      items: [
        {
          client: "Bestellablauf bei lk media",
          body: "Für unsere Website-Pakete verbinde ich Bestellung, Projektfragebogen und Statusseite mit festen Regeln.",
          href: routeFor("doctors", "de"),
          hrefLang: "de",
          linkLabel: "Website-Paket ansehen",
        },
        {
          client: "Pfotenweb",
          body: "Eine Plattform für Tierschutzvereine mit Tierprofilen und einem gemeinsamen Postfach für Vermittlungsanfragen.",
          href: "/cases/pfotenweb",
          hrefLang: "de",
        },
        {
          client: "FiveRP",
          body: "Ein WordPress-Portal mit Serverliste, Anleitungen und Ressourcen für die FiveM-Community.",
          href: "/cases/five-rp",
          hrefLang: "de",
        },
      ],
    },
    faq: {
      title: "Fragen zum Pilotprojekt",
      items: [
        {
          q: "Läuft in der Demo echte KI?",
          a: "Nein. Die Simulation wählt feste Texte anhand erfundener Bestellungen aus. Sie läuft im Browser, ohne Modellaufruf, Shopzugriff oder Nachrichtenversand.",
        },
        {
          q: "Reicht eine passende E-Mail-Adresse als Nachweis?",
          a: "In der Demo dient sie als vereinfachtes Beispiel. Für einen echten Shop brauchen wir eine verlässliche Zuordnung, etwa über ein angemeldetes Kundenkonto. Eine frei angegebene Adresse genügt dafür nicht.",
        },
        {
          q: "Welches Modell kommt infrage?",
          a: "Wir klären zuerst, welche Daten ein Anbieter verarbeiten darf und was die Nutzung kostet. Wenn feste Textbausteine ausreichen, können wir auf ein Modell verzichten.",
        },
        {
          q: "Kann ich den Ablauf an mein Ticketsystem anbinden?",
          a: "Dafür prüfen wir die verfügbaren Schnittstellen und Zugriffsrechte. Über eine Anbindung an das laufende System entscheiden Sie gesondert.",
        },
      ],
    },
    cta: {
      title: "Welche Frage landet immer wieder in Ihrem Postfach?",
      body: "Nennen Sie Ihr Shopsystem und beschreiben Sie einen typischen Fall in eigenen Worten. Bitte lassen Sie Namen Ihrer Kunden, Bestellnummern und echte Nachrichten weg.",
      formTitle: "Pilotprojekt anfragen",
      next: [
        "Ich melde mich persönlich per E-Mail.",
        "Wir klären, welcher Ablauf sich testen lässt.",
        "Sie erhalten ein Festpreisangebot für das vereinbarte Pilotprojekt.",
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

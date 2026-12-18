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
      title: "AI automation for online shops | Support with human review",
      description:
        "Lucas Kleipödszus builds AI automation for online shops. Try a simulation that checks order status, shows the source and leaves approval to your support team.",
    },
    hero: {
      label: "AI automation",
      title: ["AI automation", "for online shops."],
      lede: "I’m Lucas Kleipödszus. I run an online shop and build support workflows that check order status and draft replies. Your team sees the source and decides what to send.",
      primary: "Discuss a pilot",
      secondary: { label: "Try the demo", href: "#demo" },
      facts: [
        { label: "Pilot", value: "Order status enquiries" },
        { label: "Data", value: "Fictional orders" },
        { label: "Approval", value: "By your support team" },
        { label: "Quote", value: "A fixed price for the agreed scope" },
      ],
    },
    problem: {
      title: "“Where’s my parcel?”",
      intro:
        "Printing a shipping label doesn’t mean a parcel has left the warehouse. That distinction matters when you reply.",
      points: [
        {
          title: "Who’s asking?",
          body: "Before sharing order details, your team needs to know the customer is entitled to see them. If there’s any doubt, a person takes over.",
        },
        {
          title: "What’s confirmed?",
          body: "The draft can say the parcel is on its way only once the carrier confirms collection.",
        },
        {
          title: "What can we send?",
          body: "Your team checks the reply against the record, edits it if needed and decides whether to send it.",
        },
      ],
    },
    solution: {
      title: "Check the facts before drafting",
      intro:
        "In the pilot, fixed rules check the sender and order status against fictional records. We decide together whether to use a language model or templates for the wording. If the records disagree, the workflow stops before drafting.",
    },
    deliverables: {
      title: "What you get for your shop",
      items: [
        {
          title: "A focused test",
          body: "We test one type of order status enquiry with fictional orders and one agreed data source.",
        },
        {
          title: "A review screen",
          body: "Your team can see the record behind each draft. We agree who will handle cases that need a closer look.",
        },
        {
          title: "A test report",
          body: "For each case, you can compare the expected reply with the actual result and see which corrections were needed.",
        },
      ],
    },
    useCases: {
      title: "How to assess the pilot",
      intro:
        "Compare the same requests with and without a draft. Use the calculator to explore your own assumptions.",
      items: [
        { title: "Accuracy", body: "Does the record support every claim in the reply?" },
        { title: "Privacy", body: "Are order details withheld if the sender is unknown?" },
        {
          title: "Time",
          body: "How long does the whole case take, including checks and corrections?",
        },
      ],
    },
    process: {
      title: "From one example to a decision",
      steps: [
        { title: "Pick a case", body: "Describe a typical request without sharing customer data." },
        {
          title: "Set limits",
          body: "We agree on the test data, what replies may say and when a person must step in.",
        },
        {
          title: "Test variations",
          body: "Your team tries everyday cases as well as incorrect order numbers and missing records.",
        },
        {
          title: "Review the results",
          body: "Use the report to decide whether connecting your shop is worthwhile.",
        },
      ],
    },
    pricing: {
      title: "A fixed-price quote for the pilot",
      body: "Your written quote says whether we’ll test a language model and lists any model costs separately from the fixed pilot fee. You approve both before work begins. The pilot has no access to your live shop and sends no messages.",
      points: [
        "One type of enquiry with fictional test cases",
        "Agreed acceptance criteria",
        "Documented results for each case",
        "Work starts after your written approval",
      ],
    },
    proof: {
      title: "Examples of my work",
      intro:
        "I build my own products and run an online shop. These projects show my work on order processing and online platforms. The support demo above is a separate simulation.",
      items: [
        {
          client: "Order processing at lk media",
          body: "For our website packages, I use fixed rules to connect checkout, the project questionnaire and the status page.",
          href: routeFor("doctors", "de"),
          hrefLang: "de",
          linkLabel: "View the website package",
        },
        {
          client: "Pfotenweb",
          body: "A platform for animal welfare organisations with animal profiles and a shared inbox for adoption enquiries.",
          href: "/cases/pfotenweb",
          hrefLang: "de",
        },
        {
          client: "FiveRP",
          body: "A WordPress portal with a server directory, guides and resources for the FiveM community.",
          href: "/cases/five-rp",
          hrefLang: "de",
        },
      ],
    },
    faq: {
      title: "Questions about the pilot",
      items: [
        {
          q: "Does the demo use AI?",
          a: "No. The simulation selects prewritten replies based on fictional orders. It runs in your browser without calling a model, accessing a shop or sending messages.",
        },
        {
          q: "Does a matching email address prove identity?",
          a: "No. It’s a shortcut for this simulation. A live shop needs a reliable link between the customer and the order, such as a signed-in account that owns the order. An email address alone isn’t enough.",
        },
        {
          q: "Which model would we use?",
          a: "First we check what data a provider may process and how much it charges. If templates cover your needs, we can skip the model.",
        },
        {
          q: "Could this work with my ticketing system?",
          a: "We’d check the available interfaces and access permissions. Connecting to your live system is a separate decision.",
        },
      ],
    },
    cta: {
      title: "Which question keeps landing in your inbox?",
      body: "Tell me which shop platform you use and describe a typical case in your own words. Leave out customer names, order numbers and actual messages.",
      formTitle: "Discuss a pilot",
      next: [
        "I’ll reply personally by email.",
        "We’ll agree on a workflow to test.",
        "You’ll receive a fixed-price quote for the agreed pilot.",
      ],
    },
  },
};

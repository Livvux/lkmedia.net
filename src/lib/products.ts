import type { SERVICES } from "./lead-source";

interface Product {
  slug: string;
  name: string;
  service: keyof typeof SERVICES;
  setup: number;
  monthly: number;
  intro: string;
  scope: string[];
  question: string;
  demo: string;
  related: string;
  link: string;
}

export const products = [
  {
    slug: "website-monitoring",
    name: "Website-Monitoring",
    service: "maintenance",
    setup: 0,
    monthly: 29,
    intro:
      "Erfahren Sie, wenn Ihre Website ausfällt oder das Kontaktformular von der Startseite verschwindet.",
    scope: [
      "Ihre öffentliche HTTPS-Startseite alle fünf Minuten auf Erreichbarkeit und Antwortzeit prüfen.",
      "Auf Wunsch das Vorhandensein eines Formulars im HTML kontrollieren. Es wird keine Testnachricht verschickt.",
      "E-Mail-Hinweis bei bestätigter Störung. Reparaturen und Bereitschaftsdienst sind separat zu vereinbaren.",
    ],
    demo: "Einmalige Live-Probe",
    question: "Welche Seite sollen wir beobachten und welches Formular muss dort sichtbar sein?",
    related: "Website-Check",
    link: "/tools/website-check",
  },
  {
    slug: "bewertungsassistent",
    name: "Google-Bewertungsassistent",
    service: "seo",
    setup: 149,
    monthly: 0,
    intro:
      "Geben Sie Kunden nach dem Termin einen kurzen Weg zur ehrlichen Bewertung Ihres Betriebs.",
    scope: [
      "Ein Standort und Ihr bestehender Google-Bewertungslink.",
      "Eine Bewertungsseite für Ihre Website, ein QR-Code und eine Druckdatei mit Firmenname und Akzentfarbe.",
      "Textvorlagen für die persönliche Bitte um Feedback. Druck, Hosting und Nachrichtenversand sind nicht enthalten.",
    ],
    demo: "Bewertungskarte gestalten",
    question: "Für welchen Standort benötigen Sie die Karte und wo möchten Sie sie auslegen?",
    related: "Bewertungsziel berechnen",
    link: "/tools/google-bewertungsrechner",
  },
  {
    slug: "angebotsrechner",
    name: "Angebotsrechner fürs Handwerk",
    service: "development",
    setup: 499,
    monthly: 29,
    intro:
      "Zeigen Sie Interessenten schon vor dem ersten Anruf, in welcher Größenordnung ihr Vorhaben liegt.",
    scope: [
      "Ein Rechner mit Grundpreis, Menge und bis zu drei Leistungsvarianten nach Ihrer Preisliste.",
      "Einbindung auf einer bestehenden Website mit Übergabe an Ihre Projektanfrage.",
      "Betrieb und technische Pflege. Individuelle Kalkulationslogik und Anbindung an Warenwirtschaft nach Angebot.",
    ],
    demo: "Beispiel für einen Malerbetrieb",
    question: "Was berechnen Sie pro Stück, Stunde oder Quadratmeter und welche Zuschläge gelten?",
    related: "Handwerker-Website",
    link: "/handwerk",
  },
  {
    slug: "ki-anfrageassistent",
    name: "KI-Anfrageassistent",
    service: "ai",
    setup: 499,
    monthly: 49,
    intro:
      "Sortieren Sie eingehende Anfragen und bereiten Sie Antworten vor, die Ihr Team vor dem Versand prüft.",
    scope: [
      "Ein Postfach, bis zu drei Kategorien und eine Antwortvorlage pro Kategorie.",
      "Einrichtung mit Ihrem freigegebenen KI-Zugang nach Prüfung von Datenfluss und Schnittstellen. Ihr Team gibt jede Antwort frei.",
      "Technische Pflege des Ablaufs. Kosten für KI-Nutzung und Lizenzen beim Anbieter kommen hinzu.",
    ],
    demo: "Simulation mit Beispielanfragen",
    question:
      "Welches Postfach nutzen Sie und welche Anfragen kommen am häufigsten vor? Bitte keine Kundendaten eintragen.",
    related: "KI-Potenzial prüfen",
    link: "/tools/ki-potenzialanalyse",
  },
  {
    slug: "bewerbungsseite",
    name: "Digitale Bewerbungsseite",
    service: "development",
    setup: 399,
    monthly: 19,
    intro:
      "Machen Sie aus einer offenen Stelle eine mobile Seite mit direktem Kontakt zum Betrieb.",
    scope: [
      "Eine Stelle mit Aufgaben, Arbeitsort und Ihren Vorteilen.",
      "Kurzbewerbung mit Kontaktangaben und Weiterleitung an eine festgelegte Adresse.",
      "Hosting und technische Pflege. Stellenanzeigen auf Jobportalen und Bewerberverwaltung sind separat.",
    ],
    demo: "Stellenanzeige entwerfen",
    question:
      "Welche Stelle möchten Sie an welchem Ort besetzen und wer nimmt Bewerbungen entgegen?",
    related: "Website-Briefing erstellen",
    link: "/tools/website-briefing",
  },
  {
    slug: "wordpress-vorlagen",
    name: "WordPress-Vorlagen",
    service: "wordpress",
    setup: 99,
    monthly: 0,
    intro:
      "Setzen Sie Ihre nächste Leistungsseite im WordPress-Blockeditor aus wiederverwendbaren Abschnitten zusammen.",
    scope: [
      "Ein Branchenpaket für Praxis, Handwerk oder Beratung mit Einstieg, Leistung, Ablauf, Fragen und Kontakt.",
      "Fünf anpassbare Blockvorlagen für eine Website mit kurzer Einbauanleitung.",
      "Texte und Bilder ergänzen Sie selbst. Installation, Anpassung an Fremdthemes und laufende Pflege sind separat.",
    ],
    demo: "Einstieg als Block ausprobieren",
    question: "Welche Branche, welches Theme und welchen Editor nutzen Sie?",
    related: "WordPress-Check",
    link: "/tools/wordpress-check",
  },
  {
    slug: "seo-bericht",
    name: "Monatlicher SEO-Bericht",
    service: "seo",
    setup: 0,
    monthly: 39,
    intro:
      "Sehen Sie jeden Monat, welche Suchanfragen Besucher bringen und bei welchen Seiten sich eine Überarbeitung lohnt.",
    scope: [
      "Eine bestehende Google Search Console Property mit freigegebenem Lesezugriff.",
      "Automatischer Monatsvergleich für Klicks, Impressionen, Klickrate, Seiten und Suchbegriffe per E-Mail.",
      "Hinweise auf auffällige Veränderungen. Redaktion, Umsetzung und Rankingzusagen sind nicht enthalten.",
    ],
    demo: "Monatsvergleich ausprobieren",
    question: "Welche Domain und welche Leistungen sind für Ihre Auswertung wichtig?",
    related: "Website prüfen",
    link: "/tools/website-check",
  },
  {
    slug: "digitale-speisekarte",
    name: "Digitale Speisekarte",
    service: "development",
    setup: 199,
    monthly: 15,
    intro:
      "Ändern Sie Gerichte und Preise selbst, während der gedruckte QR-Code auf Ihren Tischen gleich bleibt.",
    scope: [
      "Eine mobile Karte für einen Standort und eine Sprache mit bis zu 40 Einträgen zur Einrichtung.",
      "Ein dauerhafter Link mit QR-Code und Zugang zur Pflege Ihrer Speisen, Preise und Hinweise.",
      "Hosting und technische Pflege. Sie liefern und prüfen alle Angaben. Druck, Bestellungen und Kassensystem sind separat.",
    ],
    demo: "Tageskarte ausprobieren",
    question: "Wie viele Gerichte und Kategorien hat Ihre Karte und wer soll sie pflegen?",
    related: "Website-Briefing erstellen",
    link: "/tools/website-briefing",
  },
] as const satisfies readonly Product[];

export function price(product: Product) {
  return [
    product.setup && `${product.setup} € einmalig`,
    product.monthly && `${product.monthly} € / Monat`,
  ]
    .filter(Boolean)
    .join(" + ");
}

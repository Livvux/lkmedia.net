import { type Lang, routeFor } from "./i18n";

interface Link {
  label: string;
  href: string;
}

/** Ein Projekt aus src/content/cases; Texte nur aus der jeweiligen Case-Datei. */
export interface Shot {
  slug: string;
  client: string;
  scope: string;
  image?: string;
  problem: string;
  solution: string;
  deliverable: string;
}

interface Head {
  title: string;
  quiet: string;
}

export interface HomeContent {
  hero: Head & {
    lede: string;
  };
  services: Head & {
    sub: string;
    items: { title: string; outcome: string; href: string }[];
  };
  proof: Head & {
    all: Link;
    /** Hinweis an Case-Links, wenn die Case-Seiten nicht in der Seitensprache vorliegen. */
    langNote?: string;
    steps: [string, string, string];
    shots: Shot[];
  };
  about: Head & {
    lead: string;
    body: string;
    photoAlt: string;
    facts: { label: string; value: string }[];
    link: Link & { hreflang?: Lang };
  };
  cta: Head & {
    sub: string;
    promises: string[];
    primary: Link;
    secondary: Link;
    email: string;
  };
}

const EMAIL = "lucas@lkmedia.net";

// Reihenfolge = Reihenfolge auf der Startseite bei gleichem Case-Datum (neueste Cases zuerst).
const shotsDe: Shot[] = [
  {
    slug: "eichhoernchenberger",
    client: "Eichhörnchen Berger",
    scope: "Website & Notfall-Kommunikation",
    image: "/cases/eichhoernchenberger/desktop.webp",
    problem: "Wer ein verletztes Tier findet, braucht sofort Orientierung und eine Telefonnummer.",
    solution: "Notfallkontakt als erster Einstieg, Erste Hilfe in vier Schritten.",
    deliverable: "Astro-Website mit Notfallseite, Tiergeschichten und Spendenwegen.",
  },
  {
    slug: "pfotenweb",
    client: "Pfotenweb",
    scope: "Tierschutz-Plattform & Produktentwicklung",
    image: "/cases/pfotenweb/desktop.webp",
    problem: "Ehrenamtliche Teams pflegen Website, Tiere und Anfragen an getrennten Orten.",
    solution: "Vereinswebsite und Verwaltung in einer Plattform, auch mobil.",
    deliverable: "Live-Produkt mit Tierprofilen, Postfach und Schutzverträgen.",
  },
  {
    slug: "five-rp",
    client: "FiveRP",
    scope: "WordPress-Portal & Content-Architektur",
    image: "/cases/five-rp/desktop.webp",
    problem: "Aus einem ehemaligen GTA-RP-Server sollte ein Portal für zwei Zielgruppen werden.",
    solution: "Getrennte Einstiege für Spieler und Serverbetreiber.",
    deliverable: "WordPress-Portal mit FiveM-Serverliste, Guides und Ressourcen.",
  },
  {
    slug: "streamerloft",
    client: "StreamerLoft",
    scope: "Creator-Produkt & WordPress",
    image: "/cases/streamerloft.webp",
    problem: "Streamer verteilen Livestream, Clips und Sendeplan auf viele Plattformen.",
    solution: "Die Bausteine als WordPress-Website-Kit gebündelt.",
    deliverable: "Website-Kit mit Demo, kostenlosem Einstieg und Erweiterungen.",
  },
  {
    slug: "klavierbau-milde",
    client: "Klavierbau Hans Milde",
    scope: "Webdesign & Local SEO",
    problem: "Ein Klavierbauer mit Empfehlungskundschaft war online kaum zu finden.",
    solution: "Reduziertes Design und eine lokale SEO-Struktur.",
    deliverable:
      "Wer in Karlsruhe sein Klavier stimmen lassen möchte, kann direkt einen Termin anfragen.",
  },
  {
    slug: "patricks-fahrschule",
    client: "Patricks Fahrschule",
    scope: "Local SEO & Mehrsprachigkeit",
    problem: "Interessenten suchen nach einem konkreten Standort.",
    solution:
      "Jede Filiale zeigt ihre eigenen Zeiten. Wichtige Informationen gibt es auch auf Rumänisch.",
    deliverable:
      "In Durmersheim finden Fahrschüler Anmeldezeiten und Theorieunterricht getrennt auf einer Seite.",
  },
  {
    slug: "cleo-coaching",
    client: "CLEO Coaching",
    scope: "SEO & Workshop-Landingpage",
    problem: "Die bestehende Website wurde in der Suche kaum gefunden.",
    solution: "Feintuning an Struktur, Inhalten, Meta-Daten und Verlinkung.",
    deliverable:
      "Eine eigene Seite für Workshops und überarbeitete Links im bestehenden Coaching-Angebot.",
  },
  {
    slug: "lorenz-logistik",
    client: "Lorenz Logistik",
    scope: "Landingpage & Conversion",
    problem: "Eine Neugründung ohne bekannte Marke braucht trotzdem Anfragen.",
    solution: "Die Anfrage sitzt direkt im ersten Bildschirm.",
    deliverable: "Landingpage für Umzüge und Transporte mit Schnellanfrage.",
  },
];

const shotsEn: Shot[] = [
  {
    ...shotsDe[0],
    scope: "Website & emergency guidance",
    problem: "People who find an injured squirrel need a phone number and clear steps, fast.",
    solution: "Emergency contact as the first entry point, first aid in four steps.",
    deliverable: "Astro website with an emergency page, animal stories and ways to donate.",
  },
  {
    ...shotsDe[1],
    scope: "Animal-welfare platform & product development",
    problem: "Volunteer teams kept their website, animals and enquiries in separate places.",
    solution: "Club website and admin in one platform that also works on a phone.",
    deliverable: "Live product with animal profiles, an inbox and adoption contracts.",
  },
  {
    ...shotsDe[2],
    scope: "WordPress portal & content architecture",
    problem: "A former GTA roleplay server wanted to become a portal for two audiences.",
    solution: "Separate entry points for players and server operators.",
    deliverable: "WordPress portal with a FiveM server list, guides and resources.",
  },
  {
    ...shotsDe[3],
    scope: "Creator product & WordPress",
    problem: "Streamers spread their stream, clips and schedule across many platforms.",
    solution: "The building blocks packaged as a WordPress website kit.",
    deliverable: "Website kit with a demo, a free tier and add-on packages.",
  },
  {
    ...shotsDe[4],
    scope: "Web design & local SEO",
    problem: "A piano maker who lived on referrals was hard to find online.",
    solution: "A restrained design and a local SEO structure.",
    deliverable: "Piano owners in Karlsruhe can request a tuning appointment directly on the site.",
  },
  {
    ...shotsDe[5],
    scope: "Local SEO & multilingual content",
    problem: "Prospective students search for one specific branch.",
    solution: "Separate information for each real branch, plus content in Romanian.",
    deliverable:
      "In Durmersheim, learners can see separate registration and theory class times on one page.",
  },
  {
    ...shotsDe[6],
    scope: "SEO & workshop landing page",
    problem: "The existing website barely showed up in search.",
    solution: "Fine-tuning of structure, content, metadata and internal links.",
    deliverable:
      "A dedicated workshop page and search optimisation for the existing coaching website.",
  },
  {
    ...shotsDe[7],
    scope: "Landing page & conversion",
    problem: "A new business without a known brand still needs enquiries.",
    solution: "The enquiry form sits right in the first screen.",
    deliverable: "Landing page for removals and transport with a quick enquiry.",
  },
];

const contactDe = routeFor("contact", "de");
const contactEn = routeFor("contact", "en");

const de: HomeContent = {
  hero: {
    title: "Webdesign",
    quiet: "aus Rastatt.",
    lede: "Ich entwickle neue Websites und betreue bestehende.",
  },
  services: {
    title: "Leistungen",
    quiet: "für Ihre Website.",
    sub: "Sie haben schon eine Website? Ich übernehme auch die Wartung und Optimierung von Seiten, die andere entwickelt haben.",
    items: [
      {
        title: "WordPress",
        outcome: "Websites, die Ihr Team ohne Entwickler pflegt und die trotzdem schnell bleiben.",
        href: routeFor("wordpress", "de"),
      },
      {
        title: "WordPress-Wartung",
        outcome:
          "Bestehende WordPress-Websites, die geprüft aktuell bleiben, schnell laden und sauber gesichert sind.",
        href: routeFor("maintenance", "de"),
      },
      {
        title: "KI-Automatisierung",
        outcome: "Wiederkehrende Abläufe, die ein System vorbereitet und ein Mensch freigibt.",
        href: routeFor("ai", "de"),
      },
      {
        title: "Webentwicklung",
        outcome: "Websites und Web-Anwendungen nach Maß, wenn ein Baukasten nicht mehr reicht.",
        href: routeFor("development", "de"),
      },
      {
        title: "SEO & Optimierung",
        outcome:
          "Bestehende Websites, die besser gefunden werden und Besucher gezielter zur Anfrage führen.",
        href: routeFor("seo", "de"),
      },
    ],
  },
  proof: {
    title: "Ausgewählte",
    quiet: "Projekte.",
    all: { label: "Alle Projekte", href: routeFor("cases", "de") },
    steps: ["Ausgangslage", "Lösung", "Ergebnis"],
    shots: shotsDe,
  },
  about: {
    title: "Das Studio",
    quiet: "in Rastatt.",
    lead: "Ich plane, gestalte und entwickle jedes Projekt selbst. Vom ersten Gespräch bis zum Launch sprechen Sie mit derselben Person.",
    body: "Seit 2015 baue ich Websites für Unternehmen in Rastatt, Mittelbaden und der Südpfalz, vor Ort oder remote.",
    photoAlt: "Am Arbeitsplatz im Studio in Rastatt",
    facts: [
      { label: "Standort", value: "Rastatt" },
      { label: "Region", value: "Mittelbaden & Südpfalz" },
    ],
    link: { label: "Über das Studio", href: routeFor("about", "de") },
  },
  cta: {
    title: "Was haben Sie vor?",
    quiet: "Erzählen Sie mir davon.",
    sub: "Schreiben Sie mir kurz, was Sie schon haben und was Sie erreichen möchten.",
    promises: [
      "Antwort innerhalb eines Werktags",
      "Kostenloses 15-Minuten-Gespräch",
      "Angebot zum Festpreis",
      "Start erst nach Ihrer schriftlichen Freigabe",
    ],
    primary: { label: "Projekt starten", href: `${contactDe}#anfrage` },
    secondary: { label: "15-Minuten-Call buchen", href: `${contactDe}#termin` },
    email: EMAIL,
  },
};

const en: HomeContent = {
  hero: {
    title: "Web design",
    quiet: "in Rastatt.",
    lede: "I build new websites and look after existing ones.",
  },
  services: {
    title: "Services for",
    quiet: "your website.",
    sub: "Already have a website? I also maintain and improve sites built by other developers.",
    items: [
      {
        title: "WordPress",
        outcome: "Websites your team can run without a developer, and that stay fast.",
        href: routeFor("wordpress", "en"),
      },
      {
        title: "AI automation",
        outcome: "Repetitive workflows that a system prepares and a person approves.",
        href: routeFor("ai", "en"),
      },
      {
        title: "Web development",
        outcome: "Custom websites and web apps for when a site builder no longer fits.",
        href: routeFor("development", "en"),
      },
      {
        title: "Care & optimisation",
        outcome: "Your existing WordPress site, kept fast, up to date and secure.",
        href: routeFor("wordpress", "en"),
      },
    ],
  },
  proof: {
    title: "Selected",
    quiet: "projects.",
    all: { label: "All projects (in German)", href: routeFor("cases", "en") },
    langNote: "(in German)",
    steps: ["Problem", "Solution", "Delivered"],
    shots: shotsEn,
  },
  about: {
    title: "The studio",
    quiet: "in Rastatt.",
    lead: "I plan, design and build every project myself. From the first call to launch you talk to the same person.",
    body: "Building websites since 2015 for businesses in and around Rastatt, on site or remotely.",
    photoAlt: "At the desk in the Rastatt studio",
    facts: [
      { label: "Based in", value: "Rastatt, Germany" },
      { label: "Languages", value: "German, English" },
    ],
    link: { label: "About the studio (in German)", href: routeFor("about", "en"), hreflang: "de" },
  },
  cta: {
    title: "What’s your project?",
    quiet: "Let’s talk.",
    sub: "A few lines about where you are and what you want to achieve are enough.",
    promises: [
      "Reply within one business day",
      "Free 15-minute call",
      "Fixed-price quote",
      "Work starts only after your written approval",
    ],
    primary: { label: "Start a project", href: `${contactEn}#anfrage` },
    secondary: { label: "Book a 15-min call", href: `${contactEn}#termin` },
    email: EMAIL,
  },
};

export const homeContent: Record<Lang, HomeContent> = { de, en };

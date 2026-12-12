import { routeFor } from "../i18n";
import type { ServicePage } from "./types";

const stack = "WordPress, WooCommerce, PHP, Caching & Backups";
// Net from-price set by Lucas on 2026-12-12; the only stated price for WordPress work.
const from = "90 €";

export const maintenance: Record<"de", ServicePage> = {
  de: {
    route: "maintenance",
    service: "maintenance",
    seo: {
      title: `WordPress-Wartung & Wartungsvertrag ab ${from}/Monat`,
      description: `WordPress-Wartungsvertrag ab ${from} netto im Monat: geprüfte Updates, externe Backups, Ladezeiten und Betreuung bestehender Websites. Rastatt und remote.`,
    },
    hero: {
      label: "WordPress-Wartung",
      title: ["WordPress-Wartung,", "die im Hintergrund läuft."],
      lede: "Ich halte Ihre bestehende WordPress-Website oder Ihren WooCommerce-Shop aktuell, schnell und erreichbar — auch wenn die Seite ursprünglich von einer anderen Agentur gebaut wurde. Im kurzen Technik-Check klären wir den Zustand und den passenden Monatsumfang.",
      primary: "Technik-Check anfragen",
      secondary: { label: "WordPress-Entwicklung", href: routeFor("wordpress", "de") },
      sample: {
        href: "/cases/klavierbau-milde",
        src: "/landing/shots/klavierbau-milde-1440.webp",
        name: "Klavierbau Hans Milde",
      },
      facts: [
        { label: "Standort", value: "Rastatt, Betreuung auch remote" },
        { label: "Kontakt", value: "Lucas Kleipoedszus" },
        { label: "Systeme", value: stack },
        { label: "Übernahme", value: "Auch Websites anderer Anbieter" },
        { label: "Abrechnung", value: `Monatlicher Festpreis ab ${from} zzgl. USt.` },
      ],
    },
    problem: {
      title: "Wenn Updates liegen bleiben, wird jede Änderung riskant.",
      intro:
        "Viele Unternehmenswebsites laufen nach dem Launch jahrelang ohne feste Zuständigkeit. Irgendwann häufen sich Sicherheitswarnungen, langsame Seiten und Formulare, die still ausfallen.",
      points: [
        {
          title: "Ungeprüfte oder offene Updates",
          body: "Automatische Updates ohne Kontrolle zerschießen Layout oder Checkout. Werden Updates dagegen aus Angst ausgesetzt, bleiben bekannte Sicherheitslücken offen.",
        },
        {
          title: "Backups, die niemand getestet hat",
          body: "Ein Backup auf demselben Server hilft bei einem Ausfall nicht weiter. Ohne dokumentierte Wiederherstellung kostet jeder Fehler unnötig Zeit.",
        },
        {
          title: "Ladezeiten wachsen unbemerkt",
          body: "Neue Plugins, unkomprimierte Bilder und veraltete PHP-Versionen bremsen die Website schleichend aus — zuerst spürbar auf dem Smartphone.",
        },
        {
          title: "Kein fester Ansprechpartner mehr",
          body: "Die frühere Agentur reagiert spät oder existiert nicht mehr. Im Unternehmen weiß niemand sicher, welche Plugins wirklich gebraucht werden.",
        },
      ],
    },
    solution: {
      title: "Saubere Bestandsaufnahme, geprüfte Updates, ein fester Kontakt.",
      intro:
        "Vor Beginn der laufenden Wartung prüfe ich Ihre Installation vollständig: WordPress-Stand, Theme, Plugins, PHP-Version, Backups, Formulare und Ladezeiten. Danach wissen Sie, was sauber läuft, was aufgeräumt werden sollte und welcher Monatsumfang zu Ihrer Website passt.",
    },
    deliverables: {
      title: "Was in der laufenden Betreuung enthalten sein kann",
      items: [
        {
          title: "Geprüfte Updates",
          body: "Aktualisierung von WordPress-Core, Theme und Plugins mit Backup vorab und Funktionsprüfung von Startseite, Formularen und wichtigen Unterseiten.",
        },
        {
          title: "Externe Backups",
          body: "Regelmäßige Sicherungen von Datenbank und Dateien getrennt vom Webspace, damit sich ein sauberer Stand wiederherstellen lässt.",
        },
        {
          title: "Uptime- & Fehlerkontrolle",
          body: "Überwachung der Erreichbarkeit und Prüfung von PHP-Fehlerprotokollen, damit Ausfälle auffallen, bevor Kunden anrufen.",
        },
        {
          title: "Performance & Core Web Vitals",
          body: "Aufräumen überflüssiger Skripte, Bildoptimierung, Caching-Abstimmung und aktuelle PHP-Versionen für spürbar kürzere Ladezeiten.",
        },
        {
          title: "WooCommerce-Prüfung",
          body: "Bei Shops werden nach Updates Warenkorb, Kasse, E-Mail-Versand und Zahlungsarten gezielt mitgeprüft.",
        },
        {
          title: "Sicherheit & Härtung",
          body: "Bereinigung ungenutzter Plugins und Konten, saubere Rechtevergabe, Login-Schutz und Prüfung auf auffällige Änderungen.",
        },
        {
          title: "Kleine Änderungen im Alltag",
          body: "Texte aktualisieren, Team-Einträge ergänzen, neue Hinweise einbauen oder Formulare anpassen — direkt per E-Mail ohne Ticket-Hürde.",
        },
        {
          title: "Dokumentierter Stand",
          body: "Übersicht über Hosting, Zugänge, installierte Erweiterungen und durchgeführte Änderungen. Ihre Website bleibt jederzeit nachvollziehbar.",
        },
      ],
    },
    useCases: {
      title: "Typische Ausgangslagen für die Übernahme",
      intro: "Wann sich eine feste WordPress-Wartung im Alltag am schnellsten bezahlt macht.",
      items: [
        {
          title: "Agenturwechsel ohne Neustart",
          body: "Ihre Website funktioniert inhaltlich gut, aber die bisherige Betreuung fehlt. Ich übernehme Technik, Updates und Ansprechbarkeit ohne unnötigen Relaunch.",
        },
        {
          title: "Unternehmenswebsite mit Formularen",
          body: "Kontakt- und Bewerbungsformulare sind geschäftskritisch. Nach jedem Update wird geprüft, ob Anfragen sauber ankommen.",
        },
        {
          title: "Laufender WooCommerce-Shop",
          body: "Shops reagieren empfindlich auf Plugin-Sprünge. Kritische Updates laufen zuerst auf einer Kopie, bevor sie live gehen.",
        },
        {
          title: "Langsame Page-Builder-Seite",
          body: "Bevor alles neu gebaut wird, prüfen wir, wie viel sich durch Caching, Bildformate, Datenbankpflege und Plugin-Abbau herausholen lässt.",
        },
        {
          title: "Vorbereitung auf SEO-Arbeit",
          body: "Saubere Technik, schnelle Ladezeiten und stabile Weiterleitungen schaffen die Basis für gezielte Sichtbarkeit in der Suche.",
        },
        {
          title: "Regelmäßige Inhaltsänderungen",
          body: "Öffnungszeiten, Leistungen, Stellenanzeigen oder Aktionen ändern sich häufig — und sollen schnell und sauber eingepflegt werden.",
        },
      ],
    },
    process: {
      title: "In vier Schritten zur ruhigen Betreuung.",
      steps: [
        {
          title: "Kurzes Gespräch",
          body: "Sie schicken mir die URL Ihrer Website und schildern, wo es hakt. In 15 Minuten klären wir, ob Wartung oder zuerst eine Bereinigung sinnvoll ist.",
        },
        {
          title: "Technik-Check",
          body: "Ich prüfe WordPress, Plugins, Theme, Hosting, Backups und Ladezeit. Sie erhalten eine klare Bestandsaufnahme ohne Fachchinesisch.",
        },
        {
          title: "Fester Monatsumfang",
          body: "Sie erhalten ein schriftliches Angebot mit klarem Leistungsumfang, enthaltenem Änderungszeitfenster und monatlichem Festpreis.",
        },
        {
          title: "Laufender Betrieb",
          body: "Regelmäßige Updates, Backups und Prüfung laufen im Hintergrund. Bei Fragen oder Änderungswünschen schreiben Sie direkt an Lucas.",
        },
      ],
    },
    pricing: {
      title: `WordPress-Wartungsvertrag ab ${from} im Monat`,
      body: `Der Wartungsvertrag für eine schlanke Unternehmenswebsite beginnt bei ${from} im Monat zzgl. USt. Ein WooCommerce-Shop mit zwanzig Erweiterungen braucht mehr Aufwand. Deshalb lege ich Monatsumfang und Preis nach dem kurzen Technik-Check schriftlich fest. Die auf der Kontaktseite genannte Untergrenze von 25.000 € gilt ausschließlich für umfangreiche individuelle Website-Neubauten — nicht für Wartung, Optimierung oder laufende Betreuung.`,
      points: [
        "Kostenloses 15-Minuten-Erstgespräch vorab",
        "Klar dokumentierter Leistungsumfang vor Vertragsbeginn",
        `Monatlicher Festpreis ab ${from} zzgl. USt., ohne überraschende Stundenabrechnungen`,
        "Keine 25.000-€-Grenze — eigener Rahmen für Wartung und laufende Pflege",
      ],
    },
    proof: {
      title: "Projekte aus der Praxis.",
      intro:
        "Einblicke in WordPress- und Unternehmenswebsites, bei denen Struktur, Ladezeit und langfristige Pflegbarkeit im Mittelpunkt standen.",
      items: [
        {
          client: "StreamerLoft",
          body: "Eigenes WordPress-Website-Kit mit schlankem Frontend, strukturiertem Sendeplan und bewusst erst nach Klick geladenem Stream-Embed.",
          href: "/cases/streamerloft",
          hrefLang: "de",
        },
        {
          client: "FiveRP",
          body: "Umfangreiches WordPress-Portal mit klarer Informationsarchitektur für zwei Zielgruppen, Serverliste und redaktionellen Guides.",
          href: "/cases/five-rp",
          hrefLang: "de",
        },
        {
          client: "CLEO Coaching",
          body: "Überarbeitung einer bestehenden Website in Struktur, Metadaten und interner Verlinkung — ohne unnötigen Komplett-Neubau.",
          href: "/cases/cleo-coaching",
          hrefLang: "de",
        },
      ],
    },
    faq: {
      title: "Häufige Fragen zur WordPress-Wartung",
      items: [
        {
          q: "Was kostet ein WordPress-Wartungsvertrag?",
          a: `Für eine schlanke Unternehmenswebsite ab ${from} im Monat zzgl. USt. Shops und Installationen mit vielen Erweiterungen brauchen mehr Aufwand. Den genauen Monatsumfang und Preis erhalten Sie nach dem Technik-Check schriftlich, bevor Sie etwas beauftragen.`,
        },
        {
          q: "Übernehmen Sie auch WordPress-Websites, die eine andere Agentur gebaut hat?",
          a: "Ja. Genau das ist der häufigste Einstieg. Vor Beginn der laufenden Betreuung prüfe ich Theme, Plugins, Hosting, PHP-Version und Backups und dokumentiere den Stand, damit es keine bösen Überraschungen gibt.",
        },
        {
          q: "Reichen die automatischen Updates meines Hosters nicht aus?",
          a: "Automatische Updates sparen im ersten Moment Arbeit, prüfen aber nicht, ob Ihr Kontaktformular, Ihr Menü oder der WooCommerce-Checkout danach noch sauber funktioniert. Bei Problemen merkt man einen Ausfall oft erst Tage später.",
        },
        {
          q: "Was passiert, wenn ein Update einen Fehler auslöst?",
          a: "Vor kritischen Änderungen entsteht ein aktuelles Backup. Tritt ein Fehler auf, stelle ich den vorherigen Zustand wieder her, kläre die Ursache mit dem Plugin- oder Theme-Stand und behebe den Konflikt sauber.",
        },
        {
          q: "Sind kleine Text- oder Bildänderungen mit abgedeckt?",
          a: "Auf Wunsch planen wir ein festes monatliches Zeitkontingent für laufende Inhaltsänderungen direkt mit ein. Größere neue Seiten, Funktionen oder Umbauten biete ich separat zum Festpreis an.",
        },
        {
          q: "Wann brauche ich Wartung, wann WordPress-Entwicklung und wann SEO?",
          a: "Wartung hält eine funktionierende WordPress-Website stabil, sicher und schnell. Wenn neue Funktionen, ein eigenes Theme oder ein Neuaufbau anstehen, passt unsere WordPress-Entwicklung (/wordpress). Wenn es gezielt um Suchanfragen, Inhalte und lokale Sichtbarkeit geht, ist die SEO-Analyse (/seo-rastatt) der richtige Startpunkt.",
        },
      ],
    },
    cta: {
      title: "Soll ich mir Ihre WordPress-Website ansehen?",
      body: "Schicken Sie mir die Adresse Ihrer Website und schreiben Sie kurz, was aktuell stört oder abgesichert werden soll. Bitte senden Sie keine Passwörter über das Formular — Zugänge klären wir persönlich.",
      formTitle: "WordPress-Wartung anfragen",
      next: [
        "Sie senden Ihre Website-Adresse und kurz Ihr Anliegen.",
        "Wir besprechen den Bedarf in einem kostenlosen 15-Minuten-Gespräch.",
        "Nach dem Technik-Check erhalten Sie ein schriftliches Angebot für den Monatsumfang.",
        "Erst nach Ihrer Freigabe übernehme ich Updates, Backups und Betreuung.",
      ],
    },
  },
};

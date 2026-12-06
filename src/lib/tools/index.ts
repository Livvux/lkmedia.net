import type { Lang, RouteName } from "../i18n";

/** Die Tools in der Reihenfolge der Übersicht; `route` ist der Schlüssel in `routes` (i18n.ts). */
export const TOOLS: readonly {
  route: RouteName;
  name: Record<Lang, string>;
  summary: Record<Lang, string>;
}[] = [
  {
    route: "robotsTester",
    name: { de: "robots.txt-Tester", en: "robots.txt tester" },
    summary: {
      de: "robots.txt einfügen und sehen, welche KI-Crawler eine URL abrufen dürfen und welche Zeile das entscheidet.",
      en: "Paste a robots.txt and see which AI crawlers may fetch a URL, and which line decides it.",
    },
  },
  {
    route: "robotsGenerator",
    name: { de: "robots.txt-Generator", en: "robots.txt generator" },
    summary: {
      de: "KI-Training sperren, KI-Suche erlauben, WordPress-Regeln und Sitemap ergänzen. Fertige Datei zum Kopieren.",
      en: "Block AI training, allow AI search, add WordPress rules and a sitemap. A finished file to copy.",
    },
  },
  {
    route: "aiCrawlers",
    name: { de: "KI-Crawler-Liste", en: "AI crawler list" },
    summary: {
      de: "Alle KI-Crawler mit robots.txt-Token, Zweck und der Aussage des Anbieters, jeweils mit Quelle.",
      en: "Every AI crawler with a robots.txt token, its purpose and what the vendor says, each with a source.",
    },
  },
  {
    route: "llmsTxt",
    name: { de: "llms.txt-Generator und -Validator", en: "llms.txt generator and validator" },
    summary: {
      de: "llms.txt schreiben oder eine vorhandene Datei prüfen, Zeile für Zeile nach der Spezifikation.",
      en: "Write an llms.txt or check an existing one, line by line against the specification.",
    },
  },
  {
    route: "redirectGenerator",
    name: { de: "Weiterleitungs-Generator", en: "Redirect generator" },
    summary: {
      de: "Aus einer Liste alter und neuer URLs werden 301-Weiterleitungen für Astro, Next.js, nginx oder Apache.",
      en: "Turn a list of old and new URLs into permanent redirects for Astro, Next.js, nginx or Apache.",
    },
  },
];

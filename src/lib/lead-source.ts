const SOURCES = new Set([
  "/",
  "/anwaelte",
  "/privatkliniken",
  "/weingueter",
  "/luxus-immobilien",
  "/docweb",
  "/handwerk",
  "/fahrschule-webdesign",
  "/leistungen",
  "/seo-rastatt",
  "/blog",
  "/blog/wordpress-betreuung-wechseln",
  "/blog/kontaktformular-sendet-nicht",
  "/wordpress",
  "/wartung",
  "/ki-automatisierung",
  "/grok-bot-wordpress",
  "/webentwicklung",
  "/en",
  "/en/contact",
  "/en/wordpress",
  "/en/ai-automation",
  "/en/web-development",
  "/en/grok-bot-wordpress",
  "/produkte",
  "/produkte/website-monitoring",
  "/produkte/bewertungsassistent",
  "/produkte/angebotsrechner",
  "/produkte/ki-anfrageassistent",
  "/produkte/bewerbungsseite",
  "/produkte/wordpress-vorlagen",
  "/produkte/seo-bericht",
  "/produkte/digitale-speisekarte",
  "/tools/website-check",
  "/tools/wordpress-check",
  "/tools/google-bewertungsrechner",
  "/tools/ki-potenzialanalyse",
  "/tools/website-briefing",
  "/tools",
  "/tools/automatisierungsrechner",
  "/tools/website-rechner",
  "/tools/robots-txt-tester",
  "/tools/robots-txt-generator",
  "/tools/redirect-generator",
  "/tools/ki-crawler",
  "/tools/llms-txt-generator",
  "/anleitungen/ki-sichtbarkeit",
  "/en/tools",
  "/en/tools/automation-calculator",
  "/en/tools/website-break-even",
  "/en/tools/robots-txt-tester",
  "/en/tools/robots-txt-generator",
  "/en/tools/redirect-generator",
  "/en/tools/ai-crawlers",
  "/en/tools/llms-txt-generator",
  "/en/guides/ai-visibility",
]);

// Anliegen im Kontaktformular; der Schlüssel landet in der Anfrage-Mail, nie freier Text.
export const SERVICES = {
  unknown: { de: "Noch offen", en: "Not sure yet" },
  wordpress: { de: "WordPress", en: "WordPress" },
  maintenance: { de: "WordPress-Wartung & Betreuung", en: "WordPress care & maintenance" },
  ai: { de: "KI & Automation", en: "AI & automation" },
  development: { de: "Website oder Web-Anwendung", en: "Website or web application" },
  winery: { de: "Weingut – Entwurf „Kalkrain“ anpassen", en: "Winery – adapt the Kalkrain design" },
  package: { de: "Website-Pakete vergleichen", en: "Website package (Germany)" },
  docweb: { de: "Praxis-Paket", en: "Medical practice website (Germany)" },
  handwerkweb: { de: "Handwerks-Paket", en: "Trades website (Germany)" },
  fahrschulweb: { de: "Fahrschul-Paket", en: "Driving school website (Germany)" },
  seo: { de: "SEO & Optimierung", en: "SEO & optimization" },
} as const;

export function serviceInterest(value: string): keyof typeof SERVICES {
  return Object.hasOwn(SERVICES, value) ? (value as keyof typeof SERVICES) : "unknown";
}

/** Only a public offer path is retained, never an arbitrary URL, query or personal data. */
export function leadSource(value: string): string {
  const path = value === "/" ? "/" : value.replace(/\/+$/, "");
  return SOURCES.has(path) ? path : "/kontakt";
}

export const DISCOVERY_CHANNELS = {
  unknown: "Keine Angabe",
  google: "Google",
  bing: "Bing oder andere Suchmaschine",
  chatgpt: "ChatGPT",
  perplexity: "Perplexity",
  other_ai: "Andere KI-Suche",
  referral: "Persönliche Empfehlung",
  social: "Social Media",
  other: "Anderer Weg",
} as const;

/** Optional, self-reported acquisition source; never accept free text or URLs. */
export function discoveryChannel(value: string): keyof typeof DISCOVERY_CHANNELS {
  return Object.hasOwn(DISCOVERY_CHANNELS, value)
    ? (value as keyof typeof DISCOVERY_CHANNELS)
    : "unknown";
}

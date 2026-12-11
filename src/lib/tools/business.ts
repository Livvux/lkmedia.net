export const businessTools = [
  {
    slug: "website-check",
    name: "Website-Check",
    intro: "Prüfen Sie Ihre Startseite auf Suchvorschau, mobile Darstellung und Kontaktwege.",
    product: "website-monitoring",
    service: "development",
  },
  {
    slug: "wordpress-check",
    name: "WordPress-Check",
    intro:
      "Welche Hinweise auf WordPress enthält Ihre Startseite und welche Verbesserungen sollten Sie zuerst angehen?",
    product: "wordpress-vorlagen",
    service: "wordpress",
  },
  {
    slug: "google-bewertungsrechner",
    name: "Google-Bewertungsrechner",
    intro:
      "Wie viele weitere Fünf-Sterne-Bewertungen wären nötig, um Ihren gewünschten Durchschnitt zu erreichen?",
    product: "bewertungsassistent",
    service: "seo",
  },
  {
    slug: "ki-potenzialanalyse",
    name: "KI-Potenzialanalyse",
    intro:
      "Wählen Sie einen wiederkehrenden Vorgang. Sie erhalten einen Vorschlag für den ersten Test und die nötigen Kontrollschritte.",
    product: "ki-anfrageassistent",
    service: "ai",
  },
  {
    slug: "website-briefing",
    name: "Website-Briefing erstellen",
    intro:
      "Halten Sie Ziele, Inhalte und technische Wünsche für Ihre Website fest. Kopieren Sie das Briefing oder übernehmen Sie es in Ihre Anfrage.",
    product: "angebotsrechner",
    service: "development",
  },
] as const;

export function ratingsNeeded(count: number, current: number, target: number) {
  if (current >= target) return 0;
  if (target === 5) return null;
  return Math.ceil(
    (count * (Math.round(target * 100) - Math.round(current * 100))) /
      (500 - Math.round(target * 100)),
  );
}

export function workflow(task: string, volume: string, data: string, approval: string) {
  const suggestion =
    task === "inbox"
      ? "Anfragen nach Anliegen sortieren und fehlende Angaben als Rückfrage vorschlagen."
      : task === "quote"
        ? "Leistungen aus der Anfrage in eine Checkliste übernehmen. Preise aus Ihrer Preisliste berechnen und vor Freigabe prüfen."
        : "Wiederkehrende Fragen mit freigegebenen Textbausteinen beantworten. Unklare Fälle an das Team geben.";
  return [
    volume === "low"
      ? "Zuerst eine Vorlage testen. Bei wenigen Fällen ist eine Integration oft zu aufwendig."
      : "Einen begrenzten Pilotversuch starten.",
    suggestion,
    data === "sensitive"
      ? "Nur mit erfundenen Testdaten beginnen. Vor dem Einsatz mit echten Daten Zugriffe, Anbieter und Datenverarbeitung klären."
      : "Mit zehn anonymisierten Beispielen testen und die Ergebnisse mit Ihrer bisherigen Arbeit vergleichen.",
    approval === "high"
      ? "Jeden Entwurf fachlich prüfen und einzeln freigeben."
      : "In der Testphase alle Ergebnisse vor dem Versand prüfen.",
    "Messen Sie Bearbeitungszeit inklusive Korrekturen und zählen Sie fehlerhafte Zuordnungen.",
  ].join("\n\n");
}

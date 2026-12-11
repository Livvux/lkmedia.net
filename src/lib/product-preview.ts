const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
const decimal = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });
const n = decimal.format;

export function preview(
  slug: string,
  values: string[],
): { title: string; body: string; block?: string } | null {
  const [first, second, third, fourth] = values;
  const [a, b, c, d] = values.map(Number);
  switch (slug) {
    case "angebotsrechner":
      return {
        title: euro.format(a * (b + d) + c),
        body: `${n(a)} m² × ${euro.format(b + d)} inkl. Zusatzleistung pro m²\n+ ${euro.format(c)} Anfahrt\n\nUnverbindliche Beispielrechnung mit Ihren Eingaben.`,
      };
    case "seo-bericht": {
      if (a > b || c > d) return null;
      const diff = (100 * c) / d - (100 * a) / b;
      return {
        title: `${n(c)} Klicks (${c > a ? "+" : ""}${n(c - a)})`,
        body: `Impressionen von ${n(b)} auf ${n(d)}\nKlickrate von ${n((100 * a) / b)} % auf ${n((100 * c) / d)} %\n\n${diff < 0 ? "Prüfen Sie Seiten mit vielen Impressionen und sinkender Klickrate. Vergleichen Sie Seitentitel und Suchanfragen." : c < a ? "Die Klickrate hält sich, aber die Reichweite sinkt. Prüfen Sie Suchbegriffe mit weniger Impressionen." : "Prüfen Sie, welche Seiten und Suchbegriffe den größten Anteil an den Klicks haben."}`,
      };
    }
    case "bewertungsassistent": {
      try {
        const url = new URL(second);
        if (
          url.protocol !== "https:" ||
          url.username ||
          url.password ||
          url.port ||
          !/(^|\.)(google\.(com|de)|g\.page|maps\.app\.goo\.gl)$/.test(url.hostname)
        )
          return null;
        return {
          title: first,
          body: "Wie war Ihr Besuch? Scannen Sie den Code und teilen Sie Ihre Erfahrung bei Google. Vielen Dank!",
        };
      } catch {
        return null;
      }
    }
    case "ki-anfrageassistent":
      return [
        {
          title: "Angebot · Rückfrage",
          body: "Vielen Dank für Ihre Anfrage. Wie groß sind die Wandflächen ungefähr und in welchem Ort liegen die Räume? Wenn Sie möchten, schicken Sie uns auch ein Foto.",
        },
        {
          title: "Termin · Rückfrage",
          body: "Gerne prüfen wir einen Ersatztermin. Für welchen Tag sind Sie eingeplant und welche Alternativen passen Ihnen?",
        },
        {
          title: "Reklamation · an das Team",
          body: "Es tut uns leid, dass Ihre Lieferung unvollständig ist. Bitte nennen Sie uns die Bestellnummer und den fehlenden Artikel, damit wir den Vorgang prüfen können.",
        },
      ][a];
    case "bewerbungsseite":
      return {
        title: first,
        body: `${second} · ${third}\n\n${fourth}\n\nInteresse? Nennen Sie uns Ihren möglichen Starttermin und wie wir Sie erreichen können.`,
      };
    case "digitale-speisekarte":
      return { title: first, body: second };
    case "wordpress-vorlagen": {
      const [headline, body] =
        first === "Praxis"
          ? [
              "Ihre Praxis in",
              "Hier finden Sie unsere Sprechzeiten, den Weg zur Praxis und die Terminvereinbarung.",
            ]
          : first === "Handwerk"
            ? [
                "Handwerk aus",
                "Beschreiben Sie Ihr Vorhaben und schicken Sie uns die Maße. Wir melden uns mit den nächsten Schritten.",
              ]
            : [
                "Persönliche Beratung in",
                "Im ersten Gespräch klären wir Ihre Ziele und legen die nächsten Schritte fest.",
              ];
      const title = `${headline} ${second}`;
      const safe = title.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
      return {
        title,
        body,
        block: `<!-- wp:heading -->\n<h2 class="wp-block-heading">${safe}</h2>\n<!-- /wp:heading -->\n\n<!-- wp:paragraph -->\n<p>${body}</p>\n<!-- /wp:paragraph -->`,
      };
    }
    default:
      return null;
  }
}

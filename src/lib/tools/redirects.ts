/**
 * Aus Paaren „alte URL, neue URL“ wird Weiterleitungs-Konfiguration für Astro, Next.js, nginx und
 * Apache. Die Ausgabe landet in Server-Konfiguration: Pfade mit anderen Zeichen als Buchstaben,
 * Ziffern und `. _ ~ -` werden deshalb abgelehnt statt maskiert. Syntax-Belege: docs/seo/tools-sources.md.
 */
export const REDIRECT_TARGETS = ["astro", "next", "nginx", "apache"] as const;
export type RedirectTarget = (typeof REDIRECT_TARGETS)[number];

export type RedirectProblem =
  | "format" // nicht genau zwei Spalten
  | "source" // alte URL ist kein einfacher Pfad
  | "destination" // neue URL ist kein einfacher Pfad und keine einfache https-Adresse
  | "same" // alte und neue URL sind gleich
  | "duplicate" // alte URL steht schon weiter oben
  | "loop" // die Paare führen im Kreis
  | "case" // Next.js vergleicht ohne Groß-/Kleinschreibung: Paar würde sich selbst aufrufen
  | "chain"; // Hinweis: das Ziel wird selbst weitergeleitet

export interface RedirectResult {
  output: string;
  count: number;
  problems: { line: number; code: RedirectProblem }[];
}

const SOURCE = /^(?:\/[A-Za-z0-9._~-]+)+\/?$/;
const DESTINATION = /^(?:https?:\/\/[A-Za-z0-9.-]+)?(?:\/[A-Za-z0-9._~-]+)*\/?$/i;
const trim = (path: string) => path.replace(/\/$/, "");

/** Eine vollständige alte URL zählt als ihr Pfad; ein Query-String bleibt stehen und fällt dann durch. */
function sourcePath(value: string): string {
  if (!/^https?:\/\//i.test(value)) return value;
  try {
    const url = new URL(value);
    return url.pathname + url.search + url.hash;
  } catch {
    return value;
  }
}

const render: Record<RedirectTarget, (pairs: [string, string][]) => string> = {
  astro: (pairs) =>
    `redirects: {\n${pairs.map(([from, to]) => `  '${from}': '${to}',`).join("\n")}\n},`,
  next: (pairs) =>
    `async redirects() {\n  return [\n${pairs
      .map(([from, to]) => `    { source: '${from}', destination: '${to}', permanent: true },`)
      .join("\n")}\n  ];\n},`,
  // nginx vergleicht `location =` exakt, also je eine Zeile mit und ohne Schrägstrich am Ende.
  nginx: (pairs) =>
    pairs
      .map(
        ([from, to]) =>
          `location = ${from} { return 301 ${to}; }\nlocation = ${from}/ { return 301 ${to}; }`,
      )
      .join("\n"),
  // `Redirect` träfe auch alle Unterpfade; RedirectMatch mit ^ und $ trifft nur diese eine URL.
  apache: (pairs) =>
    pairs
      .map(([from, to]) => `RedirectMatch 301 "^${from.replaceAll(".", "\\.")}/?$" "${to}"`)
      .join("\n"),
};

export function buildRedirects(text: string, target: RedirectTarget): RedirectResult {
  const problems: RedirectResult["problems"] = [];
  const entries = new Map<string, { to: string; line: number }>();
  for (const [index, raw] of text.split(/\r\n?|\n/).entries()) {
    const line = index + 1;
    const parts = raw.trim().split(/[\s,;]+/);
    if (parts.length === 1 && parts[0] === "") continue;
    const path = sourcePath(parts[0]);
    const from = trim(path);
    const to = /^https?:\/\/[^/]+$/i.test(parts[1] ?? "") ? `${parts[1]}/` : parts[1];
    const problem = (): RedirectProblem | null => {
      if (parts.length !== 2) return "format";
      if (!SOURCE.test(path)) return "source";
      if (to === "" || !DESTINATION.test(to)) return "destination";
      if (from === trim(to)) return "same";
      if (target === "next" && from.toLowerCase() === trim(to).toLowerCase()) return "case";
      return entries.has(from) ? "duplicate" : null;
    };
    const code = problem();
    if (code) problems.push({ line, code });
    else entries.set(from, { to, line });
  }

  for (const [from, entry] of entries) {
    const seen = new Set([from]);
    let at = trim(entry.to);
    while (entries.has(at) && !seen.has(at)) {
      seen.add(at);
      at = trim(entries.get(at)?.to ?? "");
    }
    // Landet der Weg auf einer schon besuchten URL, dreht er sich im Kreis: das Paar fällt raus.
    if (seen.has(at)) problems.push({ line: entry.line, code: "loop" });
    else if (entries.has(trim(entry.to))) problems.push({ line: entry.line, code: "chain" });
  }
  const loops = new Set(problems.filter((p) => p.code === "loop").map((p) => p.line));
  const pairs = [...entries]
    .filter(([, entry]) => !loops.has(entry.line))
    .map(([from, entry]): [string, string] => [from, entry.to]);

  return {
    output: pairs.length > 0 ? render[target](pairs) : "",
    count: pairs.length,
    problems: problems.sort((a, b) => a.line - b.line),
  };
}

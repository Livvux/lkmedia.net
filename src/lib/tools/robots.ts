import { AI_BOTS } from "./ai-bots";

/** robots.txt nach RFC 9309: Gruppen lesen, die Regel für Crawler und Pfad bestimmen, Datei erzeugen. */
export interface Rule {
  allow: boolean;
  pattern: string;
  line: number;
}

export interface Group {
  agents: string[];
  rules: Rule[];
}

export interface Verdict {
  allowed: boolean;
  /** own: eigene Gruppe des Crawlers, wildcard: `User-agent: *`, none: keine Gruppe trifft zu. */
  group: "own" | "wildcard" | "none";
  rule?: Rule;
}

/** Produkt-Token nach RFC 9309: Buchstaben, `_` und `-`, ohne Versionsnummer. */
function agentToken(value: string): string {
  const text = value.trim();
  return text.startsWith("*") ? "*" : (/^[a-z_-]+/i.exec(text)?.[0] ?? "").toLowerCase();
}

export function parseRobots(text: string): Group[] {
  const groups: Group[] = [];
  let current: Group | undefined;
  // Mehrere User-agent-Zeilen hintereinander teilen sich eine Gruppe, bis die erste Regel kommt.
  let collecting = false;
  text
    .replace(/^﻿/, "")
    .split(/\r\n?|\n/)
    .forEach((raw, index) => {
      const match = /^\s*([a-z-]+)\s*:\s*(.*?)\s*$/i.exec(raw.replace(/#.*/, ""));
      if (!match) return;
      const key = match[1].toLowerCase();
      if (key === "user-agent") {
        if (!current || !collecting) {
          current = { agents: [], rules: [] };
          groups.push(current);
        }
        collecting = true;
        current.agents.push(agentToken(match[2]));
      } else if (key === "allow" || key === "disallow") {
        collecting = false;
        // Eine leere Regel sperrt nichts.
        if (current && match[2]) {
          current.rules.push({ allow: key === "allow", pattern: match[2], line: index + 1 });
        }
      }
    });
  return groups;
}

// shortcut: Pfade werden so verglichen, wie sie dastehen; %-Kodierung wird nicht angeglichen.
// Angleichen, sobald jemand kodierte Sonderzeichen in Regeln prüfen will.
function matches(pattern: string, path: string): boolean {
  const anchored = pattern.endsWith("$");
  const body = (anchored ? pattern.slice(0, -1) : pattern)
    .split(/\*+/)
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join(".*");
  return new RegExp(`^${body}${anchored ? "$" : ""}`).test(path);
}

export function checkRobots(groups: Group[], userAgent: string, path: string): Verdict {
  const agent = agentToken(userAgent);
  const own = groups.filter((g) => agent !== "*" && agent !== "" && g.agents.includes(agent));
  // Hat ein Crawler eine eigene Gruppe, gilt `User-agent: *` für ihn nicht mehr.
  const used = own.length > 0 ? own : groups.filter((g) => g.agents.includes("*"));
  let best: Rule | undefined;
  for (const rule of used.flatMap((g) => g.rules)) {
    if (!matches(rule.pattern, path)) continue;
    const longer = !best || rule.pattern.length > best.pattern.length;
    // Die längste Regel gewinnt; bei gleicher Länge gewinnt Allow.
    if (longer || (rule.pattern.length === best?.pattern.length && rule.allow)) best = rule;
  }
  return {
    allowed: best?.allow ?? true,
    group: own.length > 0 ? "own" : used.length > 0 ? "wildcard" : "none",
    rule: best,
  };
}

// URL.canParse fehlt in Safari 16.
function httpUrl(value: string): URL | null {
  try {
    return /^https?:\/\/\S+$/i.test(value) ? new URL(value) : null;
  } catch {
    return null;
  }
}

export interface VerdictLabels {
  line: string;
  own: string;
  wildcard: string;
  none: string;
  norule: string;
}

/** Eine Zeile Begründung zum Ergebnis; die Seite und ihr Skript zeigen denselben Text. */
export function explainVerdict(verdict: Verdict, labels: VerdictLabels): string {
  if (verdict.group === "none") return labels.none;
  const group = verdict.group === "own" ? labels.own : labels.wildcard;
  const rule = verdict.rule;
  if (!rule) return `${labels.norule} (${group})`;
  return `${labels.line} ${rule.line}: ${rule.allow ? "Allow" : "Disallow"}: ${rule.pattern} (${group})`;
}

/** Aus einer Eingabe wie `https://example.com/a?b=1`, `a` oder `/a` wird der Pfad `/a?b=1`. */
export function toPath(input: string): string {
  const text = input.trim();
  const url = httpUrl(text);
  if (url) return url.pathname + url.search;
  return text.startsWith("/") ? text : `/${text}`;
}

export interface RobotsOptions {
  /** Tokens aus AI_BOTS, die die ganze Website nicht abrufen sollen. */
  blocked: string[];
  /** Pfade, die für alle Crawler gesperrt sind, einer pro Eintrag. */
  disallow: string[];
  /** Sperrt /wp-admin/ und lässt admin-ajax.php offen, wie es WordPress selbst ausliefert. */
  wordpress: boolean;
  sitemap: string;
}

export function buildRobots(options: RobotsOptions): { text: string; skipped: string[] } {
  const known = new Set(AI_BOTS.map((bot) => bot.token));
  const blocked = options.blocked.filter((token) => known.has(token));
  const skipped: string[] = [];
  const paths: string[] = [];
  for (const entry of options.disallow.map((p) => p.trim()).filter(Boolean)) {
    if (/^[/*][^\s#]*$/.test(entry)) paths.push(entry);
    else skipped.push(entry);
  }
  const sitemap = options.sitemap.trim();
  const sitemapOk = httpUrl(sitemap) !== null;
  if (sitemap && !sitemapOk) skipped.push(sitemap);

  const everyone = ["User-agent: *"];
  if (options.wordpress) everyone.push("Disallow: /wp-admin/", "Allow: /wp-admin/admin-ajax.php");
  everyone.push(...paths.map((path) => `Disallow: ${path}`));
  if (everyone.length === 1) everyone.push("Allow: /");

  const blocks = [everyone.join("\n")];
  if (blocked.length > 0) {
    blocks.unshift([...blocked.map((token) => `User-agent: ${token}`), "Disallow: /"].join("\n"));
  }
  if (sitemapOk) blocks.push(`Sitemap: ${sitemap}`);
  return { text: `${blocks.join("\n\n")}\n`, skipped };
}

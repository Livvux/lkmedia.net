/**
 * Prüft und schreibt llms.txt nach der Spezifikation v2.1 (https://llmstxt.org/, Stand und
 * Auslegung: docs/seo/ai-visibility-sources.md). Fehler nur, wo die Spezifikation etwas festlegt.
 */
export type LlmsProblem =
  | "h1" // erste Zeile ist keine H1 mit Namen
  | "h1-extra" // weitere H1
  | "base" // Base URL ist keine absolute http(s)-Adresse
  | "link" // Listeneintrag in einem H2-Abschnitt beginnt nicht mit [Name](URL)
  | "url" // Link ohne gültige URL
  | "summary" // Hinweis: keine Zusammenfassung als Blockzitat direkt nach der H1
  | "notes" // Hinweis: Text nach dem Link ohne ":"
  | "empty"; // Hinweis: H2-Abschnitt ohne Links

export const LLMS_WARNINGS: ReadonlySet<LlmsProblem> = new Set(["summary", "notes", "empty"]);

export interface LlmsLink {
  name: string;
  url: string;
  notes: string;
  line: number;
}

export interface LlmsResult {
  title?: string;
  summary?: string;
  sections: { title: string; line: number; links: LlmsLink[] }[];
  problems: { line: number; code: LlmsProblem }[];
}

const LIST_ITEM = /^(\s*)(?:[-*+]|\d+[.)])\s+(.*)$/;
// URLs dürfen eine Ebene Klammern enthalten, etwa Wikipedia-Adressen.
const LINK = /^\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)(.*)$/;
const FENCE = /^\s*(?:```|~~~)/;

const isHttp = (value: string) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

export function checkLlms(text: string): LlmsResult {
  const result: LlmsResult = { sections: [], problems: [] };
  const problem = (line: number, code: LlmsProblem) => result.problems.push({ line, code });
  // Relative Links lösen sich laut Spezifikation gegen Base URL oder die Adresse der Datei auf.
  let base = "https://example.invalid/";
  let titleLine = 0;
  let summaryState: "expected" | "open" | "done" = "done";
  let fenced = false;
  let started = false;

  for (const [index, raw] of text.replace(/^﻿/, "").split(/\r?\n/).entries()) {
    const n = index + 1;
    const line = raw.trimEnd();
    if (FENCE.test(line)) fenced = !fenced;
    else if (fenced || line.trim() === "") continue;
    const section = result.sections.at(-1);
    const h1 = /^# +(\S.*)$/.exec(line);

    if (!started) {
      started = true;
      if (h1) {
        result.title = h1[1].trim();
        titleLine = n;
        summaryState = "expected";
        continue;
      }
      problem(n, "h1");
    }
    // Zaunzeilen selbst: Inhalt dazwischen überspringt die Schleife schon oben.
    if (FENCE.test(line)) {
      summaryState = closeSummary(summaryState, titleLine, problem);
      continue;
    }

    const quote = /^>\s?(.*)$/.exec(line);
    if (quote && (summaryState === "expected" || summaryState === "open")) {
      result.summary = [result.summary, quote[1].trim()].filter(Boolean).join(" ");
      summaryState = "open";
      continue;
    }
    summaryState = closeSummary(summaryState, titleLine, problem);

    if (h1) {
      problem(n, "h1-extra");
      continue;
    }
    const h2 = /^## +(\S.*)$/.exec(line);
    if (h2) {
      result.sections.push({ title: h2[1].trim(), line: n, links: [] });
      continue;
    }
    if (!section) {
      const baseUrl = /^Base URL:\s*(.*)$/.exec(line);
      if (baseUrl) {
        if (isHttp(baseUrl[1].trim())) base = baseUrl[1].trim();
        else problem(n, "base");
      }
      continue;
    }

    const item = LIST_ITEM.exec(line);
    // Ein kurzer Absatz vor der Liste ist erlaubt; eingerückte Unterpunkte regelt die Spezifikation nicht.
    if (!item || item[1] !== "") continue;
    const link = LINK.exec(item[2]);
    if (!link) {
      problem(n, "link");
      continue;
    }
    const [, name, url, rest] = link;
    let resolved = "";
    try {
      resolved = new URL(url, base).href;
    } catch {
      problem(n, "url");
      continue;
    }
    if (!isHttp(resolved) && !url.startsWith("mailto:")) problem(n, "url");
    const after = rest.trim();
    if (after !== "" && !after.startsWith(":")) problem(n, "notes");
    section.links.push({ name: name.trim(), url, notes: after.replace(/^:\s*/, ""), line: n });
  }

  closeSummary(summaryState, titleLine, problem);
  if (!started) problem(1, "h1");
  for (const section of result.sections)
    if (section.links.length === 0) problem(section.line, "empty");
  result.problems.sort((a, b) => a.line - b.line);
  return result;
}

function closeSummary(
  state: "expected" | "open" | "done",
  titleLine: number,
  problem: (line: number, code: LlmsProblem) => void,
): "done" {
  if (state === "expected") problem(titleLine, "summary");
  return "done";
}

export interface LlmsInput {
  name: string;
  summary: string;
  details: string;
  /** Eine Zeile je Link: `Titel | URL | Notiz`; `## Name` beginnt einen Abschnitt. */
  links: string;
  /** Abschnitt für Links vor der ersten `## `-Zeile. */
  section: string;
}

const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

/** `skipped`: Link-Zeilen ohne http(s)-URL; `dropped`: H1/H2-Zeilen aus den Angaben (je 1-basiert). */
export function buildLlms(input: LlmsInput): {
  text: string;
  skipped: number[];
  dropped: number[];
} {
  const skipped: number[] = [];
  const dropped: number[] = [];
  const blocks = [`# ${oneLine(input.name)}`];
  if (oneLine(input.summary)) blocks.push(`> ${oneLine(input.summary)}`);

  // H1 und H2 sind in den Details reserviert; solche Zeilen würden die Struktur brechen.
  const details = input.details
    .split(/\r?\n/)
    .filter((line, index) => {
      const reserved = /^#{1,2}(?:\s|$)/.test(line.trim());
      if (reserved) dropped.push(index + 1);
      return !reserved;
    })
    .join("\n")
    .trim();
  if (details) blocks.push(details);

  const sections: { title: string; items: string[] }[] = [];
  for (const [index, raw] of input.links.split(/\r?\n/).entries()) {
    const line = raw.trim();
    if (line === "") continue;
    const heading = /^##\s+(.+)$/.exec(line);
    if (heading) {
      sections.push({ title: oneLine(heading[1]), items: [] });
      continue;
    }
    const parts = line.split("|").map((part) => oneLine(part));
    const [title, url = parts[0], ...notes] = parts;
    if (!isHttp(url)) {
      skipped.push(index + 1);
      continue;
    }
    // Klammern würden den Markdown-Link beenden, eckige Klammern den Namen.
    const href = new URL(url).href.replaceAll("(", "%28").replaceAll(")", "%29");
    const name = title.replace(/[[\]]/g, "") || href;
    const note = notes.filter(Boolean).join(" | ");
    if (sections.length === 0) sections.push({ title: oneLine(input.section), items: [] });
    sections[sections.length - 1].items.push(`- [${name}](${href})${note ? `: ${note}` : ""}`);
  }
  for (const section of sections) blocks.push([`## ${section.title}`, ...section.items].join("\n"));
  return { text: `${blocks.join("\n\n")}\n`, skipped, dropped };
}

export interface LlmsUi {
  /** Platzhalter: {sections}, {links}, {warnings}, {errors} */
  valid: string;
  invalid: string;
  line: string;
  codes: Record<LlmsProblem, string>;
}

/** Gemeinsame Ausgabe für das Beispiel beim Build und die Prüfung im Browser. */
export function describeLlms(
  result: LlmsResult,
  ui: LlmsUi,
): { ok: boolean; summary: string; lines: string[] } {
  const warnings = result.problems.filter((p) => LLMS_WARNINGS.has(p.code)).length;
  const errors = result.problems.length - warnings;
  const counts: Record<string, number> = {
    sections: result.sections.length,
    links: result.sections.reduce((sum, section) => sum + section.links.length, 0),
    warnings,
    errors,
  };
  const fill = (template: string) =>
    template.replace(/\{(\w+)\}/g, (_, key) => String(counts[key]));
  return {
    ok: errors === 0,
    summary: fill(errors === 0 ? ui.valid : ui.invalid),
    lines: result.problems.map(
      (p) => `${ui.line.replace("{line}", String(p.line))} ${ui.codes[p.code]}`,
    ),
  };
}

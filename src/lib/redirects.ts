import { englishPaths } from "./i18n";

export const exactRedirects: Record<string, string> = {
  "/impressum": "/imprint",
  "/impressum/": "/imprint",
  "/webdesign-fahrschulen": "/fahrschule-webdesign",
  "/webdesign-fahrschulen/": "/fahrschule-webdesign",
  "/webdesign-fuer-fahrschulen": "/fahrschule-webdesign",
  "/seo/hochwertige-seo-artikel-schreiben-so-gehts": "/blog/seo-texte-schreiben/",
  "/online-marketing-fahrschulen": "/marketing-ideen-fahrschule/",
  "/online-marketing-fahrschulen/": "/marketing-ideen-fahrschule/",
  "/blog/marketing-ideen-fahrschule": "/marketing-ideen-fahrschule/",
  "/blog/marketing-ideen-fahrschule/": "/marketing-ideen-fahrschule/",
  "/blog/digital-marketing-fahrschulen": "/marketing-ideen-fahrschule/",
  "/blog/digital-marketing-fahrschulen/": "/marketing-ideen-fahrschule/",
};

/**
 * Keep backlinks and indexed legacy /en/ URLs functional: they redirect to the German equivalent.
 * Real English pages (an `en` path in `routes`, src/lib/i18n.ts) are served and never redirected.
 */
export function englishRedirectPath(path: string): string | null {
  const normalized = path.replace(/\/+$/, "") || "/";
  if (normalized !== "/en" && !normalized.startsWith("/en/")) return null;
  if (englishPaths.has(normalized)) return null;

  const localPath = normalized.slice(3) || "/";
  const aliases: Record<string, string> = {
    "/about": "/ueber",
    "/help": "/help",
    "/phone-privacy": "/phone-privacy",
    "/leistungen": "/leistungen",
    "/anwaelte": "/anwaelte",
    "/luxus-immobilien": "/luxus-immobilien",
    "/blog": "/blog",
    "/cases": "/cases",
    "/rss.xml": "/rss.xml",
  };
  const target = aliases[localPath] ?? localPath;
  return target === "/" || !path.endsWith("/") ? target : `${target}/`;
}

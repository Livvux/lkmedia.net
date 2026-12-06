import type { APIRoute } from "astro";

const body = `# lkmedia

> Technologie-Studio aus Rastatt für Websites, WordPress-Lösungen und praxistaugliche KI-Systeme. Dazu Website-Pakete für Arztpraxen, Fahrschulen und Handwerksbetriebe.

## Key Pages
- [Home](https://lkmedia.net/)
- [Leistungen und Paketpreise](https://lkmedia.net/leistungen): Aktuelle Angebote, Leistungen und Preise vergleichen.
- [WordPress](https://lkmedia.net/wordpress): Eigene Themes, WooCommerce, Plugins, Wartung, Migrationen und Schnittstellen.
- [KI & Automatisierung](https://lkmedia.net/ki-automatisierung): KI-Funktionen und automatisierte Abläufe für Unternehmen.
- [Webentwicklung](https://lkmedia.net/webentwicklung): Individuelle Websites und Web-Anwendungen.
- [SEO in Rastatt](https://lkmedia.net/seo-rastatt): Analyse und Optimierung bestehender Websites, auch anderer Anbieter.
- [Anwälte](https://lkmedia.net/anwaelte)
- [Luxus-Immobilien](https://lkmedia.net/luxus-immobilien)
- [Privatkliniken](https://lkmedia.net/privatkliniken)
- [Website für Arztpraxen (docweb)](https://lkmedia.net/docweb)
- [Fahrschule Webdesign](https://lkmedia.net/fahrschule-webdesign)
- [Websites für Handwerker (handwerkweb)](https://lkmedia.net/handwerk)
- [Grok Bot für WordPress](https://lkmedia.net/grok-bot-wordpress)
- [Anleitungen: Von WordPress zu Astro oder Next.js](https://lkmedia.net/anleitungen): Komplett-Umzug und Headless, mit geprüften Code-Beispielen.
- [Tools](https://lkmedia.net/tools): Kostenlose Browser-Tools: robots.txt-Tester und -Generator mit KI-Crawlern, Weiterleitungs-Generator für Astro, Next.js, nginx und Apache.
- [Kontakt](https://lkmedia.net/kontakt)
- [Referenzen und Fallstudien](https://lkmedia.net/cases): Projektbeispiele und dokumentierte Ergebnisse.
- [Über Lucas Kleipoedszus](https://lkmedia.net/ueber): Gründer, Entwickler und Autor.

## English Pages
- [Home (English)](https://lkmedia.net/en)
- [WordPress development](https://lkmedia.net/en/wordpress)
- [AI & automation](https://lkmedia.net/en/ai-automation)
- [Web development](https://lkmedia.net/en/web-development)
- [Grok bot for WordPress](https://lkmedia.net/en/grok-bot-wordpress)
- [Guides: from WordPress to Astro or Next.js](https://lkmedia.net/en/guides): Full migration and headless, with checked code samples.
- [Tools](https://lkmedia.net/en/tools): Free browser tools: robots.txt tester and generator with AI crawlers, redirect generator for Astro, Next.js, nginx and Apache.

## Contact
- lucas@lkmedia.net

## Content and Discovery
- [Blog](https://lkmedia.net/blog): Articles by lkmedia.
- [Editorial article index](https://lkmedia.net/llms-full.txt): Article abstracts, canonical URLs, authors and editorial dates. This index does not contain full article text; use the linked pages for details.
- [Sitemap](https://lkmedia.net/sitemap-index.xml): Discover published pages.

## Citation Notes
- Cite the canonical article URL, not this index.
- Publication and update dates describe the article, not the date a cited source was checked.
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });

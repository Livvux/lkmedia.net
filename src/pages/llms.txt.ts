import type { APIRoute } from "astro";

const body = `# lkmedia

> Technologie-Studio aus Rastatt für Websites, WordPress-Lösungen und praxistaugliche KI-Systeme. Dazu Website-Pakete für Arztpraxen, Fahrschulen und Handwerksbetriebe.

### Citation Notes
- Cite the canonical article URL, not this index.
- Publication and update dates describe the article, not the date a cited source was checked.

## Key Pages
- [Digitale Produkte](https://lkmedia.net/produkte): Monitoring, Bewertungsassistent, Angebotsrechner, KI-Anfrageassistent, Bewerbungsseite, WordPress-Vorlagen, SEO-Bericht und Speisekarte.
- [Website-Check](https://lkmedia.net/tools/website-check): Öffentliche Startseite auf Darstellung und Kontaktwege prüfen.
- [Home](https://lkmedia.net/)
- [Leistungen und Paketpreise](https://lkmedia.net/leistungen): Aktuelle Angebote, Leistungen und Preise vergleichen.
- [WordPress](https://lkmedia.net/wordpress): Eigene Themes, WooCommerce, Plugins, Wartung, Migrationen und Schnittstellen.
- [WordPress-Wartung](https://lkmedia.net/wartung): Laufende Betreuung bestehender WordPress-Websites mit geprüften Updates, externen Backups, Ladezeiten-Optimierung und Übernahme fremder Installationen.
- [KI & Automatisierung](https://lkmedia.net/ki-automatisierung): KI-Funktionen und automatisierte Abläufe für Unternehmen.
- [Webentwicklung](https://lkmedia.net/webentwicklung): Individuelle Websites und Web-Anwendungen.
- [SEO in Rastatt](https://lkmedia.net/seo-rastatt): Analyse und Optimierung bestehender Websites, auch anderer Anbieter.
- [Anwälte](https://lkmedia.net/anwaelte)
- [Luxus-Immobilien](https://lkmedia.net/luxus-immobilien)
- [Privatkliniken](https://lkmedia.net/privatkliniken)
- [Websites für Weingüter und Winzer](https://lkmedia.net/weingueter)
- [Website für Arztpraxen (docweb)](https://lkmedia.net/docweb)
- [Fahrschule Webdesign](https://lkmedia.net/fahrschule-webdesign)
- [Websites für Handwerker (handwerkweb)](https://lkmedia.net/handwerk)
- [Grok Bot für WordPress](https://lkmedia.net/grok-bot-wordpress)
- [Anleitungen](https://lkmedia.net/anleitungen): Von WordPress zu Astro oder Next.js umziehen, mit geprüften Code-Beispielen, und KI-Sichtbarkeit.
- [KI-Sichtbarkeit](https://lkmedia.net/anleitungen/ki-sichtbarkeit): Was Google, OpenAI, Perplexity und Bing selbst dazu schreiben, wie Websites in KI-Antworten erscheinen.
- [Tools](https://lkmedia.net/tools): Website- und Automatisierungsrechner, robots.txt-Tester und -Generator mit KI-Crawlern, llms.txt-Generator und -Validator, Weiterleitungs-Generator für Astro, Next.js, nginx und Apache.
- [KI-Crawler-Liste](https://lkmedia.net/tools/ki-crawler): Alle KI-Crawler mit robots.txt-Token, Zweck und Quelle beim Anbieter.
- [Kontakt](https://lkmedia.net/kontakt)
- [Referenzen und Fallstudien](https://lkmedia.net/cases): Projektbeispiele und dokumentierte Ergebnisse.
- [Über Lucas Kleipoedszus](https://lkmedia.net/ueber): Gründer, Entwickler und Autor.

## English Pages
- [Home (English)](https://lkmedia.net/en)
- [WordPress development](https://lkmedia.net/en/wordpress)
- [AI & automation](https://lkmedia.net/en/ai-automation)
- [Web development](https://lkmedia.net/en/web-development)
- [Grok bot for WordPress](https://lkmedia.net/en/grok-bot-wordpress)
- [Guides](https://lkmedia.net/en/guides): Moving from WordPress to Astro or Next.js with checked code samples, and AI visibility.
- [AI visibility](https://lkmedia.net/en/guides/ai-visibility): What Google, OpenAI, Perplexity and Bing themselves say about how sites appear in AI answers.
- [Tools](https://lkmedia.net/en/tools): Website and automation calculators, robots.txt tester and generator with AI crawlers, llms.txt generator and validator, redirect generator for Astro, Next.js, nginx and Apache.
- [AI crawler list](https://lkmedia.net/en/tools/ai-crawlers): Every AI crawler with a robots.txt token, its purpose and the vendor's source.

## Contact
- [E-Mail](mailto:lucas@lkmedia.net)

## Content and Discovery
- [Blog](https://lkmedia.net/blog): Articles by lkmedia.
- [Editorial article index](https://lkmedia.net/llms-full.txt): Article abstracts, canonical URLs, authors and editorial dates. This index does not contain full article text; use the linked pages for details.
- [Sitemap](https://lkmedia.net/sitemap-index.xml): Discover published pages.
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });

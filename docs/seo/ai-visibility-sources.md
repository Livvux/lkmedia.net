# KI-Sichtbarkeit und llms.txt: Quellen und Prüfstand

Stand: 06.12.2026. Betrifft die Anleitung `/anleitungen/ki-sichtbarkeit` und `/en/guides/ai-visibility` (`src/content/guides/*/`), den llms.txt-Generator und -Validator (`src/lib/tools/llms.ts`, `src/components/tools/LlmsTxt.astro`) und die eigene `/llms.txt`. Alle Seiten am 06.12.2026 abgerufen; Aussagen sinngemäß, kurze Zitate wörtlich.

## Google

| Aussage in der Anleitung | Quelle |
|---|---|
| Für AI Overviews und AI Mode muss eine Seite indexiert sein und mit Snippet erscheinen dürfen. | https://developers.google.com/search/docs/appearance/ai-features |
| Keine neuen maschinenlesbaren Dateien, KI-Textdateien, kein Markup oder Markdown nötig; „Google Search itself doesn't use them“; weder Vorteil noch Nachteil. | wie oben, Abschnitt „LLMS.txt files and other 'special' markup“ |
| Grundsätze der Suche gelten weiter: einzigartige, nicht austauschbare Inhalte, Abrufbarkeit, Seitenerfahrung, aktuelle Angaben; Merchant Center und Unternehmensprofil. | wie oben |
| Search-Console-Einstellung „Search generative AI“: einschließen (Standard), ausschließen, vom Elternprofil erben; betrifft AI Overviews, AI Mode, KI-Funktionen in Discover; kein Einfluss auf Training; seit 31.08.2026 für alle Websites. | https://support.google.com/webmasters/answer/16908024 |
| Bericht zur Leistung in generativer KI: Klicks, Impressionen, CTR für AI Overviews und AI Mode; Seiten, Länder, Daten, Geräte; ohne Gemini-App und Search Labs; seit 31.08.2026 für alle Properties. | https://support.google.com/webmasters/answer/16984139 |
| `nosnippet` und `max-snippet` verhindern die direkte Nutzung als Eingabe für AI Overviews und AI Mode; `data-nosnippet` schließt Passagen aus; `noindex` entfernt aus der Suche samt KI-Funktionen; `Google-Extended` begrenzt Training und Grounding, ohne Einfluss auf die Aufnahme in die Suche. | https://developers.google.com/search/docs/fundamentals/gen-ai-controls |

## OpenAI, Perplexity, Anthropic

| Aussage | Quelle |
|---|---|
| Websites, die OAI-SearchBot sperren, erscheinen nicht in Antworten der ChatGPT-Suche, aber womöglich als Navigationslinks; OAI-SearchBot erlauben und veröffentlichte IP-Bereiche zulassen; etwa 24 Stunden bis zur Wirkung. | https://developers.openai.com/api/docs/bots |
| Host oder CDN müssen den Verkehr aus den IP-Bereichen zulassen; Platzierung nicht garantiert; ChatGPT-Suche arbeitet teils mit anderen Suchanbietern und schreibt die Anfrage dafür um, genannt nur über Datenschutz-Links (u. a. Microsoft). | https://help.openai.com/en/articles/9237897-chatgpt-search |
| PerplexityBot zeigt und verlinkt Websites in Perplexity, nicht für Training; erlauben und IP-Bereiche zulassen; bis zu 24 Stunden; Perplexity-User übergeht robots.txt in der Regel. | https://docs.perplexity.ai/guides/bots |
| Claude-SearchBot: Sperre verhindert die Indexierung für die Suche. | https://support.claude.com/en/articles/8896518 (siehe `tools-sources.md`) |

## Bing

| Aussage | Quelle |
|---|---|
| Vollständige Sitemap mit korrektem `lastmod`, Verweis in robots.txt, IndexNow; kein Werkzeug garantiert, wann oder wie Inhalte in KI-Antworten erscheinen. (31.07.2025) | https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/ |
| AI Performance in Bing Webmaster Tools: Zitate in Microsoft Copilot, KI-Zusammenfassungen bei Bing und ausgewählten Partnern; Total Citations, Average Cited Pages, Grounding Queries. (10.02.2026, öffentliche Vorschau) | https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/ |

Nicht abrufbar: die Bing Webmaster Guidelines (Seite lädt ohne Inhalt).

## llms.txt-Spezifikation v2.1

Quelle: https://llmstxt.org/ (Jeremy Howard, als offener Vorschlag bezeichnet). Umgesetzt im Validator:

- Optionale BOM, dann H1 mit Namen: einzige Pflicht. Fehlt sie oder gibt es eine zweite, ist das ein Fehler.
- Blockzitat mit Kurzbeschreibung direkt nach der H1: nicht als Pflicht formuliert, deshalb nur Hinweis.
- Optionale Zeile `Base URL:`; relative Links lösen sich gegen sie oder die Adresse der Datei auf. Keine absolute http(s)-URL → Fehler.
- Details zwischen Kopf und erster H2: Absätze, Listen, Code, H3 und tiefer; H1 und H2 sind reserviert. Der Generator verwirft deshalb H1/H2-Zeilen in den Details.
- H2-Abschnitte mit optionalem Absatz und einer Liste; jeder Eintrag beginnt mit `[Name](URL)`, optional `:` und Notiz. Eintrag ohne Link oder mit unbrauchbarer URL → Fehler; Text ohne Doppelpunkt und leere Abschnitte → Hinweis.

Eigene Auslegung, nicht in der Spezifikation: `mailto:`-Links gelten als gültig (für Kontaktzeilen); Inhalt in Code-Zäunen wird übersprungen; H3 innerhalb von H2-Abschnitten wird nicht bewertet, weil die Spezifikation dazu schweigt. Einen besonderen Abschnitt „Optional“ definiert v2.1 nicht; frühere Fassungen taten das, der Validator behandelt ihn wie jeden anderen.

Aussagen über Leser der Datei: Die Spezifikation nennt keinen KI-Anbieter, der llms.txt liest; sie nennt OpenAI, Anthropic und Gemini als Herausgeber eigener llms.txt-Dateien für ihre Entwickler-Dokumentation. Die oben geprüften Seiten von OpenAI, Perplexity und Bing erwähnen die Datei nicht.

## Wieder prüfen

- Halbjährlich oder bei Änderungen an Googles KI-Funktionen: alle Google-Zeilen, besonders Search-Console-Einstellung und Bericht.
- Wenn llmstxt.org eine neue Version veröffentlicht: Validator-Regeln und die Tests in `tests/unit/tools-llms.test.ts`.
- 28 Tage nach Veröffentlichung: Impressionen und Klicks der drei neuen Seiten je Sprache in der Search Console.

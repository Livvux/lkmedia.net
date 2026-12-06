# Tools: Quellen und Prüfstand

Stand: 06.12.2026. Betrifft `/tools/*` und `/en/tools/*` (`src/lib/tools/`, `src/components/tools/`). Die Aussagen der Anbieter sind hier sinngemäß wiedergegeben; die Tools zitieren nicht wörtlich.

## Warum diese drei Tools

Suchvolumen pro Monat laut OpenSEO/DataForSEO am 06.12.2026 (Deutschland / USA), keine Prognose für lkmedia.net:

| Suchanfrage | DE | US |
|---|---|---|
| robots.txt tester / checker | 720 | 1.300 |
| robots.txt generator | 320 | 480 |
| redirect generator, htaccess redirect generator | 10–20 | 10–30 |
| local business schema generator | 10 | 110 |

Der LocalBusiness-Generator wurde deshalb nicht gebaut. Der Weiterleitungs-Generator hat wenig Suchnachfrage und existiert wegen der Migrations-Anleitungen, die auf ihn verlinken.

Zweiter Durchgang am 06.12.2026 (gleiche Quelle, DE / US):

| Suchanfrage | DE | US |
|---|---|---|
| llms.txt | – | 3.600 |
| llms.txt generator | 170 | 390 |
| llms.txt validator | – | 210 |
| ki crawler / ai crawlers | 140 | 210 |
| gptbot | 170 | 480 |
| claudebot | 1.000 | 8.100 |
| geo optimierung / generative engine optimization | 1.000 | 4.400 |
| ki sichtbarkeit | 210 | – |
| serp snippet generator | 480 | 10 |
| faq schema generator | 30 | 390 |

„–“ heißt: kein Wert geliefert, nicht null. Die Treffer zu „claudebot“ in den USA handeln überwiegend von einem gleichnamigen Agenten-Projekt; die Zahl taugt nicht als Erwartung für die Crawler-Liste. Gebaut: KI-Crawler-Liste, llms.txt-Generator und -Validator, Anleitung KI-Sichtbarkeit (Quellen: `ai-visibility-sources.md`). Nicht gebaut: Snippet-Vorschau (Googles Kürzungsgrenzen sind nicht dokumentiert) und Schema-Generatoren (in DE kaum Nachfrage, FAQ-Rich-Results stark eingeschränkt).

## KI-Crawler (`src/lib/tools/ai-bots.ts`)

Aufgenommen ist nur, was der Anbieter auf seiner eigenen Seite als Token dokumentiert. Am 06.12.2026 wurde jede der neun Quellseiten abgerufen (Meta im Browser, weil die Seite `curl` mit 400 abweist) und jedes der 20 Tokens dort wörtlich gefunden. `honors: false` heißt: Der Anbieter schreibt selbst, dass der Abruf robots.txt übergehen kann.

| Token | Art | Quelle | Aussage des Anbieters |
|---|---|---|---|
| GPTBot | Training | https://developers.openai.com/api/docs/bots | Sperre heißt: nicht für das Training generativer Modelle nutzen. |
| OAI-SearchBot | Suche | wie oben | Ausgesperrte Websites erscheinen nicht in den Antworten der ChatGPT-Suche. |
| ChatGPT-User | Nutzerabruf | wie oben | Vom Nutzer ausgelöst; robots.txt-Regeln gelten womöglich nicht. |
| ClaudeBot | Training | https://support.claude.com/en/articles/8896518 | Sperre schließt künftige Inhalte vom Training aus. |
| Claude-SearchBot | Suche | wie oben | Sperre verhindert die Indexierung für die Suche. |
| Claude-User | Nutzerabruf | wie oben | Sperre verhindert den Abruf auf Nutzeranfrage. |
| PerplexityBot | Suche | https://docs.perplexity.ai/guides/bots | Nicht für das Training von Foundation-Modellen. |
| Perplexity-User | Nutzerabruf | wie oben | Übergeht robots.txt in der Regel. |
| Google-Extended | Training | https://developers.google.com/crawling/docs/google-extended | Kein eigener User-Agent; steuert Training und Grounding außerhalb der Suche; kein Einfluss auf die Google-Suche. |
| Applebot-Extended | Training | https://support.apple.com/en-us/119829 | Crawlt nicht; reines Steuer-Token, Applebot crawlt weiter. |
| CCBot | Training | https://commoncrawl.org/ccbot | Offener Datensatz; per Name sperrbar. Andere geben sich fälschlich als CCBot aus. |
| meta-externalagent | Training | https://developers.facebook.com/docs/sharing/webmasters/web-crawlers | Training von KI-Modellen oder Indexierung für Produkte. |
| meta-webindexer | Suche | wie oben | Zitate und Links in Metas KI-Produkten. |
| meta-externalfetcher | Nutzerabruf | wie oben | Kann robots.txt übergehen. |
| Amazonbot | Training | https://developer.amazon.com/amazonbot | Kann für das Training von Amazon-Modellen genutzt werden. |
| Amzn-SearchBot | Suche | wie oben | Nicht für das Training generativer Modelle. |
| Amzn-User | Nutzerabruf | wie oben | Folgt womöglich nicht allen Anweisungen. |
| MistralAI-Training | Training | https://docs.mistral.ai/robots | Per robots.txt sperrbar. |
| MistralAI-User | Nutzerabruf | wie oben | robots.txt regelt, welche Websites auf Nutzeranfrage abgerufen werden. |
| DuckAssistBot | Suche | https://duckduckgo.com/duckduckgo-help-pages/results/duckassistbot | Abruf für KI-Antworten; Sperre ohne Einfluss auf das organische Ranking. |

Bewusst nicht aufgenommen:

- **Bytespider (ByteDance), xAI:** keine lesbare Anbieter-Dokumentation mit Token gefunden. Die Toutiao-Seite lädt nur per JavaScript.
- **Cohere:** https://docs.cohere.com/docs/cohere-web-crawlers nennt keine Crawler.
- **MistralAI-Index, OAI-AdsBot:** dokumentiert, aber ohne Aussage zu robots.txt.
- **Google-GeminiNotebook, Google-Agent, GoogleOther, Google-CloudVertexBot, facebookexternalhit, meta-externalads:** kein KI-Training oder keine KI-Suche, oder Abrufe, die robots.txt laut Google ohnehin übergehen.
- **Bing `__usage_ai-training`:** laut Bing-Blog erst ab 01.02.2027 wirksam; beim nächsten Durchgang prüfen.

Die Auswertung selbst folgt RFC 9309 (https://www.rfc-editor.org/rfc/rfc9309): eigene Gruppe vor `*`, längste Regel gewinnt, bei Gleichstand Allow, `*` und `$` als Platzhalter. Nicht umgesetzt: Angleichen von %-Kodierung und die Rückfall-Regeln einzelner Anbieter (Applebot folgt ohne eigene Gruppe den Googlebot-Regeln).

Nicht am 06.12.2026 nachgeprüft, sondern aus dem Verhalten von WordPress Core (`do_robots()`): die virtuelle robots.txt ohne echte Datei und ihre Standardregeln für `/wp-admin/`.

## Weiterleitungen (`src/lib/tools/redirects.ts`)

| Ziel | Ausgabe | Quelle | Belegt |
|---|---|---|---|
| Astro | `'/alt': '/neu'` in `redirects` | https://docs.astro.build/en/reference/configuration-reference/#redirects | GET wird mit 301 beantwortet; statisch ohne Adapter nur Meta-Refresh ohne Statuscode; externe Ziele seit 5.2.0; `/a/` und `/a` zugleich als Schlüssel nicht unterstützt. |
| Next.js | `{ source, destination, permanent: true }` | https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects | 308; `source` ist ein Muster, `( ) { } : * + ?` sind Sonderzeichen; Vergleich ohne Groß-/Kleinschreibung; Query nur über `has`. |
| Next.js | Quelle ohne Schrägstrich am Ende | https://nextjs.org/docs/app/api-reference/config/next-config-js/trailingSlash | `/about/` wird standardmäßig auf `/about` umgeleitet. |
| nginx | `location = /alt { return 301 /neu; }` | https://nginx.org/en/docs/http/ngx_http_core_module.html#location, https://nginx.org/en/docs/http/ngx_http_rewrite_module.html#return | `=` vergleicht exakt gegen die normalisierte, dekodierte URI; Schrägstrich am Ende zählt; `return` nimmt eine URL für 301, 302, 303, 307, 308. |
| Apache | `RedirectMatch 301 "^/alt/?$" "/neu"` | https://httpd.apache.org/docs/current/mod/mod_alias.html | `Redirect` trifft auch Unterpfade; `RedirectMatch` vergleicht einen regulären Ausdruck gegen den URL-Pfad. Das Muster `^…/?$` ist unseres, kein Beispiel aus der Doku. |

Nicht belegt und deshalb vom Generator abgelehnt statt geschrieben: Pfade mit Leerzeichen, Sonderzeichen oder %-Kodierung (Quoting in nginx `location =`, Maskierung in Astro-Schlüsseln), Query-Strings in Quelle oder Ziel, Ports im Ziel. Ob nginx bei `return 301 /neu` den Query-String der Anfrage anhängt, sagt die Doku nicht.

## Wieder prüfen

- Wenn ein Anbieter seine Crawler-Seite ändert, spätestens halbjährlich: Tabelle durchgehen, die Aussagen in `note` (de/en) abgleichen, `AI_BOTS_CHECKED` setzen. Das Datum steht sichtbar auf beiden robots.txt-Seiten und der KI-Crawler-Liste.
- Bei neuen Hauptversionen von Astro und Next.js: die beiden Redirect-Abschnitte.
- 28 Tage nach Veröffentlichung: Impressionen und Klicks der vier Seiten je Sprache in der Search Console, getrennt von `meow.lkmedia.net` (siehe `measurement.md`).

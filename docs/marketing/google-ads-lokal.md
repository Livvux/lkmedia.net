# Google Ads: lokaler Test

Stand: 12.12.2026. Verantwortlich: Lucas. Status: vorbereitet, nicht gestartet. Start und Budget brauchen Lucas' ausdrückliches Ja.

## Warum

Search Console 12.09.–10.12.2026: 39 Klicks auf lkmedia.net ohne `meow.lkmedia.net`. Für `seo agentur rastatt` und `webdesign rastatt` steht lkmedia.net am 12.12. nicht unter den ersten 30 organischen Treffern; sichtbar ist nur das Unternehmensprofil. Anzeigen sind der einzige Weg, diese Suchen in Tagen statt Monaten zu erreichen.

Suchvolumen und Klickpreise sind Schätzwerte aus DataForSEO vom 12.12.2026, keine Messung.

| Suchbegriff | Suchen/Monat | Klickpreis |
|---|---:|---:|
| webdesign rastatt | 40 | 6,41 € |
| webdesigner rastatt | 40 | 6,41 € |
| webdesign baden-baden | 40 | 4,20 € |
| seo agentur rastatt | 20 | unbekannt |
| seo rastatt | 10 | unbekannt |

## Einstellungen

- Kampagnentyp: Suche. Kein Displaynetzwerk, keine Suchnetzwerk-Partner.
- Standort: Rastatt plus 25 km, nur „Präsenz: Nutzer an diesem Standort“. Sprache: Deutsch.
- Gebotsstrategie: Klicks maximieren mit Höchstgebot 8 €. Tagesbudget 5 € (höchstens rund 150 € im Monat).
- Laufzeit: 28 Tage, danach auswerten und entscheiden.
- Ausschließende Begriffe: kostenlos, selber, selbst, baukasten, wix, jimdo, job, jobs, ausbildung, praktikum, gehalt, kurs, schulung, vorlage, template, werbetechnik, druck.

## Anzeigengruppen

Individuelle Website-Projekte beginnen laut Kontaktseite bei 25.000 €. Allgemeine Webdesign-Suchen führen deshalb auf die Pakete (`/leistungen`), nicht auf die Startseite. Die Paketpreise stehen in `src/lib/docweb.ts`, `handwerkweb.ts` und `fahrschulweb.ts`, der Wartungspreis in `src/lib/service-pages/maintenance.ts`. Vor dem Start mit den Anzeigentexten abgleichen.

### SEO Rastatt

Zielseite: `https://lkmedia.net/seo-rastatt?utm_source=google&utm_medium=cpc&utm_campaign=lokal`

Suchbegriffe (Wortgruppe): `"seo agentur rastatt"`, `"seo rastatt"`, `"suchmaschinenoptimierung rastatt"`, `"seo beratung rastatt"`, `"local seo rastatt"`

Anzeigentitel (max. 30 Zeichen):
- SEO aus Rastatt
- SEO-Analyse zum Festpreis
- Kostenloses Erstgespräch
- Ein fester Ansprechpartner
- Für bestehende Websites
- lkmedia Rastatt

Beschreibungen (max. 90 Zeichen):
- Lucas prüft Suchdaten, Inhalte und Technik Ihrer Website und setzt Vereinbartes direkt um.
- 15 Minuten kostenloses Erstgespräch. Analyse zum Festpreis, Umsetzung als eigenes Angebot.

### Website-Pakete Rastatt

Zielseite: `https://lkmedia.net/leistungen?utm_source=google&utm_medium=cpc&utm_campaign=lokal`

Suchbegriffe (Wortgruppe): `"webdesign rastatt"`, `"webdesigner rastatt"`, `"website erstellen lassen rastatt"`, `"homepage erstellen lassen rastatt"`, `"webdesign baden-baden"`

Anzeigentitel (max. 30 Zeichen):
- Webdesign aus Rastatt
- Website-Pakete ab 1.490 €
- Praxis, Handwerk, Fahrschule
- Ein fester Ansprechpartner
- Preise stehen online
- lkmedia Rastatt

Beschreibungen (max. 90 Zeichen):
- Website-Pakete für Arztpraxen, Handwerksbetriebe und Fahrschulen. Alle Preise online.
- Einrichtung plus monatliche Betreuung, zwölf Monate Mindestlaufzeit. Beispiele online.

### WordPress-Wartung Region

Zielseite: `https://lkmedia.net/wartung?utm_source=google&utm_medium=cpc&utm_campaign=lokal`

Suchbegriffe (Wortgruppe): `"wordpress wartung rastatt"`, `"wordpress wartung karlsruhe"`, `"wordpress betreuung karlsruhe"`, `"wordpress agentur rastatt"`, `"wordpress hilfe karlsruhe"`

Anzeigentitel (max. 30 Zeichen):
- WordPress-Wartung ab 90 €
- Wartungsvertrag ab 90 €/Monat
- Geprüfte Updates & Backups
- Auch fremde Websites
- Kostenloser Technik-Check
- lkmedia Rastatt

Beschreibungen (max. 90 Zeichen):
- Geprüfte Updates, externe Backups, ein fester Kontakt. Ab 90 € im Monat zzgl. USt.
- Auch Websites anderer Agenturen. Erst Technik-Check, dann schriftliches Angebot.

## Auswertung nach 28 Tagen

- Google Ads: Klicks, Kosten und der Bericht zu Suchbegriffen. Unpassende Begriffe ausschließen.
- Plausible: Besuche mit `utm_campaign=lokal` je Zielseite.
- Anfragen: Mails mit `Angebotsseite` `/seo-rastatt`, `/leistungen` oder `/wartung` im Testzeitraum zählen. Die Zuordnung zur Anzeige ist nicht lückenlos (siehe `docs/seo/measurement.md`).
- Weiterführen nur, wenn mindestens eine passende Anfrage entstanden ist.

## Offen vor dem Start

- Ein aktives Google-Ads-Konto. Am 12.12.2026 zeigt die Kontoauswahl ein geschlossenes Konto und zwei Verwaltungskonten „lkmedia“. Ob darunter ein aktives Werbekonto liegt, ist nicht geprüft.
- Conversion-Messung in Google Ads ist nicht eingerichtet. Der Test wertet Anfragen von Hand aus.

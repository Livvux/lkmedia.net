# Fahrschulen: Ausgangswerte und 28-Tage-Messplan

Stand 18.12.2026 · Entwurf im Branch `draft/fahrschule-erstgespraech-hero`, nicht veröffentlicht.

Qualifiziert heißt hier: Eine Fahrschule fragt mit einem konkreten Website-Bedarf an. Zusätzlich zählen gebuchte Erstgespräche.

## Search Console

Property `sc-domain:lkmedia.net`, Typ Web, `dataState=final`. Letzter vollständiger Tag: 16.12.2026.

- Aktuell: 18.09.–16.12.2026 (90 Tage)
- Davor: 20.06.–17.09.2026 (90 Tage)

### Seitensummen (Filter `page equals`)

| URL | Klicks aktuell | Impressionen aktuell | Ø Position aktuell | Klicks davor | Impressionen davor | Ø Position davor |
|---|---:|---:|---:|---:|---:|---:|
| `/fahrschule-webdesign` | 0 | 111 | 58,0 | – | – | – |
| `/cases/patricks-fahrschule` | 0 | 11 | 12,2 | 0 | 1 | 6,0 |
| Zum Vergleich: `/blog/fahrschul-website-kosten-funktionen/` | 0 | 74 | 30,1 | – | – | – |

`/fahrschule-webdesign` wurde am 09.10.2026 committet (das Deploy-Datum ist nicht geprüft), die erste Impression war am 11.10. Der Ratgeber hatte seine erste Impression am 20.10. Für beide gibt es deshalb keinen Vorzeitraum. Sie waren nur etwa zwei Drittel des aktuellen Fensters online. Deshalb stehen hier nur absolute Werte, keine Veränderungsraten.

### Nach Suchanfrage (Abfrage `query` × `page`)

Die Zeilen summieren sich auf 98 von 111 (Angebot), 9 von 11 (Referenz) und 46 von 74 (Ratgeber) Impressionen. Der Rest ist in GSC nicht nach Suchanfrage aufgeschlüsselt. Positionen sind nach Impressionen gewichtet.

| Gruppe | Seite | Klicks | Impressionen | Ø Position |
|---|---|---:|---:|---:|
| Fahrschul-Website erstellen lassen (generisch) | Angebot | 0 | 83 | 61,0 |
| Agentur, Marketing, Leads für Fahrschulen | Angebot | 0 | 13 | 72,4 |
| Fahrschule gründen/eröffnen | Angebot | 0 | 1 | 11,0 |
| Kundenmarke „Patricks Fahrschule“ (sucht die Fahrschule, nicht eine Website) | Referenz | 0 | 8 | 14,1 |
| Fahrschul-Website (generisch) | Ratgeber | 0 | 24 | 45,0 |
| Fahrschule gründen/eröffnen, Klassenwebsite | Ratgeber | 0 | 16 | 34,3 |
| Agentur/Marketing | Ratgeber | 0 | 4 | 16,8 |
| Eigene `site:lkmedia.net`-Abfragen | alle drei | 0 | 4 | – |

Generische Suchanfragen für die Angebotsseite im aktuellen Zeitraum:

| Suchanfrage | Impressionen | Ø Position |
|---|---:|---:|
| webdesign fahrschule | 39 | 70,7 |
| webdesign für fahrschulen | 28 | 64,9 |
| website für fahrschule erstellen | 8 | 7,2 |
| fahrschule website erstellen | 2 | 37,5 |
| website für fahrschule | 2 | 51,0 |
| webdesign fahrschulen | 2 | 81,0 |
| fahrschule homepage erstellen lassen | 1 | 44,0 |
| website für fahrschulen | 1 | 44,0 |

Im Vorzeitraum gab es für die drei URLs nur eine Suchanfrage: „patrick fahrschule rastatt“ (1 Impression, Position 6, Referenz).

**LK-Media-Markensuchen** (property-weit, alle Hosts einschließlich Subdomains): Aktuell gab es 13 Klicks bei 142 Impressionen („lk media“: 12 Klicks, 43 Impressionen, Position 2,6; „lkmedia“: 1 Klick, 96 Impressionen, Position 6,9). Davor waren es 11 Klicks bei 123 Impressionen. In den aufgeschlüsselten Zeilen führte keine Markensuche auf die Angebotsseite oder die Referenz. Die nicht aufgeschlüsselten 13 bzw. 2 Impressionen lassen sich keiner Suchanfrage zuordnen.

**Gerät:** Die Aufteilung summiert sich auf dieselben Teilmengen wie die Suchanfragen.

- Angebot mobil: 13 Impressionen, Position 52,8 (Desktop: 84 Impressionen, Position 62,2)
- Referenz mobil: 6 Impressionen, Position 11,2
- Ratgeber mobil: 17 Impressionen, Position 41,4

## Anfragen und Erstgespräche: Ausgangslage

| Quelle | Ergebnis | Gilt als null? |
|---|---|---|
| Kontaktformular-Mails („Projektanfrage“) im verbundenen Gmail seit 20.06.2026 | keine gefunden | Nein. Spam ist nicht durchsuchbar, und die Zustellung wurde nicht geprüft. |
| `leads.sqlite` (Produktion, `report 2026-09-18 2026-12-18`) | leer | Nein. Die Datei existiert erst seit 14.12.2026, also vier Tage. |
| Cal.com-Buchungsmails im verbundenen Gmail seit 20.06.2026 | keine gefunden (nur Newsletter) | Nein. Wohin Cal Benachrichtigungen schickt, ist nicht geprüft. |
| Cal.com-Buchungsliste | nicht gelesen: Der Browser ist bei Cal.com nicht angemeldet (Weiterleitung auf den Login) | Zugang fehlt |
| Plausible (Besuche der Seite) | nicht gelesen, Dashboard ohne Login 404 | Lücke |
| Umami (`contact_click` mit Ziel `appointment` auf der Seite) | nicht gelesen: Dashboard-Adresse und Zugang sind im Repo nicht dokumentiert | Lücke |
| Stripe-Mails mit Bezug „fahrschule-webdesign“ | 6 Treffer, alle Webhook-Warnungen im Testmodus für eine andere Domain, keine Bestellung | – |

Die beiden Mails „Ihre Fahrschul-Website: …“ vom 09.10.2026 betreffen „TEST Fahrschule Muster“. Sie sind Tests und zählen nicht.

## Mobile Prüfung (Emulation 390 × 844, kein physisches Gerät)

| Frage | Live heute | Entwurf |
|---|---|---|
| Angebot verstehen | H1, Nutzen, Preis und Gesamtkosten im ersten Bildschirm | unverändert |
| Echte Referenz finden | Bild ab 521 px, Link „Patricks Fahrschule in Durmersheim“ bei 762–789 px | Bild ab 571 px, Link bei 812–839 px: bei 844 px Höhe noch im ersten Bildschirm, mit eingeblendeten Browserleisten eher nicht |
| Erstgespräch buchen | erster Link bei 2.456 px (Textlink), nächster bei 15.440 von 16.809 px. Kopfzeile: nur „Zum Preis“. Im Menü ist „Termin buchen“ der vorletzte von 19 Einträgen. | Link bei 447 px direkt unter „Paket ansehen“ |
| Danach | `/kontakt#termin` → „Call buchen“ lädt Cal.com → Termin wählen | unverändert |

Bei 375 × 667 lag der Referenzlink schon vorher unter dem ersten Bildschirm (749 px). Mit dem Entwurf liegt er bei 799 px. Bei 320 px bricht der neue Link in zwei Zeilen um. Es gibt keinen horizontalen Überlauf.

## Empfehlungen (nach Beleg und Aufwand)

1. **Erstgespräch im Hero anbieten.** Das ist umgesetzt. Beleg: die Messung oben. Aufwand: eine Zeile und ein Test.
2. **Referenzseite: Anfrage nicht als SEO vorbelegen.** `serviceBySlug['patricks-fahrschule'] = 'seo'` in `src/pages/cases/[slug].astro` führt mit „Projekt anfragen“ zu `/kontakt?service=seo#anfrage`. Eine Zeile auf `fahrschulweb`. Damit ändert sich aber, wie Anfragen von dieser Seite im Anfrage-Speicher kategorisiert werden. Die Seite hatte im Zeitraum 11 Impressionen. Am 18.12.2026 freigegeben und im Branch umgesetzt: Beide Buttons öffnen jetzt `/kontakt?service=fahrschulweb#anfrage`. Als `source` bleibt `/kontakt` gespeichert, weil `/cases/…` nicht zu den bekannten Quellen in `src/lib/lead-source.ts` gehört. Das bleibt unverändert, denn eine neue Quelle wäre eine Tracking-Änderung.
3. **Schluss-CTA ohne Ranking-Anklang.** „…wo Ihre Fahrschule bei Google steht – und was nötig ist, um nach oben zu kommen“ beschreibt das Gespräch als SEO-Check, nicht als Website-Bedarf. Es liegt außerdem nah an einem Rankingversprechen. Eine Zeile Text. Der Beleg ist nur der Text selbst, Daten zur Wirkung gibt es keine. Am 18.12.2026 umgesetzt: „In 15 Minuten klären wir, was Ihre Fahrschul-Website braucht – Standorte, Online-Anmeldung, weitere Sprachen – und ob das Paket dafür passt.“

Ebenfalls gefunden, aber nicht empfohlen: Die Case-Karte in der Seitenmitte führt zu `/case-study-patricks-fahrschule-local-seo`, der Hero dagegen zu `/cases/patricks-fahrschule`.

## Entwurf

- Änderung: `src/pages/fahrschule-webdesign/index.astro`, ein zusätzlicher Link „Kostenloses Erstgespräch buchen (15 Min.)“ auf `/kontakt#termin`. „Kostenlos“ und „15 Minuten“ stehen so schon auf `/kontakt`.
- Test: `tests/e2e/fahrschule.spec.ts`. Bei 390 × 844 sind der Link und der Referenzlink im ersten Bildschirm. Der Klick führt zu `#termin` mit sichtbarem „Call buchen“ und `source=/fahrschule-webdesign`.
- Zweite Änderung: `src/pages/cases/[slug].astro`, die Referenz Patricks Fahrschule belegt die Anfrage mit `fahrschulweb` statt `seo` vor. Test im selben Spec: Beide Buttons zeigen dorthin, das Formular steht auf „Fahrschul-Paket“.
- Rückbau: `git revert` des jeweiligen Commits, beide sind unabhängig.
- Kein Eingriff in Messung: Der Link fällt unter die bestehende Regel `contact_click`/`appointment` für `/kontakt#termin`.

## 28-Tage-Messplan ab Veröffentlichung

Tag 0 ist das Deploy-Datum. Es steht noch nicht fest und muss beim Merge notiert werden. Verglichen werden Tag 1–28 mit den 28 Tagen vor Tag 0. Berichtet werden nur Zählwerte, keine Raten, solange Besuche nicht lesbar sind. Die 28 Tage vor Tag 0 enthalten den Umbau der Seite vom 14.12.2026. Tag 1–28 fallen bei einem Start vor Mitte Januar in die Feiertage. Beides wird beim Bericht genannt, aber nicht herausgerechnet.

| Kennzahl | Quelle | Vorgehen |
|---|---|---|
| **Qualifizierte Anfragen** (Fahrschule mit konkretem Website-Bedarf) | Anfrage-Mails mit ID, `node src/lib/leads/cli.ts list <von> <bis>`, direkte Mails | Jede Anfrage im Zeitraum lesen, nicht vorab nach Quelle oder Leistung filtern. Eine Fahrschule kann als `unknown` (Terminlink), `package` (Menü), `fahrschulweb` (Paket oder Referenzseite, Letztere mit `source=/kontakt`) oder per Direktmail ankommen. Nach der obigen Definition zählen. `quality=yes` aus dem Repo getrennt berichten, weil es zusätzlich Budget und einen vereinbarten nächsten Schritt verlangt. |
| **Gebuchte Erstgespräche** von Fahrschulen | Buchungsliste in Cal.com | Jede Buchung einer Fahrschule mit `add appointment <Tag> fahrschulweb <Herkunft>` erfassen. `meeting=yes` erst nach dem geführten Gespräch setzen. Das bedeutet „stattgefunden“, nicht „gebucht“. |
| Klicks auf Terminlinks | Umami `contact_click`/`appointment`, Seite `/fahrschule-webdesign` | Nur Hilfsgröße. Der neue Link erhöht die Klicks schon durch sein Dasein, und ein Klick ist keine Buchung. Die Klicks lassen sich nicht nach Link trennen. |
| Paket-Klicks als Gegenprobe | Umami `pricing_click`/`checkout_click` für `fahrschulweb` | Prüfen, ob der zusätzliche Link Paket-Klicks verdrängt. |
| Suchsichtbarkeit als Kontrollgröße | GSC, Seitensumme beider URLs, 28 vollständige Tage | Nur zur Einordnung. Der Entwurf zielt nicht auf Rankings. |

### Offene Lücken

- Eine Einstiegsseite wird nirgends gespeichert. Formulare speichern als `source` nur die zuletzt besuchte bekannte Seite vor `/kontakt` (siehe `measurement.md`, Punkt 5). Anfragen von der Referenzseite erscheinen als `/kontakt`. Buchungen über Cal.com speichern gar keine Seite. Ein gebuchtes Gespräch lässt sich deshalb nicht dem Hero-Link oder der Angebotsseite zuordnen. Belegt ist nur, was die Person selbst angibt (`discovery`).
- Die Cal.com-Buchungsliste ist ohne Anmeldung nicht lesbar. Der Ausgangswert für gebuchte Erstgespräche fehlt deshalb.
- Besuche (Plausible, ohne Login 404) und Umami-Ereignisse (Adresse und Zugang unbekannt) fehlen im Ausgangswert. Die beiden Umami-Zeilen im Plan gelten nur, wenn dieser Zugang vor Tag 0 geklärt ist.
- Die Datei `leads.sqlite` ist erst seit 14.12.2026 in Betrieb. Ein leerer Bericht zählt erst bei geprüftem Messbetrieb als null.
- Bei dieser Ausgangslage (0 organische Klicks in 90 Tagen) sind die Zahlen nach 28 Tagen Einzelfälle und kein Wirkungsnachweis.

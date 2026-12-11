# lkmedia.net

Deutschsprachige Marketing-Website mit Astro 7, MDX, React und Tailwind 4. Statische Seiten und einzelne SSR-Routen laufen als Node-Server hinter Traefik/Cloudflare.

Stripe-Payment-Links führen zum Onboarding für Docweb, Handwerkweb und Fahrschulweb. Das Backend schreibt Kundendaten und Uploads in private GitHub-Repositories. Kontakt, Kundenformulare, Onboarding, Monitoring und Downloads nutzen AWS SES per SMTP.

## Setup

Node >=22.23.4 und die in `package.json` festgelegte pnpm-Version verwenden:

```sh
pnpm install --frozen-lockfile
cp .env.example .env
node --env-file=.env ./node_modules/astro/bin/astro.mjs dev
```

Die Entwicklung läuft auf Port 4321. Private Variablen müssen im Node-Prozess verfügbar sein, beispielsweise mit `node --env-file=.env ./node_modules/astro/bin/astro.mjs dev`. Astro ersetzt private Secrets nicht mehr über `import.meta.env` im Build.

## Konfiguration

`.env.example` enthält ausschließlich leere Beispielwerte:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`: Kundenmails über SMTP/TLS.
- `STRIPE_SECRET_KEY`: bezahlte Checkout-Sessions prüfen und persönliche Links wiederherstellen.
- `GITHUB_KUNDEN_TOKEN`: privates Kundenregister und Kunden-Issues/Dateien; passende Contents-/Issues-Berechtigungen erforderlich.
- `TURNSTILE_SECRET_KEY`: serverseitige Bot-Prüfung; zusammen mit `PUBLIC_TURNSTILE_SITE_KEY` konfigurieren.
- `PUBLIC_TURNSTILE_SITE_KEY`, `PUBLIC_CAL_LINK`: öffentliche Build-Konfiguration.

Private Werte ausschließlich zur Laufzeit injizieren. Keine `.env` oder Zugangsdaten in Images, Artefakte oder Git aufnehmen. Im Dev-Modus kann ohne Stripe-Key die Zahlungsprüfung übersprungen werden; `PIPELINE_FAKE=1` ist ausschließlich für isolierte Tests vorgesehen.

## Prüfen und deployen

```sh
pnpm check
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
pnpm test:purchase
```

Schwere Checks und Playwright-Suites auf dem Webserver ausführen. Kauf-E2E verwendet simulierte Stripe-, GitHub- und SMTP-Dienste und löst keine echten Käufe aus.

`Dockerfile` baut `dist/`, entfernt Dev-Abhängigkeiten und startet `dist/server/entry.mjs` als Benutzer `node` auf Port 4321. Produktion benötigt die privaten Variablen als Container-Umgebung. `PUBLIC_TURNSTILE_SITE_KEY` und optional `PUBLIC_CAL_LINK` als öffentliche Docker-Build-Argumente setzen. Dokploy verwaltet Deployment und Routing; für Rollbacks das vorherige Image erhalten. In-Memory-Limits gelten pro Prozess; mehrere Replikate benötigen einen gemeinsamen Limiter.

Deutsche URLs haben kein Sprachpräfix; englische Seiten liegen unter `/en/` und stehen in der Routentabelle `src/lib/i18n.ts`. Onboarding-, Danke-, Änderungsseiten und der bestehende noindex-Blogbeitrag sind aus der Sitemap ausgeschlossen.

## Monitoring und Bewertungspaket

Der Produktionscontainer startet den Worker über Node `--import`. Dokploy bindet `/var/lib/lkmedia-products` persistent ein. Darin liegt das Signaturgeheimnis als Datei `webhook` (nur lesbar für den Dienst) und die SQLite-Datenbank in `db` (beschreibbar für UID 1000). Vor einem Hostwechsel den Worker anhalten und die Datenbank inklusive WAL konsistent sichern. Nur einen Host verwenden.

Die Produktseite prüft die Eingaben, legt einen Entwurf für 48 Stunden an und übergibt Stripe nur dessen Zufallskennung. Der Endpunkt `/api/produkte/stripe` verarbeitet signierte Live-Events für abgeschlossene Checkouts, Rechnungen und Aboänderungen. Die Payment Links in `src/lib/automation/catalog.ts` bleiben von den Website-Paketen getrennt. Der Worker prüft die bezahlte Session erneut über den vorhandenen Stripe-Lesezugang. Bestellungen ohne Entwurf erhalten per AWS SES einen persönlichen Einrichtungslink. Downloads laufen nach 90 Tagen ab.

Bei ausbleibender Auslieferung den Worker-Zeitstempel in `worker.seen` (Millisekunden), die Anzahl fälliger Aufträge und die Meldungen `[products]` prüfen. Keine Session-IDs, Downloadlinks oder Mailadressen ausgeben. Stripe kann dasselbe Ereignis erneut zustellen. Die Session ist eindeutig, ausstehende Zustellungen werden nach Fehlern erneut versucht.

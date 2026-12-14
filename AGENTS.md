# LK Media

## Commands

Package manager: **pnpm**. Node: **>=22.23.4**.

- `pnpm dev` — Astro dev server (default port 4321)
- `pnpm build` — Production build to `./dist/` (SSR entry at `dist/server/entry.mjs`)
- `pnpm preview` — Preview built site
- `pnpm check` — `astro check` (type + content schema check)
- `pnpm lint` — Biome check on `src/`
- `pnpm format` — Biome format write
- `pnpm test` — Vitest unit tests (`tests/unit`)
- `pnpm test:e2e` — Playwright E2E (`tests/e2e`, config `playwright.config.ts`); Projekte `prod` (Build auf :4321) und `dev` (Dev-Server :4325 mit `PIPELINE_FAKE=1`, für Onboarding/Änderung)
- Single unit test: `pnpm vitest run tests/unit/<file>.test.ts`
- Single e2e: `pnpm playwright test tests/e2e/<file>.spec.ts`

Docker: multi-stage build in `Dockerfile` produces Node standalone server listening on `PORT=4321`.

## Architecture

**Astro 7** site for lkmedia.net. `output: 'static'` with `@astrojs/node` standalone adapter — static by default, per-route SSR opt-in via `export const prerender = false`. Tailwind v4 via Vite plugin. MDX content. Sitemap covers German and English pages.

### i18n

German is the default at `/` without a prefix. English exists selectively under `/en/`. `routes` in `src/lib/i18n.ts` is the one table: a page is English only if it has an `en` path there. Nav, hreflang (`buildSeo` → `Seo.astro`, German is `x-default`), the language switch (shown only where a counterpart exists) and the legacy redirects read it. Legacy `/en/*` URLs without an `en` route still redirect permanently to the German page (`englishRedirectPath`). No empty or machine-translated English pages: add the route and the real page together. Cases, blog and legal pages are German-only; English pages mark links to them as German. Guides (`src/content/guides/{de,en}`, collection `guides`) exist in both languages: each entry's `route` is a key in `routes`; code samples and claims are logged in `docs/seo/wordpress-migration-sources.md`.

### Routing & middleware

`src/middleware.ts` runs on every request:
1. Exact-path redirects from `src/lib/redirects.ts` (301).
2. Unknown URLs retain HTTP 404. Never redirect missing pages or assets to generic destinations.
3. Uses `x-forwarded-host` / `x-forwarded-proto` to build absolute redirect URLs — required because app runs behind Traefik. Don't use `ctx.url.origin` for redirects.

### Content collections

Defined in `src/content.config.ts` via `astro:content` + `glob` loader:
- `posts` (`src/content/posts/**/*.{md,mdx}`) — blog posts with strict zod schema (title ≤70, description ≤160, `lang: 'de'`, `route: 'blog'|'root'`). Posts with four or more `##` sections get a table of contents with the active section and the topic offer (`blogTopics[topic].offer`, else contact) in a sticky desktop sidebar (`Post.astro`); `tableOfContents` in frontmatter forces it on or off.
- `cases` (`src/content/cases/**`) — case studies, niche enum: `anwaelte | luxus-immobilien | privatkliniken | fintech | other`.

Dynamic routes: `src/pages/[slug].astro` (root-level posts), `src/pages/blog/`, and `src/pages/cases/`.

### SEO / LLM endpoints

- `src/pages/robots.txt.ts`, `rss.xml.ts`, `llms.txt.ts`, `llms-full.txt.ts` — generated endpoints.
- `src/components/Seo.astro` + `src/lib/seo.ts` + `src/lib/schema.ts` — meta tags and JSON-LD.

### API

`src/pages/api/contact.ts` — AWS SES via `src/lib/mailer.ts` (SMTP).

`src/pages/api/docweb-onboarding.ts` / `handwerk-onboarding.ts` — Onboarding nach Stripe-Checkout (Payment-Link-Check in `src/lib/stripe.ts`).

`src/pages/api/handwerk/[siteId]/[form].ts` / `api/fahrschule/[siteId]/[form].ts` — Formular-Endpoints für Kunden-Websites (handwerkweb: Projektanfrage, Bewerbung; fahrschulweb: Anmeldung). Empfänger/Origins nur aus dem Kunden-Register `src/lib/kunden.ts` (lädt `kunden.yaml` aus dem privaten Repo `kunden` via `GITHUB_KUNDEN_TOKEN`, 5 Min. Cache). Versand per SMTP (`src/lib/mailer.ts`, Env `SMTP_*`). Astros `security.checkOrigin` ist aus; CSRF prüft `src/lib/csrf.ts` in der Middleware.

Kundenaufträge laufen über `src/lib/site-submit.ts`, `pipeline.ts` (GitHub-Issue mit Backup-Mail), `github.ts` und `uploads.ts` (Typ anhand der Magic Bytes). `/aenderung` nutzt den persönlichen Sitzungslink für Status, Rückfragen und Uploads. Ersatzlinks gehen über `/aenderung/link` per Mail. Sitzungslinks vertraulich behandeln.

### Landing page

`src/components/home/` builds the homepage for both languages from `src/lib/home-content.ts`. The full-screen piano illustration links to Klavierbau Hans Milde. Use the landscape and portrait WebP files in `public/landing/` as decorative imagery. The three selected projects use actual website captures, followed by the named Patricks Fahrschule quote. Keep the service links, German packages and bilingual project selector with preselected enquiries. The AI service page illustrates its demo with a pure SVG/CSS diagram that plays once. The only island is the simulated brief-to-draft demo (`src/components/showcase/`, `client:visible`), which must stay labelled as a simulation and send no data. Scroll reveals are progressive enhancement: content is visible without JavaScript; `prefers-reduced-motion` switches motion off.

### Design system

Studio layout, typography, controls and project capture rules are documented in the Brand Commitments section of `PRODUCT.md`. Tokens and shared classes live in `src/styles/global.css`: dark base, `.paper` light band, one accent `--signal` (sand on dark studio pages, dark ink on paper, green by default; `--signal-ink` is the text on it), Geist / Geist Mono and italic serif emphasis on studio headings. Use `.wrap`, `.section`, `.display`, `.section-title`, `.lede`, `.label`, `.quiet`, `.btn-*` instead of one-off styles. On studio pages (`.studio-page`, set in `Base.astro`) `.paper` is the light ink-on-paper band and `.wrap` is 1376px wide; alternate dark and paper sections for pacing. Studio pages carry no eyebrow labels above headings and no decorative numbers (step numbers stay where the order matters). Link arrows are the SVG `src/components/Arrow.astro`, not `↗`/`→` glyphs. Use .studio-intro for index and contact introductions. The homepage uses upright Geist headings, compact rectangular actions and a transparent navigation bar over the image. Keep the header opaque when scrolling or using the mobile menu. Product pages keep their own `--tone`.

### Service pages

`/wordpress`, `/ki-automatisierung`, `/webentwicklung` and their `/en/` versions render `src/components/services/ServiceDetail.astro` from typed content in `src/lib/service-pages/`. On `/wordpress` and `/en/wordpress` the hero button, the header CTA and the mobile menu contact link open the contact page with `?service=wordpress#anfrage`; the AI and development heroes jump to their own form (`#anfrage`). The form at the page end stays on all three. `/leistungen` is the services hub. `/en/grok-bot-wordpress` is a hand-written guide; its claims are logged in `docs/seo/grok-bot-wordpress-sources.md` and need re-verification when xAI or WordPress change. Never state prices for WordPress/AI work, client numbers or results that the repo cannot prove. The one exception is the net from-price of the maintenance contract on `/wartung` (`from` in `src/lib/service-pages/maintenance.ts`), set on 2026-12-12.

Use `src/lib/website-packages.ts` for the German packages in navigation, on the homepage (`/#pakete`) and comparison (`/leistungen#branchen`). Keep price and checkout data in the three product modules. Each product's `#preis` renders `PackageOrder.astro`. Test with `pnpm test:purchase` (isolated fixtures) in addition to the browser suite. The eight individual products at `/produkte` have their own purchase flow.

`/weingueter` compares two fictional Kalkrain designs in `WineryPreview.astro`. The wine tasting stays local to the browser. The studio design uses `?service=winery#anfrage` and custom sites use `?service=development#anfrage`. Both lead to the contact form. Keep this example separate from customer references and Stripe packages.

### Tools

Keep `/tools` and `/en/tools` client-side. Render examples at build time with `ToolShell.astro`. Test the logic in `src/lib/tools/`. Never send user input to a server. Restrict redirect paths to `[A-Za-z0-9._~-]` because the output goes into server config.

Register both languages in `routes`, `TOOLS` (`src/lib/tools/index.ts`), `SOURCES` (`src/lib/lead-source.ts`) and `tests/e2e/tools.spec.ts`. Check vendor sources before updating `AI_BOTS`, redirect syntax or `guideAi`. Keep `docs/seo/tools-sources.md` and `docs/seo/ai-visibility-sources.md` current. Test `/llms.txt` against the v2.1 validator.

### Zustände

Zustände sind an je einer Stelle definiert; neue Übergänge dort ergänzen, nicht daneben:
- Auftragsstatus auf `/aenderung`: aus GitHub-Labels abgeleitet, `statusOf()` in `src/lib/pipeline.ts` (Vorrang: geschlossen > Rückfrage > Prüfung > in Arbeit > eingegangen). Labels in `LABELS`.
- Kundenstatus: `status` in `kunden.yaml` (`onboarding | vorschau | live | gekuendigt`), Schema in `src/lib/kunden-schema.ts`.
- Kontaktformular (DE/EN, Feld `service` aus `SERVICES` in `src/lib/lead-source.ts`): `idle | sending | error` in `src/components/ContactForm.astro`. Mit JS per `fetch`, Fehler inline mit erhaltenen Eingaben; ohne JS normaler POST. `/api/contact` antwortet bei Fehlern mit deutschem `text/plain`, bei Erfolg und Honeypot mit 303 auf `/danke` bzw. `/en/thanks`; Fehlertexte in der Sprache des Formulars.
- Onboarding-/Upload-Formulare: `idle | preparing | queued | sending` in `src/scripts/onboarding-form.ts`; aus `sending` führt nur die Zurück-Taste (bfcache).

### Scripts

- `scripts/device-mockup.mjs` — generates landing device mockup image.
- `scripts/shot.mjs` — screenshot utility.

### Tooling

- Biome (`biome.json`) for lint + format, 2-space indent, 100 line width, targets `src/**/*.{ts,tsx,js,mjs}`.
- Lighthouse CI config: `lighthouserc.json`.
- Analytics: Plausible (`analytics.rpcrate.com`, eingebunden in `src/layouts/Base.astro`) und Umami für Conversion-Events (`src/lib/umami.ts`, `src/components/Umami.astro`).

### Produkte und Tools

Monitoring und Bewertungen nutzen eigene Stripe-Links, signierte Events und den Worker aus `src/lib/automation`. Dokploy muss `/var/lib/lkmedia-products` mit webhook und db dauerhaft einbinden. Neue Pfade in i18n und lead-source eintragen.

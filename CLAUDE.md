# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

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

`src/pages/api/handwerk/[siteId]/[form].ts` / `api/fahrschule/[siteId]/[form].ts` — Formular-Endpoints für Kunden-Websites (handwerkweb: Projektanfrage, Bewerbung; fahrschulweb: Anmeldung). Empfänger/Origins nur aus dem Kunden-Register `src/lib/kunden.ts` (lädt `kunden.yaml` aus dem privaten Repo `Livvux/kunden` via `GITHUB_KUNDEN_TOKEN`, 5 Min. Cache). Versand per SMTP (`src/lib/mailer.ts`, Env `SMTP_*`). Astros `security.checkOrigin` ist aus; CSRF prüft `src/lib/csrf.ts` in der Middleware.

Kundenpipeline: `src/lib/site-submit.ts` (Formular-Verarbeitung), `src/lib/pipeline.ts` (Onboarding/Änderung → GitHub-Issue, Backup-Mail bei Fehler), `src/lib/github.ts` (GitHub-API), `src/lib/uploads.ts` (Bild-Uploads, Typ per Magic Bytes). Seiten `/aenderung?session_id=…` (Status aller Aufträge, Rückfragen beantworten, Bilder hochladen, ohne Passwort) und `/aenderung/link` (verlorenen Link per E-Mail anfordern). Env: `GITHUB_KUNDEN_TOKEN` (fine-grained, Contents+Issues RW auf `Livvux/*`), `STRIPE_SECRET_KEY`, `SMTP_*`.

### Landing page

`src/components/home/` builds the homepage for both languages from `src/lib/home-content.ts`. The homepage hero carries the named Patricks Fahrschule testimonial (verbatim from the case) above the studio video, followed by a scroll-linked StreamerLoft showcase and a bilingual WordPress/AI project selector. Inquiry links preselect the service on the existing contact form. The AI service page illustrates its demo with a pure SVG/CSS diagram that plays once. The only island is the simulated brief-to-draft demo (`src/components/showcase/`, `client:visible`), which must stay labelled as a simulation and send no data. Scroll reveals are progressive enhancement: content is visible without JavaScript; `prefers-reduced-motion` switches motion off.

### Design system

Studio layout, typography, controls and project capture rules are documented in the Brand Commitments section of `PRODUCT.md`. Tokens and shared classes live in `src/styles/global.css`: dark base, `.paper` light band, one accent `--signal` (neutral on the studio homepage, services, contact, about, blog and case pages, green by default; `--signal-ink` is the text on it), Geist / Geist Mono. Use `.wrap`, `.section`, `.display`, `.section-title`, `.lede`, `.label`, `.quiet`, `.btn-*` instead of one-off styles. On studio pages (`.studio-page`, set in `Base.astro`) `.paper` is the light ink-on-paper band and `.wrap` is 1376px wide; alternate dark and paper sections for pacing. Studio pages carry no eyebrow labels above headings and no decorative numbers (step numbers stay where the order matters). Link arrows are the SVG `src/components/Arrow.astro`, not `↗`/`→` glyphs. The homepage has no mono eyebrow labels above headings and no decorative section numbers. Its scroll moments: the studio video opening from the text edge to full bleed, project images settling, the process line, and the closing heading lighting up word by word. Case pages with a `capture` (full-page live capture, dated in the caption) show it in a browser frame that scrolls with the page. Scroll-driven motion is CSS (`animation-timeline`) under `@supports` and `prefers-reduced-motion: no-preference`; without it content stays static and visible. `[data-no-reveal]` opts an element out of the generic reveals in `site-motion.ts`. Product pages keep their own `--tone`.

### Service pages

`/wordpress`, `/ki-automatisierung`, `/webentwicklung` and their `/en/` versions render `src/components/services/ServiceDetail.astro` from typed content in `src/lib/service-pages/`. On `/wordpress` and `/en/wordpress` the hero button, the header CTA and the mobile menu contact link open the contact page with `?service=wordpress#anfrage`; the AI and development heroes jump to their own form (`#anfrage`). The form at the page end stays on all three. `/leistungen` is the services hub and keeps the Stripe package funnel. `/en/grok-bot-wordpress` is a hand-written guide; its claims are logged in `docs/seo/grok-bot-wordpress-sources.md` and need re-verification when xAI or WordPress change. Never state prices for WordPress/AI work, client numbers or results that the repo cannot prove. The one exception is the net from-price of the maintenance contract on `/wartung` (`from` in `src/lib/service-pages/maintenance.ts`), which Lucas set on 2026-12-12.

### Tools

`/tools` and `/en/tools` list free browser tools built to earn links: robots.txt tester, robots.txt generator, AI crawler list (reference table from `AI_BOTS`, no input), llms.txt generator and validator, redirect generator (`src/components/tools/`, one component per tool with German and English copy, framed by `ToolShell.astro`). Logic lives in `src/lib/tools/` and is unit-tested; pages render a worked example at build time and a plain `<script>` takes over, so there is no island, no API route and no input leaves the browser. Keep it that way: a server-side fetch would need SSRF guards and would break the privacy line on every page. `AI_BOTS` (`src/lib/tools/ai-bots.ts`) lists only tokens the vendor documents; sources, check date and the redirect syntax per target are logged in `docs/seo/tools-sources.md` and need re-verification when vendors change their crawler docs. The redirect generator rejects paths outside `[A-Za-z0-9._~-]` instead of escaping them, because its output is pasted into server config. The llms.txt validator follows spec v2.1 (`docs/seo/ai-visibility-sources.md`) and `/llms.txt` must pass it (unit test). The AI visibility guide (`guideAi`) states only what vendors document; its sources are logged in the same file. A new tool needs a route in `routes`, an entry in `TOOLS` (`src/lib/tools/index.ts`), its paths in `SOURCES` (`src/lib/lead-source.ts`) and its pair in `tests/e2e/tools.spec.ts`.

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

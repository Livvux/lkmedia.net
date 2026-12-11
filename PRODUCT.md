# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Product Purpose

lkmedia.net presents lk media, the technology studio of Lucas Kleipoedszus in Rastatt: websites, WordPress solutions, AI integration and automation, and custom web development. The site exists to win qualified project inquiries and 15-minute calls; authority and organic growth come second.

## Users

Businesses that need a website, a WordPress build or takeover, or a practical AI/automation workflow. German is the default language and the main market (Mittelbaden, Südpfalz, Germany-wide packages). Selected service pages exist in English under `/en/` for international WordPress and AI work.

## Capabilities and Constraints

Astro 7, TypeScript and Tailwind CSS v4, static pages with a Node adapter for API routes. Contact and booking use `/kontakt` (`/en/contact`) and the anchor `#termin`. Website packages (docweb, handwerkweb, fahrschulweb) are sold through Stripe from `/leistungen`. Individual website projects are advertised from €25,000. WordPress and AI work has no public price: free call, scope, fixed-price quote. Do not invent customers, rankings, measurements, testimonials or AI client projects; the AI pages say plainly what is proven.

## Brand Commitments

The studio pairs graphite surfaces with cool, light paper for case studies and editorial sections. Project photography and captures carry the colour.

- Set main headings in Geist at 38–76 px and section titles at 30–54 px. Keep secondary copy quieter and use Geist Mono for metadata.
- Align the headline and introduction on a common top edge. On phones, stack the content in reading order. Place the enquiry and project link together.
- Give project screenshots a narrow diagonal mat (`.studio-mount`) and clip the image inside `.capture`. Use the same treatment in featured work, the gallery and service pages.
- Use one filled primary action per group. Secondary actions have a hairline border. Studio buttons use a 9 px radius. Selected project types sit on a raised graphite surface.
- Keep motion tied to the media or the action. With reduced motion, show the resting state. Label the AI demo as a simulation.

## Evidence on Hand

`src/content/cases/` holds the real projects (FiveRP and StreamerLoft are the WordPress proof). The studio's own customer pipeline (`src/lib/pipeline.ts`) is the automation proof; it uses fixed rules, no AI. `docs/seo/grok-bot-wordpress-sources.md` logs the sources behind the Grok Bot guide.

## Scope of This Record

Rewritten for the November 2026 relaunch, which replaced the earlier web-design-only positioning and the German-only rule.

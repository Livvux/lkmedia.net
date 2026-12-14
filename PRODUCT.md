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

The studio pairs warm graphite with ivory paper and a sand accent. Use the same tokens from the first screen through the enquiry.

- Set headings in Geist with a short italic serif phrase for emphasis. Use Geist Mono for metadata.
- On the homepage use upright Geist and a full-bleed piano illustration with separate portrait and landscape compositions. Keep the project link in view and use real site captures for the selected projects. The illustration is not a photograph of the client’s workshop.
- Use `.studio-intro` for the index pages and contact. At desktop widths the introduction sits alongside the heading. On phones, stack in reading order.
- Use real screenshots inside `.studio-mount > .capture`. Featured projects have room around the image on a surface drawn from the project palette. Use a fine hatch for the smaller gallery images.
- Use a single filled primary action per group. Homepage actions use a 4px radius. Mark the selected project type with a sand underline. Keep optional details in the contact form expandable without JavaScript.
- Keep motion tied to the media or the action. With reduced motion, show the resting state. Label the AI demo as a simulation.

## Evidence on Hand

`src/content/cases/` holds the real projects (FiveRP and StreamerLoft are the WordPress proof). The studio's own customer pipeline (`src/lib/pipeline.ts`) is the automation proof; it uses fixed rules, no AI. `docs/seo/grok-bot-wordpress-sources.md` logs the sources behind the Grok Bot guide.

## Scope of This Record

Rewritten for the November 2026 relaunch, which replaced the earlier web-design-only positioning and the German-only rule.

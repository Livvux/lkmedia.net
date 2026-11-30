# WordPress → Astro / Next.js guides: verification log

Pages: `/anleitungen/*` and `/en/guides/*` (`src/content/guides/{de,en}/*.mdx`, routes in `src/lib/i18n.ts`).
Checked on 2026-11-30. Re-check before every content update; Astro and Next.js change APIs between majors.

## Code samples (executed)

Run on 2026-11-30 in throwaway projects against the public REST API of `https://wordpress.org/news` (1125 posts). Versions: Node 22.23, pnpm 12.21, Astro 7.4.13, Next.js 16.4.6, React 19.3, PHP 8.6.

| Sample | Result |
|---|---|
| Astro route A: export script, glob collection, `[slug].astro`, `redirects` from JSON | `astro check` 0 errors, build 1125 pages + meta-refresh redirects |
| Astro route B: function loader, `set:html` page | `astro check` 0 errors, build 1125 pages |
| Next.js route A: export script, `page.tsx`, `next.config.ts` redirects | build green after fixing `await` in sync callback (fixed in guide); `curl -I` old URL → 308, page 200, unknown slug 404 |
| Next.js route B: `lib/wordpress.ts`, page, `/api/revalidate` | fails with `cacheComponents: true` (create-next-app default) → guide tells readers to remove it; without it: page 200, 404, revalidate 401 without / 200 with secret; `"max"` serves stale once, `{ expire: 0 }` fresh immediately |
| PHP mu-plugins | `php -l` no syntax errors; webhook call itself not tested against a live WordPress |
| Entity decoder in export script | first version left `&nbsp;`, `&#x27;`, `&mdash;` in descriptions → replaced with single-pass decoder, self-tested |

## Claims

| Claim | Source | Status |
|---|---|---|
| REST API `per_page` max 100, total pages in `X-WP-TotalPages` | https://developer.wordpress.org/rest-api/using-the-rest-api/pagination/ | verified |
| Core sitemap at `/wp-sitemap.xml` since WordPress 5.5 | https://make.wordpress.org/core/2020/07/22/new-xml-sitemaps-functionality-in-wordpress-5-5/ | verified |
| Yoast adds `yoast_head_json` to REST responses | https://developer.yoast.com/customization/apis/rest-api/ | verified |
| Google treats 308 like 301 (permanent) | https://developers.google.com/search/docs/crawling-indexing/301-redirects | verified |
| Astro static build without adapter: redirects are meta refresh, no status code | https://docs.astro.build/en/reference/configuration-reference/#redirects | verified |
| Astro loader as async function returning entries with `id` | https://docs.astro.build/en/reference/content-loader-reference/ | verified |
| Next.js `permanent: true` → 308 | https://nextjs.org/docs/app/guides/redirecting | verified (status table) |
| Next.js `params` is a Promise since v15 | https://nextjs.org/docs/app/api-reference/file-conventions/page | verified |
| `revalidateTag(tag, profile)` second argument required in 16; `"max"` recommended | https://nextjs.org/docs/app/api-reference/functions/revalidateTag | verified |
| Data cache skips items over 2 MB | Next.js source `dist/server/lib/incremental-cache/index.js` ("items over 2MB can not be cached"); not in the docs | verified in source |
| create-next-app enables `cacheComponents` | observed in scaffold on 2026-11-30 | observed |

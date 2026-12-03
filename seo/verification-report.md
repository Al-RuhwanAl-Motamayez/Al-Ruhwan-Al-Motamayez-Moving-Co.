# SEO Verification Report — seo/full-site-overhaul

## Screaming Frog "2 URLs" issues — affected URLs identified

| Issue | URL 1 | URL 2 |
|---|---|---|
| Title >60 chars / >561px | `https://alruhwanalmotamayez.com/en/` (was "Al-Ruhwan Al-Motamayez Moving Co. \| Furniture Movers in Dammam", 64 chars) | `https://alruhwanalmotamayez.com/en/moving-to/` (was "Furniture Moving from Dammam to All Cities & Countries \| Al-Ruhwan Al-Motamayez", ~80 chars) |
| Meta description >155 chars / >985px | `https://alruhwanalmotamayez.com/en/` | `https://alruhwanalmotamayez.com/en/moving-to/` (same two pages as titles) |
| Low content (<200 words) | `https://alruhwanalmotamayez.com/moving-to/` | `https://alruhwanalmotamayez.com/en/moving-to/` (hub pages; expanded with per-city unique descriptions — now ~330/350 words) |
| High external outlinks | `https://alruhwanalmotamayez.com/` | `https://alruhwanalmotamayez.com/contact/` — both carry the Google Maps + WhatsApp contact cards in addition to the sitewide WhatsApp/Snapchat/TikTok links. All external links are the company's own profiles and are `rel="noopener"`; no unrelated or paid links found. |

Note: if the crawl's per-issue URL export differs, the fixes above cover every title/description/content violation found in `dist/` — the audit script reports zero remaining violations.

## Before / after — changed metadata

| URL | Before title | After title | Before desc | After desc |
|---|---|---|---|---|
| `/en/` | Al-Ruhwan Al-Motamayez Moving Co. \| Furniture Movers in Dammam | Furniture Movers in Dammam \| Al-Ruhwan Al-Motamayez | Al-Ruhwan Al-Motamayez Moving Co. — furniture movers… (long) | Furniture moving company in Dammam, Saudi Arabia. Local and international moves with packing and assembly. Call 055 246 6534 for a free quote. (142 ch) |
| `/en/moving-to/` | Furniture Moving from Dammam to All Cities & Countries \| Al-Ruhwan Al-Motamayez | Furniture Moving to All Saudi Cities \| Al-Ruhwan | Furniture moving from Dammam to all Saudi cities — Riyadh, Jeddah, Makkah, Madinah and more — and to Gulf states and Jordan. Packing, transport, assembly. Call 055 246 6534. | Moving companies by city: furniture moving from Dammam to Riyadh, Jeddah, Makkah and all Saudi cities, plus Gulf states and Jordan. Free quote. (143 ch) |
| `/moving-to/` | (hub) | unchanged title | unchanged | + unique sentence per city |
| `/moving-to/{9 cities}/` + `/en/` counterparts | routeCopy generic | unique `title`/`description`/H1 per city | generic | unique per city |

All 72 pages: zero duplicate titles, zero duplicate descriptions, zero duplicate H1s (verified by `scripts/audit.cjs`).

## Word counts (raw, incl. ~150-word shared boilerplate)

| Page | AR words | EN words | Target |
|---|---|---|---|
| Homepage | 1502 | 1602 | ~1500 |
| Dammam | 1515 | 1766 | ~1500 |
| Khobar | 1501 | 1766 | ~1500 |
| Qatif / Jubail / Yanbu / Riyadh | 1015 / 1008 / 1001 / 1000 | 1172 / 1124 / 1114 / 1112 | ~1000 |
| Al-Ahsa / Jeddah / Makkah | 855 / 869 / 871 | 980 / 994 / 989 | ≥700 |
| Other destination pages | routeCopy baseline | routeCopy baseline | indexable, unique title/desc |
| Service pages (3) + contact | 903–913 | 1044–1091 | ~900 |
| Hub `/moving-to/` | 327 | 352 | informational |

## Content similarity (city pages)

Sentence-level Jaccard after removing boilerplate shared by ≥7 pages:
**max 20.0%** (jubail vs yanbu) — under the 30% limit. Raw 5-gram Jaccard including
shared template text: max 58% (jeddah vs makkah), driven by identical nav/footer/FAQ
boilerplate, not body copy.

## Structured data

- `LocalBusiness` → `MovingCompany` with stable `@id` `https://alruhwanalmotamayez.com/#business`.
- `availableLanguage` removed from the business node; moved into `contactPoint`
  (`ContactPoint.availableLanguage: ["Arabic","English"]`); `knowsLanguage: ["ar","en"]` added.
- `areaServed` set per page (city pages → that city; homepage/hub → all served cities).
- `BreadcrumbList` on all non-homepage pages; `Service` on service/city pages;
  `WebSite` on homepages; `FAQPage` where FAQs render.
- No `AggregateRating`/`Review` added (no verified review data on pages).

## Images

All 7 images converted to WebP, all <100 kB (largest 94 kB), width/height/alt/title set,
below-fold images `loading="lazy"`. Original JPEG/PNG moved to `original-images/`
(outside `public/`, gitignored).

## TODOs — missing real facts (not invented)

1. Google Business Profile category, service areas, photos, hours — needs account access.
2. License/registration number — not published anywhere on the site; left as TODO if you want it shown.
3. Real customer reviews — none verified on-site; no `AggregateRating`/`Review` schema added.
4. Keyword #39 (unreadable, +4300% growth) — awaiting keyword text from site owner.
5. Optional Eastern Province micro-city pages (Ras Tanura, Safwa, Saihat, Tarout, Khafji, Hofuf) — proposed, awaiting approval.
6. Security headers — GitHub Pages static hosting cannot set response headers. Required TODO at hosting/CDN level:
   `Strict-Transport-Security: max-age=31536000; includeSubDomains`,
   `X-Content-Type-Options: nosniff`,
   `Referrer-Policy: strict-origin-when-cross-origin`,
   `X-Frame-Options: SAMEORIGIN`,
   `Content-Security-Policy-Report-Only: default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline' https:; style-src 'self' 'unsafe-inline' https:; font-src 'self' data: https:; frame-ancestors 'self'`
   Options: Cloudflare (free) in front of the domain, or a `_headers` file is NOT supported by GitHub Pages — must be CDN/proxy level.
7. `www` → apex redirect is handled by GitHub Pages automatically (www 301s to apex); canonicals/sitemap use apex.
8. Post-deploy: submit sitemap in GSC, request indexing for new pages, re-run Semrush audit and Screaming Frog.
9. Validator screenshots: run validator.schema.org + Rich Results Test on `/`, `/en/`, `/moving-to/`, `/moving-to/dammam/`, `/services/furniture-moving/` post-deploy (requires live URLs).

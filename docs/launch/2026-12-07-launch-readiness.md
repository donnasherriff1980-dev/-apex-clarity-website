# Kenvio website release, 7 December 2026

Workstream 07. Publication authorised by the owner on 7 Dec 2026, subject to the release checks.

## Sources of truth

| Thing | Where |
|---|---|
| Canonical website | Base44 app `6a24770b8156364d64a8152b`, main branch, published at https://kenvio.co.uk |
| Mirror | GitHub `donnasherriff1980-dev/-apex-clarity-website`, branch `main` (updated after this release to match the published source; see `docs/source-of-truth.md`) |
| Release branch | Base44 `launch-readiness-fixes` (id `6b16af0d8f31cb7f24b6b397`), from main `ce9ff9b` |
| Rollback | Deploy Base44 checkpoint `6b149eb0ad440be0857613fb` (the 5 Dec live site, main `ce9ff9b`). Earlier fallback: `6b149da9ba0e89871fb83408` |

## What this release changes

1. **Resources live.** `/resources` (hub) and `/resources/construction-administration-pack` (product page) sell the £49 Construction Administration Pack (KR-049) through Payhip (`SHOP_URL` in `src/lib/business.js`). Copy follows workstream 08's approved listing. Images are 08's listing images of the fictional worked example (`public/resources/admin-pack/`). Linked from the header, footer, home page and Pricing. The Privacy Policy's Payhip/Stripe paragraph switches on with `SHOP_URL`. The Health Check and Site Management Checklist Bundle are not listed. Workstream 08 relayed the owner's confirmation on 7 Dec: product Visible at https://payhip.com/b/qQPwK, v1.1 file delivered, £49 total including VAT verified at checkout, UK-only sales, corrected KR-049 wording approved (dashboard line, "Not for" without the software claim, ZIP extraction note). The page shows "Available to: UK customers".
2. **Purchase links carry campaign tags.** `utm_source`, `utm_medium` and `utm_campaign` are kept from a tagged arrival, otherwise `kenvio.co.uk / website / resources`; `utm_content` names the button. Nothing is stored on the visitor's device. The Resources-to-demo link is `/contact?type=demo&utm_source=website&utm_medium=resources&utm_campaign=admin-pack`, so those enquiries show their origin in the lead's page address.
3. **Claims match R13.** "Controlled documents", "superseded-version warnings", "search across controlled documents" and "property file assembled for funder and TrustMark audit" are removed (controlled documents arrive in R15).
4. **Old brand removed from /platform.** No link to `apex-clarity-demo.base44.app`. `DEMO_ENVIRONMENT_URL` is null, so the buttons offer "Book a live walkthrough".
5. **`public/llms.txt`** replaces Base44's generated text.
6. **Sitemap** adds the two Resources pages.
7. **Platform log-in switch** (`PLATFORM_LOGIN_URL`) exists but stays null. The platform's current address carries the old brand name.

No change to the home page design, layout, pricing, legal identity or analytics (analytics stay off; the cookie banner remains accurate).

## Base44 settings that live outside the code (not in GitHub)

Applied through the Base44 API at publication:
- **SEO settings:** per-page titles, descriptions, share image and `noindex` for utility pages (`docs/launch/seo-settings-payload.json`, plus the two Resources pages). The auto-generated `custom_json_ld` rule mapping Lead records (name, phone, email) to markup is removed. It was never rendered on a page, but must not exist.
- **Social image:** `https://kenvio.co.uk/brand/kenvio-share.png`.
- **App logo:** `https://kenvio.co.uk/brand/kenvio-icon.png` (replaces the "Testerlogo" placeholder that `/favicon.ico` redirected to).

Also Base44-only: the Lead entity's data, the `notify_new_lead` function deployment, the "New Kenvio website lead" workflow, user invitations (info@kenvio.co.uk), the custom domain and hosting injections.

## Release checks (7 Dec, branch preview, Chromium)

- Desktop 1440 and iPhone 13: Resources hub, product page, Pricing and Platform render with no horizontal scroll, no broken site images and no script errors.
- Every buy button links to `https://payhip.com/b/qQPwK` with campaign tags (hero, details, footer-cta, mobile-bar, resources-hub).
- Product gallery switches images; the mobile purchase bar shows on phones only; the floating demo button is hidden on the product page.
- Product and FAQ structured data present on the product page.
- No "Apex Clarity" text or links in the rendered pages.
- Lint clean; production build passes.
- The Payhip checkout itself was tested by workstream 08B (live £1 purchase, VAT, receipt, download and Stripe refund). Payhip blocks automated browsers, so it is not re-tested here.

## Dependencies on other workstreams

| Dependency | Owner | Website action |
|---|---|---|
| Further toolkits approved (Health Check, Site Bundle) | 08 | Add to `src/lib/resources.js` only on 08's confirmation |
| ICO registration / incorporation | 11 | Update `BUSINESS` only on explicit instruction |
| R14 release | 01B/01C | Flip `r14` in `src/concept-d/features.mjs`; review wording |
| R15 controlled documents | product | Restore document-control wording |
| Kenvio-branded platform and demo address | product / owner | Set `PLATFORM_LOGIN_URL` and `DEMO_ENVIRONMENT_URL` |
| MailerLite automations | 08 | Footer newsletter saves a Lead only until connected |

## Deferred, non-blocking

- Consent-based analytics. Base44's SDK supports a "consent" mode (Google Consent Mode `analytics_storage`) with UTM attribution. Needs banner wording plus Privacy and Cookie Policy updates.
- `apex_cookie_consent` storage key and code comments still say Apex (not visible to visitors).
- `/contact?type=consultation` browser-tab title reads "Book a Demo".
- Test lead `6b1487963d4833f234c7165d` can be deleted.

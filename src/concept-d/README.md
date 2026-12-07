# Concept D home page

The Lucy-led home page approved on 4 December 2026, from Lee's (QuickSite) handover pack
`kenvio-website-handover.zip` (3 December 2026), integrated into the website at `/`.

| File | What it is |
| --- | --- |
| `markup.html` | Lee's page body, with Kenvio's content corrections and release gates (`data-needs` / `data-until`). |
| `concept-d.css` | Lee's styles, scoped to `.kd` so they cannot affect other pages (and vice versa). |
| `runtime.mjs` | Lee's `app.js` as a module: `initConceptD(root, { markup, navigate })` returns a cleanup. |
| `features.mjs` | Release switches. Only released Production capability is shown. |
| `media.mjs` | Replaceable slots: Lucy's voice, the film, platform recordings. Empty until final assets are approved. |
| `../pages/ConceptDHome.jsx` | The route component (SEO tags and cookie notice included). |
| `/public/concept-d/` | Lee's FLUX.2 [dev] stills (s01–s13), Lucy's orb loop and the wordmark. `s13-repairs.jpg` recompressed (966 KB to 186 KB). |

## Rules

- **Release switches.** `r14` (enquiries to tenders, mobilisation) and `dashboard` (Control Room,
  Connected Timeline, safety reviews overdue) stay `false` until that release is live in Production.
  When `dashboard` is switched on, add Lee's `dashboard.jpg` and `home-hero.jpg` to `/public/concept-d/`
  (they are deliberately not published while they show unreleased screens).
- **Pricing.** Only "Founder Pilot: £495 set-up, £395 a month" and "standard packages from £149 a month"
  (decided 24/10/2026). No full price table, no VAT wording.
- **Media.** Nothing temporary is listed in `media.mjs`. Hear Lucy, the film and the recordings appear
  automatically once a final, approved, licensed file is listed.
- **Licensing (5 Dec 2026).** Only assets cleared for commercial use are published:
  s01–s13 (FLUX.2 [dev] outputs, commercial use permitted), Lucy's orb loop (Kenvio's own Lucy loop, already
  used on the live site and platform), the wordmark and Lucide icons (ISC). Lee's `lib-planned.jpg` and
  `lib-refurb.jpg` (Higgsfield images made for other clients) are excluded; Planned maintenance uses `s09.jpg`
  and Refurbishment `s02.jpg`. The draft film, its music and the stand-in voices are not used.
- **Legal identity, contact and shop link** come from `src/lib/business.js` (sole trader, info@kenvio.co.uk,
  address when confirmed, `SHOP_URL` once the Payhip pack is Visible).
- **Lucy on this page** answers only from the approved answers in `runtime.mjs` (`KB`); she is not
  connected to the platform.

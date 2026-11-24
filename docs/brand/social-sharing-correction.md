# Social-sharing image correction (proposed, not applied)

Status: awaiting Donna's approval. Nothing below has been changed.

## What is wrong today
The live site at kenvio.co.uk serves an Open Graph and Twitter share image that
is the retired "Apex Clarity" placeholder (file `9925713d5_Testerlogo.png` on
media.base44.com, the navy and gold "AC" mark with the strapline "Strategy.
Systems. Results."). The same file is set as the Organization logo in the
JSON-LD Base44 injects. The page description Base44 injects on every page is a
generic placeholder: "A high-performance digital hub for business
transformation, streamlining operations, compliance, and automated growth
strategies."

The repository is already correct: `index.html` and `src/components/common/SEO.jsx`
point at `https://kenvio.co.uk/brand/kenvio-share.png` (1200 x 630, Kenvio
wordmark and tagline), and that file is live on kenvio.co.uk. Base44's platform
SEO layer overrides the repository's tags at serve time, which is why the
correct code produces the wrong preview. No code change fixes this. The
correction is three Base44 app-setting changes.

## Proposed changes (Base44 website app only, no deploy needed for 1 and 3)
1. Set the app social image to `https://kenvio.co.uk/brand/kenvio-share.png`
   (API: POST /metadata/social-image). Takes effect within moments.
2. Set the app logo to `https://kenvio.co.uk/brand/kenvio-icon.png`
   (API: POST /metadata/update-logo). Shows on the published app after the
   next publish; used by link previews only when no social image is set.
3. Update SEO settings (API: PUT /seo/settings):
   - `platform_meta_injection_enabled: false`, so the title, description,
     Open Graph and Twitter tags come from the repository, which carries a
     complete, page-specific set.
   - `platform_jsonld_injection_enabled: false`, because `index.html` ships
     its own Organization JSON-LD with the Kenvio icon. Alternatively keep
     injection and set `organization_schema.logo` to the Kenvio icon URL.
   - `custom_json_ld: []`, removing a saved template that maps the Lead
     entity (name, phone, email) to Organization schema. Nothing should
     publish lead details as structured data.
   - Clear the three stale page overrides still titled "Apex Clarity WEBSITE"
     (Register, HealthCheck, PlatformTour, pages that no longer exist) by
     sending empty strings for title and description.
4. Set the app description (API: PATCH app `user_description`) to the Kenvio
   positioning sentence so Base44's generated llms.txt and fallbacks stop
   using the placeholder text.

## Verification after approval
Fetch kenvio.co.uk and confirm og:image, twitter:image, title and description
match the repository; re-run a link preview on LinkedIn and X. Confirm with
GET /seo/settings rather than the live page alone, as the docs advise.

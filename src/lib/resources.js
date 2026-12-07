import { SHOP_URL } from "@/lib/business";

// Kenvio Resources: paid digital toolkits sold and delivered through Payhip.
// Copy comes from workstream 08's approved listing (KR-049, storefront/listings/
// product-listings.md). Only products 08 has confirmed as approved and on sale may
// be added here. The Health Check and Site Management Checklist Bundle are NOT
// approved for sale and must not appear until 08 confirms them.

const IMG = "/resources/admin-pack";

export const ADMIN_PACK = {
  slug: "construction-administration-pack",
  path: "/resources/construction-administration-pack",
  title: "Construction Administration Pack",
  price: "£49",
  priceNote: "including applicable VAT",
  buyUrl: SHOP_URL,
  summary:
    "Nine linked registers, a live dashboard and five editable templates to keep RFIs, variations, dayworks, POs, subcontractors and expiry dates under control.",
  hook:
    "Unsigned daywork sheets. Variations done on a verbal say-so. An insurance certificate that expired last month. Admin gaps cost contractors money, and they're avoidable.",
  cover: { src: `${IMG}/cover.webp`, alt: "Construction Administration Pack: dashboard, registers and templates" },
  share: `https://kenvio.co.uk${IMG}/share.jpg`,
  gallery: [
    { src: `${IMG}/dashboard.webp`, alt: "Project dashboard showing revised contract value and revenue at risk", caption: "Project dashboard: revised contract value and revenue at risk" },
    { src: `${IMG}/variation-log.webp`, alt: "Variation log with every instruction, quote and agreed value", caption: "Variation log: every instruction, quote and agreed value" },
    { src: `${IMG}/expiry-tracker.webp`, alt: "Insurance, accreditation and certificate expiry tracker", caption: "Expiry tracker: insurance, accreditation and cards" },
    { src: `${IMG}/daywork-sheet.webp`, alt: "Client-ready daywork sheet, worked example", caption: "Client-ready daywork sheet" },
    { src: `${IMG}/weekly-site-report.webp`, alt: "Weekly site report template, worked example", caption: "Weekly site report" },
    { src: `${IMG}/user-guide.webp`, alt: "Illustrated user guide cover", caption: "Illustrated user guide" },
  ],
  registers: [
    ["Document & drawing register", "Always know the current revision"],
    ["RFI log", "Counts days open and flags anything older than 7 days"],
    ["Variation log", "Flags instructions without written confirmation"],
    ["Daywork log", "Tracks unsigned sheets and value claimed"],
    ["Purchase order log", "Committed spend and unmatched invoices"],
    ["Subcontractor register", "Pre-appointment checks with expiry warnings"],
    ["Insurance, accreditation & certificate expiry tracker", "Red and amber alerts"],
    ["CIS verification log", "Record HMRC verification results"],
    ["Weekly site report log", ""],
  ],
  templates: [
    "Meeting minutes",
    "Weekly site report",
    "Subcontractor onboarding checklist (13 points)",
    "Variation / instruction record",
    "Daywork sheet",
  ],
  facts: [
    ["Delivery", "Instant download as a ZIP file. Extract it before opening (Windows: right-click > Extract All; Mac: double-click)"],
    ["Available to", "UK customers"],
    ["Formats", "XLSX, DOCX and PDF"],
    ["Built for", "Microsoft Excel and Word; workbook also tested in LibreOffice Calc"],
    ["Licence", "Use and edit within your own business, unlimited projects and staff. No resale or sharing"],
  ],
  forWho:
    "UK contractors with 1–50 staff who don't have a document controller: planned works and responsive repairs contractors, and office, contracts and site managers.",
  notFor:
    "Teams needing live multi-user collaboration, mobile capture or automatic alerts.",
  important: [
    "Templates support good record keeping. They are not legal, contractual or health and safety advice and don't guarantee compliance. CIS verification must still be done with HMRC.",
    "You'll be asked to confirm immediate access at checkout, which means the 14-day cancellation right ends once you download. Faulty files are always fixed or refunded.",
    "Checkout, payment and download are handled by Payhip, with payment taken by Stripe. Terms of sale and the refund policy are shown before you pay.",
  ],
  faqs: [
    ["What do I get?", "One Excel workbook with a live dashboard and nine linked registers, five editable Word templates with print-ready PDFs, a worked example project and an illustrated PDF user guide, delivered as a single ZIP download."],
    ["Does it work in Google Sheets?", "It is built for Microsoft Excel and Word, and the workbook has also been tested in LibreOffice Calc. Google Sheets has not been tested."],
    ["Can my whole team use it?", "Yes. The licence covers your own business with unlimited projects and staff. You may not resell or share it outside your business."],
    ["How is it delivered?", "As an instant download from Payhip straight after payment. Extract the ZIP before opening the files."],
    ["Is this the Kenvio software?", "No. The pack is a set of spreadsheet and document templates. Kenvio is the operational control platform for UK contractors, for teams that want one connected system instead of separate files."],
  ],
};

/**
 * Payhip link with campaign tags. A visitor who arrived on a tagged campaign link keeps
 * its source, medium and campaign; otherwise the sale is tagged as coming from the
 * website. `placement` says which button was used. Reads only the current URL: nothing
 * is stored on the visitor's device.
 */
export function buyHref(placement) {
  if (!ADMIN_PACK.buyUrl) return null;
  const url = new URL(ADMIN_PACK.buyUrl);
  let incoming = new URLSearchParams();
  try {
    incoming = new URLSearchParams(window.location.search);
  } catch {
    // no window: keep the website defaults
  }
  url.searchParams.set("utm_source", incoming.get("utm_source") || "kenvio.co.uk");
  url.searchParams.set("utm_medium", incoming.get("utm_medium") || "website");
  url.searchParams.set("utm_campaign", incoming.get("utm_campaign") || "resources");
  url.searchParams.set("utm_content", placement);
  return url.toString();
}

// Route from a resource customer to a Kenvio demonstration, tagged so the enquiry's
// page address shows it came from the Resources section.
export const RESOURCE_DEMO_HREF =
  "/contact?type=demo&utm_source=website&utm_medium=resources&utm_campaign=admin-pack";

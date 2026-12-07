// Who operates the website. Owner confirmed 5 December 2026: Kenvio is the trading
// name of a UK sole trader. It is not a limited company.
// Every legal line on the site (footer, Terms, Privacy, Concept D home) reads from here.
export const BUSINESS = {
  legalLine: "Donna Sherriff, trading as Kenvio",
  owner: "Donna Sherriff",
  email: "info@kenvio.co.uk",
  // UK geographic business address (not a PO box), required for the trader disclosures.
  // Owner's residential address, used temporarily by her instruction (5 Dec 2026) until a
  // business address is arranged. It appears in the footer, Terms, Privacy and home page.
  address: "37 Ffynon y Maen, Pyle, CF33 6JE",
};

// Kenvio Resources shop: the Payhip direct product link for the Construction
// Administration Pack (KR-049, £49). Owner confirmed 7 Dec 2026 that it passed the live
// purchase, VAT, receipt, download and refund tests. While set, the Resources section
// (/resources) is linked from the header, footer and home page, and the Privacy Policy
// carries its Payhip/Stripe paragraph. Set to null to withdraw the shop. Never link to /shop.
export const SHOP_URL = "https://payhip.com/b/qQPwK";

// Customer sign-in for the Kenvio platform. Null until the platform is served from a
// Kenvio address (for example https://app.kenvio.co.uk). The platform's current
// base44.app address carries the old brand name, so it must never be linked from here.
// While null, no "Log in" link appears anywhere; set it and the header and footer show one.
export const PLATFORM_LOGIN_URL = null;

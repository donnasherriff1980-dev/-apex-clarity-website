import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import SEO from "@/components/common/SEO";
import CookieConsent from "@/components/common/CookieConsent";
import markup from "@/concept-d/markup.html?raw";
import { initConceptD } from "@/concept-d/runtime.mjs";
import "@/concept-d/concept-d.css";
import { BUSINESS, SHOP_URL } from "@/lib/business";

/**
 * Home page: Concept D, the Lucy-led design approved on 4 Dec 2026 (handover from Lee, QuickSite).
 * It is a full-screen app of its own, so it renders outside SiteLayout (no site header/footer);
 * its own site-links strip carries Platform, Pricing, H&S support, About, Contact and the legal pages.
 * Content switches: src/concept-d/features.mjs (release flags), src/concept-d/media.mjs (voice, film,
 * recordings). The previous home page (src/pages/Home.jsx) is kept for rollback.
 */
export default function ConceptDHome() {
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const root = ref.current;
    document.documentElement.classList.add("kd-on");
    const cleanup = initConceptD(root, { markup, navigate: (href) => navigate(href) });
    const links = root.querySelector(".sitelinks");
    if (links) {
      if (SHOP_URL) {
        const a = document.createElement("a");
        a.href = "/resources"; a.textContent = "Resources";
        links.querySelector(".sl-main")?.appendChild(a);
      }
      const legal = document.createElement("p");
      legal.className = "sl-copy";
      legal.textContent = `© 2026 ${BUSINESS.legalLine}${BUSINESS.address ? `, ${BUSINESS.address}` : ""}`;
      links.appendChild(legal);
    }
    return () => {
      cleanup();
      document.documentElement.classList.remove("kd-on");
    };
    // navigate is stable for the life of the router; re-initialising would restart Lucy.
  }, []);

  return (
    <>
      <SEO
        description="Kenvio is the operational control platform for UK contractors: projects, sites and jobs, people, documents, approvals, commercial control and health and safety in one connected system, with Lucy helping you see what needs attention."
        path="/"
      />
      <div ref={ref} className="kd" />
      <CookieConsent />
    </>
  );
}

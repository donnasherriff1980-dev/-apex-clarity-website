import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Check, Download, ShoppingCart } from "lucide-react";
import SEO from "@/components/common/SEO";
import { useDeclareHeaderSurface } from "@/lib/HeaderSurfaceContext";
import { ADMIN_PACK as P, buyHref, RESOURCE_DEMO_HREF } from "@/lib/resources";

/**
 * Kenvio Resources: practical toolkits for UK contractors, sold through Payhip.
 * Only products workstream 08 has confirmed as approved and on sale are listed
 * (see src/lib/resources.js). While SHOP_URL is null the page has nothing to sell,
 * so it is served noindex and is not linked from the navigation.
 */
export default function Resources() {
  useDeclareHeaderSurface("dark");
  const live = Boolean(P.buyUrl);

  return (
    <>
      <SEO
        title="Resources: Construction Admin Templates & Toolkits"
        description="Practical toolkits for UK contractors from Kenvio, starting with the Construction Administration Pack: Excel registers and Word templates for RFIs, variations, dayworks, subcontractors and expiry dates. £49, instant download."
        path="/resources"
        image={P.share}
        noIndex={!live}
      />

      <section className="pt-32 pb-16 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-xs font-bold text-teal uppercase tracking-widest mb-6 block">Kenvio Resources</span>
            <h1 className="text-4xl sm:text-5xl font-black text-white leading-[1.1] mb-6">
              Practical toolkits for <span className="gradient-text-brand">UK contractors.</span>
            </h1>
            <p className="text-white/55 text-lg leading-relaxed">
              Ready-to-use registers and templates that bring order to project administration, built by people who have run the work.
            </p>
          </motion.div>
        </div>
      </section>

      {live && (
        <section className="py-20 bg-canvas">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="bg-surface-raised rounded-3xl border border-hairline/10 overflow-hidden grid lg:grid-cols-2 shadow-sm"
            >
              <Link to={P.path} className="block bg-brand-dark p-4 md:p-6" aria-label={P.title}>
                <img src={P.cover.src} alt={P.cover.alt} width="1200" height="900" className="w-full h-auto block rounded-xl" decoding="async" />
              </Link>
              <div className="p-7 md:p-10 flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-teal mb-3">Available now</span>
                <h2 className="text-3xl md:text-4xl font-black text-ink mb-4 leading-tight">{P.title}</h2>
                <p className="text-ink-secondary leading-relaxed mb-6">{P.summary}</p>
                <ul className="space-y-2.5 mb-8">
                  {["Live dashboard: revenue at risk, open RFIs, expiring documents and “needs attention” lists", "9 linked registers: RFIs, variations, dayworks, POs, subcontractors, expiry dates and more", "5 editable Word templates with print-ready PDFs", "Complete worked example and illustrated user guide"].map((t) => (
                    <li key={t} className="flex gap-2.5 text-sm text-ink-secondary"><Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />{t}</li>
                  ))}
                </ul>
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-4xl font-black text-ink">{P.price}</span>
                  <span className="text-sm text-ink-secondary">{P.priceNote}</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                  <a href={buyHref("resources-hub")} rel="noopener">
                    <Button size="lg" className="bg-teal text-canvas hover:bg-teal/90 font-bold h-12 px-7 rounded-xl w-full sm:w-auto">
                      <ShoppingCart className="w-4 h-4 mr-2" /> Buy now
                    </Button>
                  </a>
                  <Link to={P.path}>
                    <Button size="lg" variant="outline" className="border-hairline/20 text-ink hover:bg-hairline/5 h-12 px-7 rounded-xl w-full sm:w-auto">
                      View details <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
                <p className="text-xs text-ink-secondary mt-4 flex items-center gap-2"><Download className="w-3.5 h-3.5" /> Instant download. Secure checkout by Payhip.</p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <section className="py-20 bg-surface">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-ink mb-4">More toolkits are on the way.</h2>
          <p className="text-ink-secondary leading-relaxed mb-8">
            And when you&apos;re ready to move beyond spreadsheets, Kenvio brings projects, sites, jobs, people, documents,
            approvals and health and safety into one connected system.
          </p>
          <Link to={RESOURCE_DEMO_HREF}>
            <Button size="lg" className="bg-ink text-canvas hover:bg-ink/90 font-bold h-12 px-7 rounded-xl">
              <Calendar className="w-4 h-4 mr-2" /> Book a Kenvio demo
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}

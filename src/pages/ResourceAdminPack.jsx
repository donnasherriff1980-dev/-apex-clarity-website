import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Calendar, Check, Download, FileSpreadsheet, FileText, BookOpen,
  ShieldCheck, X, ChevronDown, ShoppingCart,
} from "lucide-react";
import SEO from "@/components/common/SEO";
import { useDeclareHeaderSurface } from "@/lib/HeaderSurfaceContext";
import { ADMIN_PACK as P, buyHref, RESOURCE_DEMO_HREF } from "@/lib/resources";

function SectionLabel({ children }) {
  return <span className="text-xs font-bold uppercase tracking-widest mb-4 block text-teal">{children}</span>;
}

function BuyButton({ placement, className = "", children }) {
  const href = buyHref(placement);
  if (!href) return null;
  return (
    <a href={href} rel="noopener" className={className}>
      <Button size="lg" className="bg-teal text-canvas hover:bg-teal/90 font-bold h-14 px-8 text-base rounded-2xl w-full sm:w-auto">
        <ShoppingCart className="w-5 h-5 mr-2" /> {children || `Buy now · ${P.price}`}
      </Button>
    </a>
  );
}

// Product and FAQ structured data for search engines. Added on mount, removed on unmount.
function useProductJsonLd() {
  useEffect(() => {
    const data = [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: `Kenvio ${P.title}`,
        description: P.summary,
        image: [P.share, `https://kenvio.co.uk${P.cover.src}`],
        brand: { "@type": "Brand", name: "Kenvio" },
        url: `https://kenvio.co.uk${P.path}`,
        offers: {
          "@type": "Offer",
          price: "49.00",
          priceCurrency: "GBP",
          availability: "https://schema.org/InStock",
          url: P.buyUrl,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: P.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ];
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.dataset.kenvio = "product";
    el.textContent = JSON.stringify(data);
    document.head.appendChild(el);
    return () => el.remove();
  }, []);
}

function Gallery() {
  const [active, setActive] = useState(0);
  const shot = P.gallery[active];
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 md:p-4 shadow-2xl">
      <div className="rounded-lg overflow-hidden border border-white/10 bg-[#f4f3ef]">
        <img src={shot.src} alt={shot.alt} width="1200" height="900" className="w-full h-auto block" loading="lazy" decoding="async" />
      </div>
      <p className="px-1 pt-3 text-xs text-white/45">{shot.caption}. Example data shown is fictional.</p>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-3" role="tablist" aria-label="Pack previews">
        {P.gallery.map((g, i) => (
          <button
            key={g.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={g.caption}
            onClick={() => setActive(i)}
            className={`rounded-md overflow-hidden border transition-colors ${i === active ? "border-teal" : "border-white/10 hover:border-white/30"}`}
          >
            <img src={g.src} alt="" width="1200" height="900" className="w-full h-auto block" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ResourceAdminPack() {
  useDeclareHeaderSurface("dark");
  useProductJsonLd();

  return (
    <>
      <SEO
        title="Construction Administration Pack: RFI, Variation & Daywork Registers"
        description="Excel registers and Word templates for UK contractors: RFI log, variation log, daywork sheets, subcontractor onboarding, CIS log and expiry tracker. £49, instant download."
        path={P.path}
        image={P.share}
      />

      {/* 1. Hero */}
      <section className="pt-32 pb-20 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <nav aria-label="Breadcrumb" className="text-xs text-white/40 mb-6">
              <Link to="/resources" className="hover:text-white/70">Resources</Link> <span className="mx-1.5">/</span> <span className="text-white/60">{P.title}</span>
            </nav>
            <SectionLabel>Kenvio Resources</SectionLabel>
            <h1 className="text-4xl sm:text-5xl font-black text-white leading-[1.1] mb-6">
              Construction <span className="gradient-text-brand">Administration Pack</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed mb-8 max-w-xl">{P.summary}</p>
            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-5xl font-black text-white">{P.price}</span>
              <span className="text-sm text-white/50">{P.priceNote}</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <BuyButton placement="hero" />
              <a href="#whats-inside">
                <Button size="lg" variant="outline" className="border-hairline/15 text-white hover:bg-hairline/8 h-14 px-8 text-base rounded-2xl w-full sm:w-auto">
                  See what&apos;s inside
                </Button>
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/55">
              <li className="flex items-center gap-2"><Download className="w-4 h-4 text-teal" /> Instant download</li>
              <li className="flex items-center gap-2"><FileSpreadsheet className="w-4 h-4 text-teal" /> Excel, Word &amp; PDF</li>
              <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-teal" /> Secure checkout by Payhip</li>
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Gallery />
          </motion.div>
        </div>
      </section>

      {/* 2. The problem */}
      <section className="py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <SectionLabel>Why it exists</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-black text-ink mb-5">Project admin, under control in one workbook.</h2>
          <p className="text-lg text-ink-secondary leading-relaxed">{P.hook} The pack gives a small contractor a complete project admin system: a live dashboard, nine connected registers and the templates that go with them.</p>
        </div>
      </section>

      {/* 3. What's inside */}
      <section id="whats-inside" className="scroll-mt-24 py-24 bg-canvas">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <SectionLabel>What&apos;s inside</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-black text-ink mb-4">Everything in the pack.</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 bg-surface-raised rounded-2xl p-7 border border-hairline/10">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-teal/10 flex items-center justify-center"><FileSpreadsheet className="w-5 h-5 text-teal" /></div>
                <h3 className="font-bold text-ink text-lg">Excel workbook: live dashboard and 9 registers</h3>
              </div>
              <p className="text-sm text-ink-secondary mb-5">A live dashboard showing revenue at risk, open RFIs, expiring documents and &ldquo;needs attention&rdquo; lists, fed by:</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {P.registers.map(([name, note]) => (
                  <li key={name} className="flex gap-2.5 text-sm">
                    <Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                    <span><span className="font-semibold text-ink">{name}</span>{note && <span className="text-ink-secondary"> — {note}</span>}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-5">
              <div className="bg-surface-raised rounded-2xl p-7 border border-hairline/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-teal/10 flex items-center justify-center"><FileText className="w-5 h-5 text-teal" /></div>
                  <h3 className="font-bold text-ink">5 Word templates</h3>
                </div>
                <ul className="space-y-2">
                  {P.templates.map((t) => (
                    <li key={t} className="flex gap-2.5 text-sm text-ink-secondary"><Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />{t}</li>
                  ))}
                </ul>
                <p className="text-xs text-ink-secondary mt-4">Each with a print-ready PDF.</p>
              </div>
              <div className="bg-surface-raised rounded-2xl p-7 border border-hairline/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-teal/10 flex items-center justify-center"><BookOpen className="w-5 h-5 text-teal" /></div>
                  <h3 className="font-bold text-ink">PDF user guide</h3>
                </div>
                <p className="text-sm text-ink-secondary">Quick start, good-practice tips and data-protection notes, plus a complete worked example project.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Who it's for, and the facts */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          <div>
            <SectionLabel>Who it&apos;s for</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-black text-ink mb-6">Built for small contractors.</h2>
            <div className="space-y-4">
              <div className="flex gap-3"><Check className="w-5 h-5 text-teal shrink-0 mt-0.5" /><p className="text-ink-secondary leading-relaxed">{P.forWho}</p></div>
              <div className="flex gap-3"><X className="w-5 h-5 text-ink-secondary shrink-0 mt-0.5" /><p className="text-ink-secondary leading-relaxed"><span className="font-semibold text-ink">Not for:</span> {P.notFor}</p></div>
            </div>
          </div>
          <div className="bg-surface-raised rounded-2xl border border-hairline/10 p-7">
            <dl className="divide-y divide-hairline/10">
              <div className="flex justify-between gap-6 pb-4">
                <dt className="text-sm text-ink-secondary">Price</dt>
                <dd className="text-sm font-semibold text-ink text-right">{P.price}, {P.priceNote}</dd>
              </div>
              {P.facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-4">
                  <dt className="text-sm text-ink-secondary shrink-0">{k}</dt>
                  <dd className="text-sm font-semibold text-ink text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="pt-4"><BuyButton placement="details" className="block" /></div>
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-24 bg-canvas">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <SectionLabel>Questions</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-black text-ink">Before you buy</h2>
          </div>
          <div className="space-y-3">
            {P.faqs.map(([q, a]) => (
              <details key={q} className="group bg-surface-raised rounded-2xl border border-hairline/10 px-6 py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-ink">
                  {q}
                  <ChevronDown className="w-4 h-4 text-ink-secondary transition-transform group-open:rotate-180 shrink-0" />
                </summary>
                <p className="text-sm text-ink-secondary leading-relaxed mt-3">{a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 space-y-3">
            {P.important.map((t) => (
              <p key={t} className="text-xs text-ink-secondary leading-relaxed">{t}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Pathway to Kenvio */}
      <section className="py-28 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="relative max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <SectionLabel>When you outgrow spreadsheets</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">One connected system, not separate files.</h2>
          <p className="text-lg text-white/55 mb-10 max-w-xl mx-auto">
            Kenvio is the operational control platform for UK contractors: projects, sites and jobs, people, documents,
            approvals and health and safety in one place, with the evidence kept as the work is done.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyButton placement="footer-cta" />
            <Link to={RESOURCE_DEMO_HREF}>
              <Button size="lg" variant="outline" className="border-hairline/15 text-white hover:bg-hairline/8 h-14 px-8 text-base rounded-2xl w-full sm:w-auto">
                <Calendar className="w-5 h-5 mr-2" /> Book a Kenvio demo <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mobile purchase bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-canvas/95 backdrop-blur border-t border-hairline/10 px-4 py-3 flex items-center justify-between gap-3">
        <div className="leading-tight">
          <p className="text-sm font-bold text-ink">{P.price}</p>
          <p className="text-[11px] text-ink-secondary">{P.priceNote}</p>
        </div>
        <a href={buyHref("mobile-bar") || "#"} rel="noopener">
          <Button className="bg-teal text-canvas hover:bg-teal/90 font-bold rounded-xl h-11 px-5">
            <ShoppingCart className="w-4 h-4 mr-2" /> Buy now
          </Button>
        </a>
      </div>
      <div className="lg:hidden h-20 bg-brand-dark" aria-hidden="true" />
    </>
  );
}

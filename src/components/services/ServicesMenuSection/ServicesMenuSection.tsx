"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Home, Phone, Search, Sparkles, X } from "lucide-react";
import { ServiceCategoryKey, ServiceItem, formatDuration, formatPrice, servicePath } from "@/data/services";
import { useCatalog, useSite } from "@/components/content/SiteContentProvider";
import { mediaUrl } from "@/lib/media";
import { useBooking } from "@/components/layout/BookingDrawer/BookingDrawer";
import { cn } from "@/lib/utils";

type Tab = "all" | ServiceCategoryKey;

function ServiceCard({ item, index }: { item: ServiceItem; index: number }) {
  const { openBooking } = useBooking();
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="hg-shine group relative flex flex-col rounded-2xl border border-[rgba(197,141,100,0.16)] bg-gradient-to-br from-[#2a2019] to-[#1f1712] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[rgba(197,141,100,0.5)] hover:shadow-[0_18px_50px_-12px_rgba(197,141,100,0.25)]"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-brand text-[19px] leading-snug text-[#fffaf6]">
          <Link href={servicePath(item.slug)} className="after:absolute after:inset-0 after:content-['']">
            {item.name}
          </Link>
        </h3>
        <p className="shrink-0 font-brand text-xl text-[#e4bda2]">{formatPrice(item.price)}</p>
      </div>
      <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[rgba(245,233,224,0.62)]">{item.description}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[rgba(245,233,224,0.55)]">
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {formatDuration(item.duration)}</span>
          {item.popular && (
            <span className="rounded-full border border-[rgba(197,141,100,0.45)] bg-[rgba(197,141,100,0.1)] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#e4bda2]">
              Popular
            </span>
          )}
          {item.atHome && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(255,250,246,0.06)] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.15em]">
              <Home className="h-3 w-3" /> At home
            </span>
          )}
        </div>
        {/* Above the card-wide link, so it opens the booking form instead */}
        <button
          type="button"
          onClick={() => openBooking(item.slug)}
          className="relative z-[2] inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#c58d64] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1c1511] transition-all duration-300 hover:bg-[#e4bda2] hover:shadow-[0_0_24px_rgba(197,141,100,0.45)]"
        >
          Book <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.article>
  );
}

export function ServicesMenuSection() {
  const catalog = useCatalog();
  const SITE = useSite();
  const SERVICE_CATEGORIES = catalog.categories;
  const [active, setActive] = useState<Tab>("all");
  const [query, setQuery] = useState("");

  // /services#makeup opens that category (links from the home page).
  useEffect(() => {
    const pick = () => {
      const hash = window.location.hash.slice(1);
      if (SERVICE_CATEGORIES.some((c) => c.key === hash)) {
        setActive(hash as ServiceCategoryKey);
        document.getElementById("service-menu")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [SERVICE_CATEGORIES]);

  const visible = useMemo(() => {
    const pool = active === "all" ? SERVICE_CATEGORIES : SERVICE_CATEGORIES.filter((c) => c.key === active);
    const q = query.trim().toLowerCase();
    if (!q) return pool;
    return pool
      .map((c) => ({ ...c, items: c.items.filter((i) => `${i.name} ${i.description}`.toLowerCase().includes(q)) }))
      .filter((c) => c.items.length > 0);
  }, [active, query, SERVICE_CATEGORIES]);

  const total = SERVICE_CATEGORIES.reduce((n, c) => n + c.items.length, 0);

  return (
    <div id="service-menu" className="scroll-mt-20 bg-[#1c1511] text-[#f5e9e0]">
      {/* ── Header ── */}
      <header className="relative overflow-hidden px-6 pb-12 pt-20 text-center">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[rgba(197,141,100,0.16)] blur-[110px]" />
        <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="eyebrow mb-4">
          The HiGlow menu
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-brand text-[clamp(2.3rem,5.5vw,4rem)] leading-[1.05] text-[#fffaf6]"
        >
          {total} services, <span className="text-gradient-glow">one glow</span>
        </motion.h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[rgba(245,233,224,0.6)]">
          Transparent prices, no hidden charges. Tap <b className="text-[#e4bda2]">Book</b> on any service to pick a slot and pay online — or pay at your visit.
        </p>
      </header>

      {/* ── Filters & search ── */}
      <div className="sticky top-[57px] z-40 border-y border-[rgba(197,141,100,0.15)] bg-[rgba(28,21,17,0.92)] px-4 py-4 backdrop-blur-md xl:top-[65px]">
        <div className="mx-auto flex max-w-7xl flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:justify-between">
          <nav className="hide-scrollbar flex gap-2 overflow-x-auto" aria-label="Filter services">
            {[{ key: "all" as Tab, label: "All" }, ...SERVICE_CATEGORIES.map((c) => ({ key: c.key as Tab, label: c.title }))].map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setActive(t.key)}
                className={cn(
                  "relative whitespace-nowrap rounded-full px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                  active === t.key ? "text-[#1c1511]" : "text-[rgba(245,233,224,0.65)] hover:text-[#fffaf6]"
                )}
              >
                {active === t.key && (
                  <motion.span layoutId="menu-tab" className="absolute inset-0 rounded-full bg-gradient-to-r from-[#c58d64] to-[#e4bda2]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </nav>
          <div className="relative w-full shrink-0 lg:max-w-[280px]">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c58d64]" />
            <input
              type="search"
              placeholder="Search a service…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-full border border-[rgba(197,141,100,0.25)] bg-[rgba(255,250,246,0.03)] py-2.5 pl-11 pr-10 text-sm text-[#fffaf6] placeholder:text-[rgba(245,233,224,0.35)] outline-none transition-all focus:border-[#c58d64] focus:shadow-[0_0_0_4px_rgba(197,141,100,0.12)]"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgba(245,233,224,0.5)] hover:text-[#fffaf6]">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Menu ── */}
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        {visible.length === 0 && (
          <div className="py-24 text-center">
            <Sparkles className="mx-auto mb-4 h-8 w-8 text-[#c58d64]" />
            <p className="text-sm text-[rgba(245,233,224,0.55)]">No services found for “{query}”. Try another word, or call us.</p>
          </div>
        )}

        <div className="space-y-16">
          {visible.map((category) => (
            <section key={category.key} aria-labelledby={`cat-${category.key}`}>
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-[rgba(197,141,100,0.35)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={mediaUrl(category.image)} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c58d64]">{category.tagline}</p>
                    <h2 id={`cat-${category.key}`} className="font-brand text-3xl text-[#fffaf6]">{category.title}</h2>
                  </div>
                </div>
                <p className="max-w-md text-[13px] leading-relaxed text-[rgba(245,233,224,0.55)] sm:text-right">{category.description}</p>
              </div>
              <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {category.items.map((item, i) => <ServiceCard key={item.slug} item={item} index={i} />)}
                </AnimatePresence>
              </motion.div>
            </section>
          ))}
        </div>
      </main>

      {/* ── Help ── */}
      <footer className="border-t border-[rgba(197,141,100,0.15)] bg-gradient-coke px-6 py-14 text-center">
        <p className="font-serif-accent text-3xl italic text-[rgba(245,233,224,0.85)]">Not sure what to pick?</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-[rgba(245,233,224,0.6)]">Our beauty experts will suggest the right service for your hair and skin.</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a href={`tel:${SITE.phonesRaw[0]}`} className="hg-shine inline-flex items-center gap-2 rounded-full bg-[#c58d64] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#1c1511]">
            <Phone className="h-4 w-4" /> {SITE.phones[0]}
          </a>
          <a href={SITE.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[rgba(197,141,100,0.45)] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#e4bda2] transition-colors hover:bg-[rgba(197,141,100,0.1)]">
            WhatsApp us
          </a>
        </div>
      </footer>
    </div>
  );
}

export default ServicesMenuSection;

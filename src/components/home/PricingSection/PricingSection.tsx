"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { ServiceCategoryKey, formatDuration, formatPrice, servicePath } from "@/data/services";
import { useCatalog } from "@/components/content/SiteContentProvider";
import { Highlighted } from "@/components/ui/Highlighted/Highlighted";
import { useBooking } from "@/components/layout/BookingDrawer/BookingDrawer";
import { RevealText } from "@/components/ui/RevealText/RevealText";
import { cn } from "@/lib/utils";
import { mediaUrl } from "@/lib/media";

// Price list: every category, each service with its price and a Book button
// (home page, and location pages with their own heading).
export function PricingSection({ eyebrow = "Our prices", title, heading, subtitle = "Transparent pricing · No hidden charges · Pay online or at your visit" }: {
  eyebrow?: string;
  title?: React.ReactNode;
  // Admin → HiGlow → Our Services (Price List): heading + its highlight.
  heading?: { text: string; highlight?: string };
  subtitle?: string;
}) {
  const catalog = useCatalog();
  const [active, setActive] = useState<ServiceCategoryKey>(catalog.categories[0]?.key ?? "");
  const { openBooking } = useBooking();
  const category = catalog.categories.find((c) => c.key === active) ?? catalog.categories[0];
  if (!category) return null;

  return (
    <section className="relative overflow-hidden bg-[#1c1511] py-10 md:py-12">
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[rgba(197,141,100,0.14)] blur-[120px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[rgba(60,49,39,0.9)] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <RevealText>
            <div className="mb-4 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c58d64]" />
              <span className="eyebrow">{eyebrow}</span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c58d64]" />
            </div>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="font-brand text-[clamp(2.2rem,5vw,3.6rem)] leading-tight text-[#fffaf6]">
              {title ?? (heading ? <Highlighted text={heading.text} highlight={heading.highlight} /> : <>HiGlow <span className="text-gradient-glow">Salon Service</span> Price List</>)}
            </h2>
          </RevealText>
          <RevealText delay={0.18}>
            {subtitle && <p className="mt-3 text-xs uppercase tracking-[0.22em] text-[rgba(245,233,224,0.5)]">{subtitle}</p>}
          </RevealText>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Categories */}
          <div className="hide-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {catalog.categories.map((c, i) => {
              const isActive = c.key === active;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setActive(c.key)}
                  className={cn(
                    "relative flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors duration-300 lg:w-full",
                    isActive ? "text-[#fffaf6]" : "text-[rgba(245,233,224,0.6)] hover:bg-[rgba(197,141,100,0.06)] hover:text-[#fffaf6]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="price-tab"
                      className="absolute inset-0 rounded-xl border border-[rgba(197,141,100,0.45)] bg-gradient-to-r from-[rgba(197,141,100,0.22)] to-[rgba(197,141,100,0.05)]"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative font-brand text-sm text-[#c58d64]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative whitespace-nowrap text-[13px] font-medium tracking-wide">{c.title}</span>
                  <span className="relative ml-auto hidden text-[11px] text-[rgba(245,233,224,0.45)] lg:inline">{c.items.length}</span>
                </button>
              );
            })}
          </div>

          {/* Services */}
          <div className="relative min-h-[540px] overflow-hidden rounded-3xl border border-[rgba(197,141,100,0.18)] bg-[#231a15]">
            <AnimatePresence mode="wait">
              <motion.div
                key={category.key}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative h-40 overflow-hidden sm:h-48">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mediaUrl(category.image)} alt={category.title} className="h-full w-full object-cover opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#231a15] via-[rgba(35,26,21,0.6)] to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e4bda2]">{category.tagline}</p>
                    <h3 className="font-brand text-3xl text-[#fffaf6]">{category.title}</h3>
                  </div>
                </div>
                <ul className="grid gap-x-8 px-4 pb-6 sm:grid-cols-2 sm:px-6">
                  {category.items.map((item, i) => (
                    <motion.li
                      key={item.slug}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * i }}
                      className="group flex items-center gap-3 border-b border-dashed border-[rgba(197,141,100,0.14)] py-3.5"
                    >
                      <div className="min-w-0 flex-1">
                        <Link href={servicePath(item.slug)} className="block truncate text-[14px] text-[#fffaf6] transition-colors hover:text-[#e4bda2]">
                          {item.name}
                          {item.popular && <span className="ml-2 align-middle text-[8.5px] font-semibold uppercase tracking-[0.15em] text-[#c58d64]">★ Popular</span>}
                        </Link>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[rgba(245,233,224,0.45)]"><Clock className="h-3 w-3" /> {formatDuration(item.duration)}</p>
                      </div>
                      <span className="font-brand text-lg text-[#e4bda2]">{formatPrice(item.price)}</span>
                      <button
                        type="button"
                        onClick={() => openBooking(item.slug)}
                        aria-label={`Book ${item.name}`}
                        className="rounded-full border border-[rgba(197,141,100,0.4)] px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.15em] text-[#e4bda2] transition-all duration-300 hover:bg-[#c58d64] hover:text-[#1c1511]"
                      >
                        Book
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href="/services" className="hg-shine group inline-flex items-center gap-3 rounded-full border border-[rgba(197,141,100,0.45)] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#fffaf6] transition-colors hover:bg-[rgba(197,141,100,0.12)]">
            Explore the full menu <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PricingSection;

"use client";

import { motion } from "framer-motion";
import { ArrowRight, Tag } from "lucide-react";
import type { SiteContent } from "@/lib/content";
import { mediaUrl } from "@/lib/media";
import { formatPrice } from "@/data/services";
import { useCatalog } from "@/components/content/SiteContentProvider";
import { useBooking } from "@/components/layout/BookingDrawer/BookingDrawer";
import { Highlighted } from "@/components/ui/Highlighted/Highlighted";
import { RevealText } from "@/components/ui/RevealText/RevealText";

// Admin → HiGlow → Offers & Promotions. A card's button opens the booking
// form for its service (with the menu price).
export function OffersSection({ content }: { content: SiteContent["offers"] }) {
  const catalog = useCatalog();
  const { openBooking } = useBooking();
  const offers = content.items.filter((o) => o.active);
  if (offers.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-[#1c1511] py-10 md:py-12">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-[rgba(197,141,100,0.12)] blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <RevealText><p className="eyebrow mb-3">{content.eyebrow}</p></RevealText>
          <RevealText delay={0.08}>
            <h2 className="font-brand text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-tight text-[#fffaf6]">
              <Highlighted text={content.heading} highlight={content.highlight} />
            </h2>
          </RevealText>
          {content.description && (
            <RevealText delay={0.15}>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[rgba(245,233,224,0.65)]">{content.description}</p>
            </RevealText>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer, i) => {
            const service = offer.service ? catalog.bySlug(offer.service) : undefined;
            return (
              <motion.article
                key={`${offer.title}-${i}`}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8 }}
                className="hg-shine group relative flex flex-col overflow-hidden rounded-3xl border border-[rgba(197,141,100,0.22)] bg-[#231a15]"
              >
                <div className="relative h-52 overflow-hidden">
                  {offer.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={mediaUrl(offer.image)} alt={offer.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#231a15] via-[rgba(35,26,21,0.3)] to-transparent" />
                  {offer.badge && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#c58d64] to-[#e4bda2] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1c1511] shadow-[0_6px_20px_rgba(0,0,0,0.35)]">
                      <Tag className="h-3 w-3" /> {offer.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-brand text-2xl font-bold text-[#fffaf6]">{offer.title}</h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[rgba(245,233,224,0.65)]">{offer.description}</p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    {service && <span className="font-brand text-2xl text-[#e4bda2]">{formatPrice(service.price)}</span>}
                    <button
                      type="button"
                      onClick={() => openBooking(service?.slug)}
                      className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#c58d64] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1c1511] transition-all duration-300 hover:bg-[#e4bda2] hover:shadow-[0_0_24px_rgba(197,141,100,0.45)]"
                    >
                      {offer.buttonLabel || "Book now"} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default OffersSection;

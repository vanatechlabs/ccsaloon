"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Crown, Gem, Heart, Home } from "lucide-react";
import { ServiceItem, categoryByKey, formatDuration, formatPrice, serviceBySlug, servicePath } from "@/data/services";
import { useBooking } from "@/components/layout/BookingDrawer/BookingDrawer";
import { RevealText } from "@/components/ui/RevealText/RevealText";

// Highlighted packages, with what each one covers.
const HIGHLIGHTS: { slug: string; icon: typeof Crown; perks: string[]; featured?: boolean }[] = [
  { slug: "glow-glam-package", icon: Gem, perks: ["Facial of your choice", "Arms, legs & underarms wax", "Threading", "Hair spa"] },
  { slug: "bridal-beauty-package", icon: Crown, perks: ["Bridal makeup & hairstyling", "Saree / lehenga draping", "Manicure & pedicure", "Pre-bridal skin prep"], featured: true },
  { slug: "party-ready-package", icon: Heart, perks: ["Skin clean-up", "Party makeup with lashes", "Event hairstyling", "Touch-up kit tips"] },
];

function PackageCard({ service, icon: Icon, perks, featured, index }: { service: ServiceItem; icon: typeof Crown; perks: string[]; featured?: boolean; index: number }) {
  const { openBooking } = useBooking();
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      className={
        featured
          ? "hg-shine relative flex flex-col rounded-3xl bg-gradient-to-b from-[#4a3c30] via-[#3c3127] to-[#2a2019] p-8 shadow-[0_30px_80px_-20px_rgba(197,141,100,0.35)] ring-1 ring-[rgba(228,189,162,0.5)] lg:-mt-6 lg:mb-6"
          : "hg-shine relative flex flex-col rounded-3xl border border-[rgba(197,141,100,0.2)] bg-[#231a15] p-8"
      }
    >
      {featured && (
        <span className="absolute right-6 top-6 rounded-full bg-gradient-to-r from-[#c58d64] to-[#e4bda2] px-4 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1c1511]">
          Most loved
        </span>
      )}
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(197,141,100,0.15)] text-[#e4bda2] ring-1 ring-[rgba(197,141,100,0.35)]">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 font-brand text-2xl text-[#fffaf6]">{service.name}</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-[rgba(245,233,224,0.62)]">{service.description}</p>
      <p className="mt-5 font-brand text-4xl text-[#e4bda2]">
        {formatPrice(service.price)}
        <span className="ml-2 font-sans text-xs text-[rgba(245,233,224,0.5)]">· {formatDuration(service.duration)}</span>
      </p>
      <ul className="mt-6 flex-1 space-y-2.5">
        {perks.map((perk) => (
          <li key={perk} className="flex items-center gap-2.5 text-sm text-[rgba(245,233,224,0.8)]">
            <Check className="h-4 w-4 shrink-0 text-[#c58d64]" /> {perk}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={() => openBooking(service.slug)}
          className={
            featured
              ? "flex-1 rounded-full bg-gradient-to-r from-[#c58d64] to-[#e4bda2] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1c1511] transition-shadow hover:shadow-[0_0_30px_rgba(197,141,100,0.5)]"
              : "flex-1 rounded-full bg-[#c58d64] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1c1511] transition-colors hover:bg-[#e4bda2]"
          }
        >
          Book package
        </button>
        <Link href={servicePath(service.slug)} aria-label={`About ${service.name}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(197,141,100,0.4)] text-[#e4bda2] transition-colors hover:bg-[rgba(197,141,100,0.12)]">
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.article>
  );
}

export function PackagesSection() {
  const atHome = categoryByKey("at-home");
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#1c1511] via-[#231a15] to-[#1c1511] py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-[rgba(197,141,100,0.12)] blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-14 text-center">
          <RevealText><p className="eyebrow mb-3">Packages &amp; combos</p></RevealText>
          <RevealText delay={0.08}>
            <h2 className="font-brand text-[clamp(2.2rem,5vw,3.6rem)] leading-tight text-[#fffaf6]">
              More glow, <span className="text-gradient-glow">better value</span>
            </h2>
          </RevealText>
          <RevealText delay={0.15}>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[rgba(245,233,224,0.6)]">Bundle your favourite services in one relaxed visit — and save more than booking them one by one.</p>
          </RevealText>
        </div>

        <div className="grid gap-6 pt-4 lg:grid-cols-3">
          {HIGHLIGHTS.map((h, i) => {
            const service = serviceBySlug(h.slug);
            return service ? <PackageCard key={h.slug} service={service} icon={h.icon} perks={h.perks} featured={h.featured} index={i} /> : null;
          })}
        </div>

        {/* Salon at home */}
        <RevealText delay={0.1}>
          <div className="relative mt-16 overflow-hidden rounded-3xl bg-gradient-coke ring-1 ring-[rgba(197,141,100,0.3)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={atHome.image} alt="" className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-35 md:block [mask-image:linear-gradient(to_left,black,transparent)]" />
            <div className="relative grid gap-8 p-8 md:grid-cols-[1.1fr_1fr] md:p-12">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[rgba(197,141,100,0.15)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e4bda2]">
                  <Home className="h-3.5 w-3.5" /> Salon at home
                </span>
                <h3 className="mt-4 font-brand text-[clamp(1.9rem,4vw,2.8rem)] leading-tight text-[#fffaf6]">HiGlow comes to your doorstep</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[rgba(245,233,224,0.7)]">{atHome.description}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[rgba(245,233,224,0.5)]">Ghaziabad · Noida · Greater Noida · Delhi</p>
              </div>
              <div className="space-y-3">
                {atHome.items.map((item) => (
                  <Link
                    key={item.slug}
                    href={servicePath(item.slug)}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-[rgba(197,141,100,0.2)] bg-[rgba(28,21,17,0.6)] px-5 py-4 backdrop-blur transition-all duration-300 hover:border-[rgba(197,141,100,0.55)] hover:bg-[rgba(28,21,17,0.8)]"
                  >
                    <div>
                      <p className="font-brand text-lg text-[#fffaf6]">{item.name}</p>
                      <p className="text-xs text-[rgba(245,233,224,0.55)]">{formatDuration(item.duration)}</p>
                    </div>
                    <span className="flex items-center gap-2 font-brand text-xl text-[#e4bda2]">
                      {formatPrice(item.price)} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </RevealText>
      </div>
    </section>
  );
}

export default PackagesSection;

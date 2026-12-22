import Link from "next/link";
import { ArrowRight, BadgeCheck, ChevronDown, Clock, CreditCard, Home, MapPin, Phone, ShieldCheck, Sparkles, Store } from "lucide-react";
import type { Site } from "@/data/site";
import type { SiteContent } from "@/lib/content";
import type { Faq } from "@/data/locations";
import type { HomeCity } from "@/lib/higlowApi";
import { BookButton } from "@/components/booking/BookButton";
import { BookingForm } from "@/components/booking/BookingForm";
import { PricingSection } from "@/components/home/PricingSection/PricingSection";
import { QuickBookSection } from "@/components/home/QuickBookSection/QuickBookSection";
import { RevealText } from "@/components/ui/RevealText/RevealText";

interface LinkItem {
  name: string;
  href: string;
  note?: string;
}

export interface LocalLandingProps {
  h1: string;
  eyebrow: string;
  lead: string;
  paragraphs: string[];
  highlights: string[];
  breadcrumbs: LinkItem[];
  image: string;
  // Short place name for headings ("Indirapuram", "Noida", "Delhi NCR").
  place: string;
  // Our salon is here (otherwise the page leads with salon at home).
  salon: boolean;
  form: { defaultCity?: HomeCity; addressHint?: string };
  areas?: { title: string; links: LinkItem[] };
  others: { title: string; links: LinkItem[] };
  faqs: Faq[];
  site: Site;
  // Admin → HiGlow → Quick Book (shown under the hero when it's on).
  quickBook: SiteContent["quickBook"];
}

const PROMISES = [
  { icon: BadgeCheck, title: "Verified beauticians", text: "Trained, background-checked HiGlow experts." },
  { icon: ShieldCheck, title: "Sanitised kits", text: "Single-use disposables and clean tools, every visit." },
  { icon: Sparkles, title: "Branded products", text: "Premium products for hair, skin and nails." },
  { icon: CreditCard, title: "Pay your way", text: "Pay online by UPI or card, or after the service." },
];

// Shared layout for the Delhi NCR, city and area landing pages.
export function LocalLanding(props: LocalLandingProps) {
  const { h1, eyebrow, lead, paragraphs, highlights, breadcrumbs, image, place, salon, form, areas, others, faqs, site, quickBook } = props;

  return (
    <div className="bg-[#1c1511] text-[#f5e9e0]">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={h1} className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(28,21,17,0.5)] via-[rgba(28,21,17,0.8)] to-[#1c1511]" />
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[rgba(197,141,100,0.25)] blur-[110px]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 md:pt-20">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[rgba(245,233,224,0.6)]">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.href} className="flex items-center gap-2">
                {i > 0 && <span>/</span>}
                {i === breadcrumbs.length - 1 ? (
                  <span className="text-[#e4bda2]">{crumb.name}</span>
                ) : (
                  <Link href={crumb.href} className="hover:text-[#e4bda2]">{crumb.name}</Link>
                )}
              </span>
            ))}
          </nav>
          <div className="max-w-3xl animate-rise">
            <p className="eyebrow mb-3 flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> {eyebrow}</p>
            <h1 className="font-brand text-[clamp(2.2rem,5.5vw,4.2rem)] font-bold leading-[1.05] text-[#fffaf6]">{h1}</h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[rgba(245,233,224,0.78)]">{lead}</p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {highlights.map((h) => (
                <li key={h} className="inline-flex items-center gap-2 rounded-full border border-[rgba(197,141,100,0.3)] bg-[rgba(28,21,17,0.6)] px-4 py-2 text-[13px] text-[#fffaf6] backdrop-blur">
                  <BadgeCheck className="h-4 w-4 text-[#e4bda2]" /> {h}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton className="hg-shine animate-glow inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b9784f] via-[#e4bda2] to-[#c58d64] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#1c1511]">
                Book in {place} <ArrowRight className="h-4 w-4" />
              </BookButton>
              <a href={`tel:${site.phonesRaw[0]}`} className="inline-flex items-center gap-2 rounded-full border border-[rgba(197,141,100,0.45)] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#e4bda2] transition-colors hover:bg-[rgba(197,141,100,0.12)]">
                <Phone className="h-4 w-4" /> {site.phones[0]}
              </a>
            </div>
          </div>
        </div>
      </section>

      {quickBook.visible && <QuickBookSection content={quickBook} place={place} overlap={false} />}

      {/* ── About this place ── */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <RevealText>
          <h2 className="font-brand text-3xl font-bold text-[#fffaf6]">Beauty salon &amp; salon at home in {place}</h2>
          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[rgba(245,233,224,0.72)]">
            {paragraphs.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          </div>
          <div className="mt-6 flex flex-wrap gap-3 text-[13px]">
            <span className="inline-flex items-center gap-2 rounded-xl bg-[rgba(197,141,100,0.12)] px-4 py-2.5 ring-1 ring-[rgba(197,141,100,0.25)]">
              {salon ? <Store className="h-4 w-4 text-[#e4bda2]" /> : <Home className="h-4 w-4 text-[#e4bda2]" />}
              {salon ? "Salon visit or salon at home" : "Salon at home · salon in Raj Nagar, Ghaziabad"}
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl bg-[rgba(197,141,100,0.12)] px-4 py-2.5 ring-1 ring-[rgba(197,141,100,0.25)]">
              <Clock className="h-4 w-4 text-[#e4bda2]" /> {site.hours}
            </span>
          </div>
        </RevealText>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PROMISES.map(({ icon: Icon, title, text }, i) => (
            <RevealText key={title} delay={i * 0.08}>
              <div className="hg-shine h-full rounded-2xl border border-[rgba(197,141,100,0.18)] bg-[#231a15] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[rgba(197,141,100,0.45)]">
                <Icon className="h-6 w-6 text-[#e4bda2]" />
                <p className="mt-3 font-semibold text-[#fffaf6]">{title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-[rgba(245,233,224,0.6)]">{text}</p>
              </div>
            </RevealText>
          ))}
        </div>
      </section>

      {/* ── Prices ── */}
      <PricingSection eyebrow={`Salon prices in ${place}`} title={<>Salon Services in <span className="text-gradient-glow">{place}</span></>} />

      {/* ── Booking ── */}
      <section id="book" className="relative scroll-mt-24 overflow-hidden py-20">
        <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-[rgba(197,141,100,0.12)] blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)]">
          <RevealText>
            <p className="eyebrow mb-3">Book online</p>
            <h2 className="font-brand text-[clamp(2rem,4vw,3rem)] font-bold leading-tight text-[#fffaf6]">
              Book a beautician in <span className="text-gradient-glow">{place}</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[rgba(245,233,224,0.65)]">
              Choose any service, a date and a time slot. We call to confirm and send your booking on WhatsApp.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Takes about a minute", "Pay online by UPI / card, or after the service", "Free rescheduling — just call or WhatsApp us", "Same price at the salon and at home"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[rgba(245,233,224,0.8)]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c58d64] text-[#1c1511]"><BadgeCheck className="h-3.5 w-3.5" /></span>
                  {t}
                </li>
              ))}
            </ul>
          </RevealText>
          <div className="rounded-3xl border border-[rgba(197,141,100,0.3)] bg-[#231a15] p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
            <BookingForm defaultCity={form.defaultCity} defaultVisit={salon ? "SALON" : "HOME"} addressHint={form.addressHint} />
          </div>
        </div>
      </section>

      {/* ── Areas ── */}
      {areas && areas.links.length > 0 && (
        <section className="border-t border-[rgba(197,141,100,0.15)] bg-gradient-coke py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <RevealText>
              <h2 className="font-brand text-3xl font-bold text-[#fffaf6]">{areas.title}</h2>
            </RevealText>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {areas.links.map((link, i) => (
                <RevealText key={link.href} delay={Math.min(i, 8) * 0.04}>
                  <Link
                    href={link.href}
                    className="hg-shine group flex h-full items-start justify-between gap-4 rounded-2xl border border-[rgba(197,141,100,0.18)] bg-[rgba(28,21,17,0.55)] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[rgba(197,141,100,0.5)]"
                  >
                    <div>
                      <p className="flex items-center gap-2 font-brand text-lg font-bold text-[#fffaf6]"><MapPin className="h-4 w-4 text-[#c58d64]" /> {link.name}</p>
                      {link.note && <p className="mt-1.5 text-[13px] leading-relaxed text-[rgba(245,233,224,0.6)]">{link.note}</p>}
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#e4bda2] transition-transform group-hover:translate-x-1" />
                  </Link>
                </RevealText>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQs ── */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <RevealText>
          <p className="eyebrow mb-3 text-center">FAQs</p>
          <h2 className="text-center font-brand text-3xl font-bold text-[#fffaf6]">Questions about HiGlow in {place}</h2>
        </RevealText>
        <div className="mt-8 divide-y divide-[rgba(197,141,100,0.15)] rounded-2xl border border-[rgba(197,141,100,0.18)]">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium text-[#fffaf6]">
                {q}
                <ChevronDown className="h-4 w-4 shrink-0 text-[#c58d64] transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[rgba(245,233,224,0.65)]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Other places ── */}
      <section className="border-t border-[rgba(197,141,100,0.15)] px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow mb-4 text-center">{others.title}</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {others.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-[rgba(197,141,100,0.3)] px-4 py-2 text-[13px] text-[rgba(245,233,224,0.8)] transition-all duration-300 hover:border-[#c58d64] hover:bg-[rgba(197,141,100,0.12)] hover:text-[#fffaf6]"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

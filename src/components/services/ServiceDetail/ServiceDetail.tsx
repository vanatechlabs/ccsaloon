import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarCheck, Check, ChevronDown, Clock, CreditCard, Home, IndianRupee, Phone, Sparkles, Star, Store } from "lucide-react";
import { mediaUrl } from "@/lib/media";
import { ServiceCategory, ServiceItem, formatDuration, formatPrice, servicePath } from "@/data/services";
import { BookingForm } from "@/components/booking/BookingForm";
import { BookButton } from "@/components/booking/BookButton";
import { RevealText } from "@/components/ui/RevealText/RevealText";

const STEPS = [
  { icon: CalendarCheck, title: "Pick a slot", text: "Choose a date, time and salon or home visit." },
  { icon: CreditCard, title: "Pay your way", text: "Pay online with UPI or card, or pay at your visit." },
  { icon: Phone, title: "We confirm", text: "Our team calls you and sends the details on WhatsApp." },
  { icon: Sparkles, title: "Glow up", text: "Relax while our experts take care of you." },
];

function faqs(service: ServiceItem, phone: string) {
  return [
    {
      q: `How much does ${service.name} cost at HiGlow?`,
      a: `${service.name} is ${formatPrice(service.price)}, all inclusive — no hidden charges. You can pay online when you book, or at your visit.`,
    },
    {
      q: `How long does ${service.name} take?`,
      a: `About ${formatDuration(service.duration)}. Please arrive 5–10 minutes early for a salon visit; for a home visit our beautician arrives within your chosen slot.`,
    },
    {
      q: service.atHome ? "Which areas do you cover for home visits?" : "Can I get this service at home?",
      a: service.atHome
        ? "We cover Ghaziabad, Noida, Greater Noida and Delhi. Our beautician brings sanitised kits and all disposables."
        : "Yes — choose “At my home” in the booking form. We cover Ghaziabad, Noida, Greater Noida and Delhi.",
    },
    {
      q: "Can I reschedule or cancel my booking?",
      a: `Of course. Call or WhatsApp us on ${phone} with your booking ID and we'll move it or help you cancel.`,
    },
  ];
}

export function ServiceDetail({ service, category, phone }: { service: ServiceItem; category: ServiceCategory; phone: string }) {
  const related = category.items.filter((s) => s.slug !== service.slug).slice(0, 6);

  return (
    <div className="bg-[#1c1511] pb-20 text-[#f5e9e0] lg:pb-0">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mediaUrl(category.image)} alt={service.name} className="absolute inset-0 h-full w-full scale-105 object-cover opacity-40 [animation:hg-rise_1.4s_ease-out_both]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(28,21,17,0.55)] via-[rgba(28,21,17,0.8)] to-[#1c1511]" />
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[rgba(197,141,100,0.25)] blur-[100px]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 md:pt-20">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[rgba(245,233,224,0.6)]">
            <Link href="/" className="hover:text-[#e4bda2]">Home</Link><span>/</span>
            <Link href="/services" className="hover:text-[#e4bda2]">Services</Link><span>/</span>
            <Link href={`/services#${category.key}`} className="hover:text-[#e4bda2]">{category.title}</Link><span>/</span>
            <span className="text-[#e4bda2]">{service.name}</span>
          </nav>
          <div className="max-w-3xl animate-rise">
            <p className="eyebrow mb-3">{category.tagline}</p>
            <h1 className="font-brand text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.02] text-[#fffaf6]">
              {service.name}
              {service.popular && (
                <span className="ml-3 inline-flex translate-y-[-0.6em] items-center gap-1 rounded-full border border-[rgba(197,141,100,0.5)] bg-[rgba(197,141,100,0.12)] px-3 py-1 align-middle font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e4bda2]">
                  <Star className="h-3 w-3 fill-current" /> Popular
                </span>
              )}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[rgba(245,233,224,0.75)]">{service.description} {category.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {[
                { icon: IndianRupee, label: formatPrice(service.price).replace("₹", "") },
                { icon: Clock, label: `About ${formatDuration(service.duration)}` },
                service.atHome ? { icon: Home, label: "At your home" } : { icon: Store, label: "Salon or home" },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2 rounded-full border border-[rgba(197,141,100,0.3)] bg-[rgba(28,21,17,0.6)] px-4 py-2 text-sm text-[#fffaf6] backdrop-blur">
                  <Icon className="h-4 w-4 text-[#e4bda2]" /> {label}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3 lg:hidden">
              <BookButton serviceSlug={service.slug} className="hg-shine animate-glow inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b9784f] via-[#e4bda2] to-[#c58d64] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#1c1511]">
                Book now · {formatPrice(service.price)} <ArrowRight className="h-4 w-4" />
              </BookButton>
            </div>
          </div>
        </div>
      </section>

      {/* ── Content + booking ── */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_460px]">
        <div className="min-w-0 space-y-14">
          <RevealText>
            <h2 className="font-brand text-3xl text-[#fffaf6]">What&apos;s included</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {category.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-[rgba(197,141,100,0.15)] bg-[rgba(255,250,246,0.03)] p-4 text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c58d64] text-[#1c1511]"><Check className="h-3 w-3" strokeWidth={3} /></span>
                  {item}
                </li>
              ))}
            </ul>
          </RevealText>

          <RevealText>
            <h2 className="font-brand text-3xl text-[#fffaf6]">Why HiGlow</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {category.benefits.map((benefit) => (
                <div key={benefit} className="hg-shine flex items-center gap-3 rounded-xl bg-gradient-to-br from-[rgba(197,141,100,0.14)] to-transparent p-4 text-sm ring-1 ring-[rgba(197,141,100,0.18)]">
                  <BadgeCheck className="h-5 w-5 shrink-0 text-[#e4bda2]" /> {benefit}
                </div>
              ))}
            </div>
          </RevealText>

          <RevealText>
            <h2 className="font-brand text-3xl text-[#fffaf6]">How booking works</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="relative rounded-2xl border border-[rgba(197,141,100,0.15)] bg-[#231a15] p-5">
                  <span className="absolute right-4 top-3 font-brand text-4xl text-[rgba(197,141,100,0.15)]">0{i + 1}</span>
                  <Icon className="h-6 w-6 text-[#e4bda2]" />
                  <p className="mt-3 font-semibold text-[#fffaf6]">{title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[rgba(245,233,224,0.6)]">{text}</p>
                </li>
              ))}
            </ol>
          </RevealText>

          <RevealText>
            <h2 className="font-brand text-3xl text-[#fffaf6]">Questions, answered</h2>
            <div className="mt-5 divide-y divide-[rgba(197,141,100,0.15)] rounded-2xl border border-[rgba(197,141,100,0.18)]">
              {faqs(service, phone).map(({ q, a }) => (
                <details key={q} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium text-[#fffaf6]">
                    {q}
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#c58d64] transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[rgba(245,233,224,0.65)]">{a}</p>
                </details>
              ))}
            </div>
          </RevealText>
        </div>

        {/* Booking card */}
        <aside id="book" className="min-w-0 scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
          <div className="relative overflow-hidden rounded-3xl border border-[rgba(197,141,100,0.3)] bg-[#231a15] p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[rgba(197,141,100,0.2)] blur-[80px]" />
            <div className="relative mb-6 flex items-end justify-between gap-4 border-b border-[rgba(197,141,100,0.18)] pb-5">
              <div>
                <p className="eyebrow text-[10px]">Book this service</p>
                <p className="mt-1 font-brand text-2xl text-[#fffaf6]">{service.name}</p>
              </div>
              <p className="font-brand text-3xl text-[#e4bda2]">{formatPrice(service.price)}</p>
            </div>
            <div className="relative">
              <BookingForm initialSlug={service.slug} lockService />
            </div>
          </div>
        </aside>
      </section>

      {/* ── Related ── */}
      {related.length > 0 && (
        <section className="border-t border-[rgba(197,141,100,0.15)] bg-gradient-coke py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-2">More in {category.title}</p>
                <h2 className="font-brand text-3xl text-[#fffaf6]">You may also love</h2>
              </div>
              <Link href={`/services#${category.key}`} className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e4bda2] hover:gap-3 transition-all">
                See all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, i) => (
                <RevealText key={item.slug} delay={i * 0.06}>
                  <Link
                    href={servicePath(item.slug)}
                    className="hg-shine group flex h-full items-center justify-between gap-4 rounded-2xl border border-[rgba(197,141,100,0.18)] bg-[rgba(28,21,17,0.55)] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[rgba(197,141,100,0.5)]"
                  >
                    <div>
                      <p className="font-brand text-lg text-[#fffaf6]">{item.name}</p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-[rgba(245,233,224,0.55)]"><Clock className="h-3.5 w-3.5" /> {formatDuration(item.duration)}</p>
                    </div>
                    <span className="flex items-center gap-2 font-brand text-xl text-[#e4bda2]">
                      {formatPrice(item.price)} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </RevealText>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile: a booking bar that stays in reach */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(197,141,100,0.25)] bg-[rgba(28,21,17,0.95)] px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3 pl-14">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#fffaf6]">{service.name}</p>
            <p className="font-brand text-lg leading-none text-[#e4bda2]">{formatPrice(service.price)}</p>
          </div>
          <BookButton serviceSlug={service.slug} className="hg-shine shrink-0 rounded-full bg-[#c58d64] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1c1511]">
            Book now
          </BookButton>
        </div>
      </div>
    </div>
  );
}

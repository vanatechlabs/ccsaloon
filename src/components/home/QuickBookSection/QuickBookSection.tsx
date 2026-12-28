"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CheckCircle2, ChevronDown, Loader2, PhoneCall, Sparkles, UserRound } from "lucide-react";
import type { SiteContent } from "@/lib/content";
import { createQuickBooking } from "@/lib/higlowApi";
import { useCatalog } from "@/components/content/SiteContentProvider";
import { Highlighted } from "@/components/ui/Highlighted/Highlighted";
import { cn } from "@/lib/utils";

const NOT_SURE = "Not sure — call me";

const inputCls =
  "h-11 w-full rounded-md border border-[rgba(197,141,100,0.22)] bg-[rgba(255,250,246,0.04)] pl-9 pr-3 text-[13px] text-[#fffaf6] placeholder:text-[rgba(245,233,224,0.4)] outline-none transition-all hover:border-[rgba(197,141,100,0.4)] focus:border-[#c58d64] focus:bg-[rgba(255,250,246,0.07)] focus:shadow-[0_0_0_3px_rgba(197,141,100,0.14)]";
const iconCls = "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c58d64]";
const TRUST = ["Free call back", "Slots 10 AM – 9 PM", "No spam, ever"];

// Admin → HiGlow → Quick Book: name + mobile + service, and our team calls
// back (Enquiry Section → HiGlow Quick Booking). `place` adds the area on
// location pages.
export function QuickBookSection({ content, place, overlap = true }: { content: SiteContent["quickBook"]; place?: string; overlap?: boolean }) {
  const catalog = useCatalog();
  const pathname = usePathname();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) return setError("Please enter your name");
    if (!/^[6-9]\d{9}$/.test(phone)) return setError("Enter a valid 10-digit mobile number");
    setSending(true);
    try {
      const res = await createQuickBooking({
        name: name.trim(),
        phone,
        serviceName: service || NOT_SURE,
        ...(place && { message: `Area: ${place}` }),
        page: pathname,
      });
      setDone(res.referenceNo);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your request. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className={cn("relative z-40 px-4 sm:px-6", overlap ? "-mt-20" : "py-6")}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto grid max-w-6xl gap-6 overflow-hidden rounded-lg border border-[rgba(197,141,100,0.28)] bg-[linear-gradient(135deg,#34271f_0%,#211914_55%,#1a1410_100%)] p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(242,210,189,0.08)] md:px-8 md:py-5 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.72fr)] lg:items-center lg:gap-6"
      >
        {/* rose-gold light along the top edge and a soft glow behind the heading */}
        <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#e4bda2] to-transparent opacity-70" />
        <span aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[rgba(197,141,100,0.14)] blur-[80px]" />
        <span aria-hidden className="pointer-events-none absolute left-0 top-6 bottom-6 w-[3px] rounded-r bg-gradient-to-b from-[#e4bda2] via-[#c58d64] to-transparent" />

        <div className="relative">
          <p className="eyebrow mb-2 flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full border border-[rgba(197,141,100,0.45)] bg-[rgba(197,141,100,0.12)]">
              <PhoneCall className="h-3 w-3" />
            </span>
            {content.eyebrow}
          </p>
          <h2 className="font-brand text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-tight text-[#fffaf6]">
            <Highlighted text={content.heading} highlight={content.highlight} />
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-[rgba(245,233,224,0.65)]">{content.description}</p>
        </div>

        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative flex items-center gap-4 rounded-md border border-[rgba(197,141,100,0.35)] bg-[rgba(197,141,100,0.1)] p-5"
            >
              <CheckCircle2 className="h-10 w-10 shrink-0 text-[#e4bda2]" />
              <div>
                <p className="font-brand text-xl font-bold text-[#fffaf6]">Request received!</p>
                <p className="text-sm text-[rgba(245,233,224,0.7)]">Reference <b className="text-[#e4bda2]">{done}</b> — our beauty expert will call you shortly.</p>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={submit}
              noValidate
              className="relative grid gap-3 sm:grid-cols-2 lg:gap-x-3 lg:gap-y-2.5 lg:border-l lg:border-[rgba(197,141,100,0.16)] lg:pl-6"
            >
              <label className="relative">
                <UserRound className={iconCls} />
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" maxLength={80} className={inputCls} aria-label="Your name" />
              </label>
              <label className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[12.5px] font-semibold text-[#c58d64]">+91</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="Mobile number"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  className={cn(inputCls, "pl-10")}
                  aria-label="Mobile number"
                />
              </label>
              <label className="relative">
                <Sparkles className={iconCls} />
                <select value={service} onChange={(e) => setService(e.target.value)} className={cn(inputCls, "cursor-pointer appearance-none truncate pr-8")} aria-label="Service">
                  <option value="" className="bg-[#231a15]">{NOT_SURE}</option>
                  {catalog.categories.map((c) => (
                    <optgroup key={c.key} label={c.title} className="bg-[#231a15] text-[#e4bda2]">
                      {c.items.map((s) => <option key={s.slug} value={s.name} className="bg-[#231a15] text-[#fffaf6]">{s.name}</option>)}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[rgba(228,189,162,0.7)]" />
              </label>
              <button
                type="submit"
                disabled={sending}
                className="hg-shine group flex h-11 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#b9784f] via-[#e4bda2] to-[#c58d64] px-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1c1511] shadow-[0_10px_24px_-10px_rgba(197,141,100,0.8)] transition-shadow hover:shadow-[0_12px_28px_-8px_rgba(228,189,162,0.9)] disabled:opacity-60"
              >
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <PhoneCall className="h-3.5 w-3.5" />}
                {content.buttonLabel}
              </button>
              {error ? (
                <p role="alert" className="text-xs text-red-300 sm:col-span-2">{error}</p>
              ) : (
                <ul className="hidden flex-wrap items-center gap-x-5 gap-y-1 sm:col-span-2 sm:flex">
                  {TRUST.map((t) => (
                    <li key={t} className="flex items-center gap-1.5 text-[11.5px] text-[rgba(245,233,224,0.6)]">
                      <Check className="h-3.5 w-3.5 text-[#c58d64]" strokeWidth={2.5} /> {t}
                    </li>
                  ))}
                </ul>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export default QuickBookSection;

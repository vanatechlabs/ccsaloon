"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, PhoneCall } from "lucide-react";
import type { SiteContent } from "@/lib/content";
import { createQuickBooking } from "@/lib/higlowApi";
import { useCatalog } from "@/components/content/SiteContentProvider";
import { Highlighted } from "@/components/ui/Highlighted/Highlighted";
import { cn } from "@/lib/utils";

const NOT_SURE = "Not sure — call me";

const inputCls =
  "w-full rounded-xl border border-[rgba(197,141,100,0.25)] bg-[rgba(255,250,246,0.05)] px-4 py-3 text-sm text-[#fffaf6] placeholder:text-[rgba(245,233,224,0.4)] outline-none transition-all focus:border-[#c58d64] focus:shadow-[0_0_0_4px_rgba(197,141,100,0.12)]";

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
    <section className={cn("relative z-20 px-4 sm:px-6", overlap ? "-mt-20 pb-6" : "py-10")}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto grid max-w-6xl gap-6 rounded-3xl border border-[rgba(197,141,100,0.3)] bg-[rgba(35,26,21,0.92)] p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)] backdrop-blur-xl md:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:items-center"
      >
        <div>
          <p className="eyebrow mb-2 flex items-center gap-2"><PhoneCall className="h-3.5 w-3.5" /> {content.eyebrow}</p>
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
              className="flex items-center gap-4 rounded-2xl border border-[rgba(197,141,100,0.35)] bg-[rgba(197,141,100,0.1)] p-5"
            >
              <CheckCircle2 className="h-10 w-10 shrink-0 text-[#e4bda2]" />
              <div>
                <p className="font-brand text-xl font-bold text-[#fffaf6]">Request received!</p>
                <p className="text-sm text-[rgba(245,233,224,0.7)]">Reference <b className="text-[#e4bda2]">{done}</b> — our beauty expert will call you shortly.</p>
              </div>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={submit} noValidate className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr_auto]">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" maxLength={80} className={inputCls} aria-label="Your name" />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="Mobile number"
                inputMode="numeric"
                autoComplete="tel-national"
                className={inputCls}
                aria-label="Mobile number"
              />
              <select value={service} onChange={(e) => setService(e.target.value)} className={cn(inputCls, "appearance-none")} aria-label="Service">
                <option value="" className="bg-[#231a15]">{NOT_SURE}</option>
                {catalog.categories.map((c) => (
                  <optgroup key={c.key} label={c.title} className="bg-[#231a15] text-[#e4bda2]">
                    {c.items.map((s) => <option key={s.slug} value={s.name} className="bg-[#231a15] text-[#fffaf6]">{s.name}</option>)}
                  </optgroup>
                ))}
              </select>
              <button
                type="submit"
                disabled={sending}
                className="hg-shine flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b9784f] via-[#e4bda2] to-[#c58d64] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#1c1511] disabled:opacity-60"
              >
                {sending && <Loader2 className="h-4 w-4 animate-spin" />}
                {content.buttonLabel}
              </button>
              {error && <p role="alert" className="text-xs text-red-300 sm:col-span-2 lg:col-span-4">{error}</p>}
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export default QuickBookSection;

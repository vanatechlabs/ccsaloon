"use client";

import { motion } from "framer-motion";
import { CalendarCheck, CreditCard, PhoneCall, Sparkles } from "lucide-react";
import { useBooking } from "@/components/layout/BookingDrawer/BookingDrawer";
import { RevealText } from "@/components/ui/RevealText/RevealText";

const STEPS = [
  { icon: Sparkles, title: "Choose a service", text: "Pick from 90+ hair, skin, nail, makeup and bridal services." },
  { icon: CalendarCheck, title: "Pick your slot", text: "Any day from 10 AM to 9 PM — at our salon or at your home." },
  { icon: CreditCard, title: "Pay securely", text: "UPI, cards or net banking via Razorpay — or pay at your visit." },
  { icon: PhoneCall, title: "Relax, we confirm", text: "We call to confirm and send your booking on WhatsApp." },
];

// "Book in 4 easy steps" on the home page.
export function HowItWorksSection() {
  const { openBooking } = useBooking();
  return (
    <section className="relative overflow-hidden bg-[#1c1511] py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-14 text-center">
          <RevealText><p className="eyebrow mb-3">How it works</p></RevealText>
          <RevealText delay={0.08}>
            <h2 className="font-brand text-[clamp(2.2rem,5vw,3.6rem)] leading-tight text-[#fffaf6]">
              Book your glow in <span className="text-gradient-glow">4 easy steps</span>
            </h2>
          </RevealText>
        </div>

        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* connecting line */}
          <motion.div
            className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-px origin-left bg-gradient-to-r from-transparent via-[#c58d64] to-transparent lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] }}
              className="group relative text-center"
            >
              <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-dashed border-[rgba(197,141,100,0.45)] animate-spin-slow" />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#e4bda2] to-[#b9784f] text-[#1c1511] shadow-[0_0_30px_rgba(197,141,100,0.35)] transition-transform duration-500 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
              </div>
              <p className="mt-2 font-brand text-sm text-[#c58d64]">Step 0{i + 1}</p>
              <h3 className="mt-1 font-brand text-xl text-[#fffaf6]">{title}</h3>
              <p className="mx-auto mt-2 max-w-[240px] text-[13px] leading-relaxed text-[rgba(245,233,224,0.6)]">{text}</p>
            </motion.div>
          ))}
        </div>

        <RevealText delay={0.2}>
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => openBooking()}
              className="hg-shine animate-glow rounded-full bg-gradient-to-r from-[#b9784f] via-[#e4bda2] to-[#c58d64] px-10 py-4 text-xs font-bold uppercase tracking-[0.25em] text-[#1c1511]"
            >
              Book an appointment
            </button>
          </div>
        </RevealText>
      </div>
    </section>
  );
}

export default HowItWorksSection;

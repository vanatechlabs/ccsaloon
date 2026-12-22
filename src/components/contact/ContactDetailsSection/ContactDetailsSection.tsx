"use client";

import { Phone, MapPin, Clock, Mail, Instagram, Facebook } from "lucide-react";
import { useSite } from "@/components/content/SiteContentProvider";
import { BookingForm } from "@/components/booking/BookingForm";

const INFO = [
  { icon: MapPin, label: "Address", key: "address" as const },
  { icon: Phone, label: "Phone", key: "phones" as const },
  { icon: Clock, label: "Hours", key: "hours" as const },
  { icon: Mail, label: "Email", key: "email" as const },
];

export function ContactDetailsSection() {
  const SITE = useSite();
  return (
    <section
      className="relative overflow-hidden rounded-xl bg-[#1d1510] px-6 py-14"
      style={{ fontFamily: "'Jost', sans-serif" }}
    >
      {/* Radial glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[450px] w-[800px] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(ellipse, rgba(197,141,100,0.06) 0%, transparent 65%)" }}
      />

      {/* Corner brackets */}
      <span className="absolute top-4 left-5 h-4 w-4 border-t border-l border-[rgba(197,141,100,0.3)]" />
      <span className="absolute bottom-4 right-5 h-4 w-4 border-b border-r border-[rgba(197,141,100,0.3)]" />

      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.35fr]">

        {/* ── Left: Info ── */}
        <div>
          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-px w-6 bg-[rgba(197,141,100,0.45)]" />
            <span className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#c58d64]">
              Reach Us
            </span>
          </div>

          <h2
            className="text-[32px] font-light leading-tight text-[#f5e9e0]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Walk in, dial in,{" "}
            <br />
            <em className="italic text-[#ce8c5e]">or message us.</em>
          </h2>
          <p className="mt-2 mb-7 text-xs font-light italic text-[rgba(245,233,224,0.35)]">
            We'd love to host you.
          </p>

          {/* Info cards */}
          <ul className="space-y-2 mb-6">
            {INFO.map(({ icon: Icon, label, key }) => {
              const val =
                key === "phones"
                  ? SITE.phones.join(" · ")
                  : SITE[key];
              return (
                <li
                  key={label}
                  className="flex items-start gap-3 rounded-md border border-[rgba(197,141,100,0.12)] bg-[rgba(255,255,255,0.02)] p-3.5 transition-all duration-300 hover:border-[rgba(197,141,100,0.35)] hover:bg-[rgba(197,141,100,0.03)]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(197,141,100,0.35)] bg-[rgba(197,141,100,0.07)]">
                    <Icon className="h-3.5 w-3.5 text-[#c58d64]" />
                  </span>
                  <div>
                    <p className="text-[8.5px] font-medium uppercase tracking-[0.2em] text-[#c58d64]">
                      {label}
                    </p>
                    <p className="mt-0.5 text-[12px] font-light leading-relaxed text-[rgba(245,233,224,0.6)]">
                      {val}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Socials */}
          <div className="flex items-center gap-2">
            <a
              href={SITE.socials.instagram}
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(197,141,100,0.3)] text-[#c58d64] transition-all hover:bg-[rgba(197,141,100,0.1)] hover:border-[rgba(197,141,100,0.5)]"
            >
              <Instagram className="h-3.5 w-3.5" />
            </a>
            <a
              href={SITE.socials.facebook}
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(197,141,100,0.3)] text-[#c58d64] transition-all hover:bg-[rgba(197,141,100,0.1)] hover:border-[rgba(197,141,100,0.5)]"
            >
              <Facebook className="h-3.5 w-3.5" />
            </a>
            <a
              href={SITE.socials.whatsapp}
              className="ml-auto inline-flex items-center gap-2 bg-[#c58d64] px-4 py-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#1d1510] transition-opacity hover:opacity-88"
              style={{ borderRadius: "2px" }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* ── Right: Booking ── */}
        <div className="rounded-2xl border border-[rgba(197,141,100,0.2)] bg-[#231a15] p-6 sm:p-7">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="h-px w-6 bg-[rgba(197,141,100,0.45)]" />
            <span className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#c58d64]">
              Book Online
            </span>
          </div>

          <h3 className="font-brand text-3xl text-[#f5e9e0]">Book your visit</h3>
          <p className="mt-1 mb-7 text-[12px] font-light text-[rgba(245,233,224,0.5)]">
            Pick a service and slot — pay online or at your visit. We&apos;ll call to confirm.
          </p>

          <BookingForm />
        </div>
      </div>

      {/* Bottom ornament */}
      <div className="mt-10 flex items-center justify-center gap-2">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-[rgba(197,141,100,0.35)]" />
        <span className="h-[3px] w-[3px] rounded-full bg-[rgba(197,141,100,0.35)]" />
        <span className="h-[3px] w-[3px] rounded-full bg-[rgba(197,141,100,0.35)]" />
        <span className="h-[3px] w-[3px] rounded-full bg-[rgba(197,141,100,0.35)]" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-[rgba(197,141,100,0.35)]" />
      </div>
    </section>
  );
}

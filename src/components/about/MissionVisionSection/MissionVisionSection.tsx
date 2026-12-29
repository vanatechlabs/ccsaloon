"use client";

import { RevealText } from "@/components/ui/RevealText/RevealText";
import { GALLERY } from "@/data/gallery";
import { mediaUrl } from "@/lib/media";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

const svg = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
    {children}
  </svg>
);

const ICONS: Record<string, React.ReactNode> = {
  shield: svg(<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />),
  eye: svg(<><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></>),
  target: svg(<><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>),
  heart: svg(<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />),
  sparkles: svg(<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />),
  star: svg(<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2" />),
};

export interface MissionVisionContent {
  eyebrow: string;
  cards: { tag: string; titleLine1: string; titleGold: string; text: string; image: string; letter: string; icon: string }[];
}

// Admin → Website Section → HiGlow → About Page → Mission & Vision.
export function MissionVisionSection({ content }: { content: MissionVisionContent }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });
  const cards = content.cards.map((c, i) => ({
    tag: c.tag,
    bgLetter: c.letter,
    title: <>{c.titleLine1}{c.titleGold && <><br /><em className="italic text-[#b88d6f]">{c.titleGold}</em></>}</>,
    body: c.text,
    icon: ICONS[c.icon] ?? ICONS.sparkles,
    image: mediaUrl(c.image) || GALLERY[(i + 3) % GALLERY.length].src,
  }));
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Montserrat:wght@300;400;600&display=swap');

        .mv-card {
          background: #1e1611;
          position: relative;
          overflow: hidden;
          padding: 52px 48px;
          transition: background 0.4s ease;
        }

        .hover-bg-img {
          position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
          opacity: 0; transform: scale(1.05); transition: opacity 0.5s ease, transform 0.5s ease;
          z-index: 0; pointer-events: none;
        }
        .mv-card:hover .hover-bg-img {
          opacity: 0.6; transform: scale(1);
        }

        @keyframes mv-flash-bg {
          0% { opacity: 0; transform: scale(1.05); }
          30% { opacity: 0.6; transform: scale(1); }
          70% { opacity: 0.6; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.05); }
        }
        .flash-anim { animation: mv-flash-bg 2s ease-in-out; }

        .mv-icon-box {
          width: 44px; height: 44px;
          border: 0.5px solid rgba(184,141,111,0.25);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 28px;
          background: rgba(184,141,111,0.03);
          color: rgba(184,141,111,0.65);
          position: relative;
          flex-shrink: 0;
        }
        .mv-icon-box::after {
          content: '';
          position: absolute; bottom: -1px; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, #b88d6f, transparent);
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94);
        }
        .mv-card:hover .mv-icon-box::after { transform: scaleX(1); }

        .mv-gold-bar {
          height: 0.5px;
          background: linear-gradient(90deg, #b88d6f, transparent);
          width: 0; margin-bottom: 22px;
          transition: width 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.1s;
        }
        .mv-card:hover .mv-gold-bar { width: 56px; }

        .mv-corner {
          position: absolute; bottom: 0; right: 0;
          width: 0; height: 0;
          border-bottom: 24px solid rgba(184,141,111,0.12);
          border-left: 24px solid transparent;
          transition: border-bottom-width 0.3s ease, border-left-width 0.3s ease;
        }
        .mv-card:hover .mv-corner {
          border-bottom-width: 32px;
          border-left-width: 32px;
        }
      `}</style>

      <section ref={ref} className="relative overflow-hidden bg-[#1e1611] pt-12 pb-24">
        {/* Top + bottom gold edge lines */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#b88d6f]/40 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#b88d6f]/40 to-transparent" />

        {/* Eyebrow */}
        <div className="mb-10 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#b88d6f]/40" />
          <span
            className="text-[14px] font-semibold uppercase tracking-[0.38em] text-[#b88d6f]/70"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {content.eyebrow}
          </span>
          <span className="h-px w-12 bg-[#b88d6f]/40" />
        </div>

        {/* Cards grid */}
        <div
          className="mx-auto grid max-w-4xl grid-cols-1 gap-px md:grid-cols-2"
          style={{ background: "rgba(184,141,111,0.10)", border: "0.5px solid rgba(184,141,111,0.12)" }}
        >
          {cards.map((card, i) => (
            <RevealText key={card.tag} delay={i * 0.12}>
              <MissionCard card={card} inView={inView} index={i} />
            </RevealText>
          ))}
        </div>
      </section>
    </>
  );
}

type MissionCardView = { tag: string; bgLetter: string; title: React.ReactNode; body: string; icon: React.ReactNode; image: string };

function MissionCard({ card, inView, index }: { card: MissionCardView; inView: boolean; index: number }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="mv-card h-full">
      {/* Image background */}
      <img
        src={card.image}
        alt=""
        onLoad={() => setLoaded(true)}
        className={`hover-bg-img ${(inView && loaded) ? "flash-anim" : ""}`}
        style={{ animationDelay: `${index * 0.2}s` }}
      />

      <div className="relative z-10">
        {/* Large faded background letter */}
        <span
          className="pointer-events-none absolute -bottom-5 -right-2.5 select-none leading-none text-[#b88d6f]/[0.04]"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "180px", fontWeight: 300 }}
          aria-hidden="true"
        >
          {card.bgLetter}
        </span>

        {/* Icon */}
        <div className="mv-icon-box">{card.icon}</div>

        {/* Tag */}
        <span
          className="mb-3.5 block text-[13px] font-semibold uppercase tracking-[0.32em] text-[#b88d6f]/60"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {card.tag}
        </span>

        {/* Title */}
        <h3
          className="mb-2 font-light leading-[1.05] text-[#efeae6]"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(34px, 3.5vw, 44px)" }}
        >
          {card.title}
        </h3>

        {/* Animated gold underline */}
        <div className="mv-gold-bar" />

        {/* Body */}
        <p
          className="font-light italic leading-[1.7] tracking-wide text-[rgba(226,218,212,0.68)]"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", letterSpacing: "0.02em" }}
        >
          {card.body}
        </p>
      </div>

      {/* Corner accent */}
      <div className="mv-corner" />
    </div>
  );
}

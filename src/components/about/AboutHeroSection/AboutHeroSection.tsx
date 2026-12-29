"use client";

import { Parallax } from "@/components/ui/ClientParallax/ClientParallax";
import type { PageHeroContent } from "@/lib/content";
import { mediaUrl } from "@/lib/media";

// Text and image: Admin → Website Section → HiGlow (page banner).
export function AboutHeroSection({ content }: { content: PageHeroContent }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Montserrat:wght@300;400;600&display=swap');

        @keyframes ah-fadeup {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes ah-fadein {
          to { opacity: 1; }
        }
        @keyframes ah-scroll-pulse {
          0%, 100% { transform: scaleY(1);   opacity: 0.5; }
          50%       { transform: scaleY(0.5); opacity: 1;   }
        }

        .ah-content {
          opacity: 0;
          animation: ah-fadeup 1.1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.35s forwards;
        }

        .ah-title-plain {
          font-family: 'Cormorant Garamond', serif;
          display: inline-block;
          font-size: clamp(52px, 8vw, 88px);
          font-weight: 300;
          line-height: 0.95;
          letter-spacing: -0.01em;
          color: #f3e9e2;
          text-shadow: 0 2px 40px rgba(0,0,0,0.5);
        }

        .ah-title-gold {
          font-family: 'Cormorant Garamond', serif;
          display: inline-block;
          font-size: clamp(52px, 8vw, 88px);
          font-weight: 300;
          font-style: italic;
          line-height: 0.95;
          letter-spacing: 0.01em;
          background: linear-gradient(135deg, #c69571 0%, #e0b596 45%, #b88d6f 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 28px;
          filter: drop-shadow(0 2px 12px rgba(0,0,0,0.4));
        }

        .ah-subtitle {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(17px, 2vw, 22px);
          font-weight: 300;
          font-style: italic;
          color: rgba(239,234,230,0.88);
          letter-spacing: 0.04em;
          line-height: 1.55;
          text-shadow: 0 1px 20px rgba(0,0,0,0.6);
        }

        .ah-eyebrow {
          font-family: 'Montserrat', sans-serif;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.38em;
          text-transform: uppercase;
          color: rgba(217,168,134,0.95);
          text-shadow: 0 1px 12px rgba(0,0,0,0.5);
        }

        .ah-scroll-indicator {
          opacity: 0;
          animation: ah-fadein 1s ease 1.6s forwards;
        }
        .ah-scroll-line {
          animation: ah-scroll-pulse 2.2s ease-in-out infinite;
        }
      `}</style>

      <section className="relative -mt-[68px] h-[80vh] overflow-hidden md:-mt-[100px]">
        <Parallax
          bgImage={mediaUrl(content.image) || "/assets/banner/aboutbg.jpg"}
          strength={380}
          bgImageStyle={{ objectFit: "cover", objectPosition: "center 30%" }}
        >
          <div className="relative flex h-[80vh] items-center justify-center">

            {/* Layer 1 — full-screen base tint, keeps image visible */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "rgba(24,17,13,0.28)" }}
            />

            {/* Layer 2 — strong bottom-up gradient so text area is dark enough */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(22,16,12,0.82) 0%, rgba(22,16,12,0.55) 35%, rgba(22,16,12,0.10) 65%, transparent 100%)",
              }}
            />

            {/* Layer 3 — soft top-down vignette for nav area */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(22,16,12,0.45) 0%, transparent 30%)",
              }}
            />

            {/* Main content */}
            <div className="ah-content relative z-10 text-center px-6">

              {/* Eyebrow */}
              <div className="flex items-center justify-center gap-3 mb-6">
                <span className="block w-12 h-px bg-[#c69571] opacity-70" />
                <span className="ah-eyebrow">{content.eyebrow}</span>
                <span className="block w-12 h-px bg-[#c69571] opacity-70" />
              </div>

              {/* Title */}
              <h1 className="mb-6 md:whitespace-nowrap">
                <span className="ah-title-plain">{content.titleWhite}</span>{" "}
                {content.titleGold && <span className="ah-title-gold !mb-0">{content.titleGold}</span>}
              </h1>

              {/* Gold ornament divider */}
              <div className="flex items-center justify-center gap-4 mb-6 opacity-70">
                <span className="block w-9 h-px bg-[#c69571]" />
                <span className="block w-1.5 h-1.5 bg-[#c69571] rotate-45" />
                <span className="block w-9 h-px bg-[#c69571]" />
              </div>

              {/* Subtitle */}
              {content.subtitle && <p className="ah-subtitle mx-auto max-w-lg">{content.subtitle}</p>}
            </div>

            {/* Scroll indicator */}
            <div className="ah-scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
              <div
                className="ah-scroll-line w-px h-10"
                style={{ background: "linear-gradient(to bottom, rgba(198,149,113,0.9), transparent)" }}
              />
              <span
                className="ah-eyebrow"
                style={{ fontSize: "8px", letterSpacing: "0.28em", opacity: 0.7 }}
              >
                Scroll
              </span>
            </div>

          </div>
        </Parallax>
      </section>
    </>
  );
}

"use client";

import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ChevronRight, Sparkles } from "lucide-react";
import type { SiteContent } from "@/lib/content";
import { mediaUrl } from "@/lib/media";
import { useBooking } from "@/components/layout/BookingDrawer/BookingDrawer";

// Admin → HiGlow → Hero Carousel, played like a film (GSAP):
//  - a change: the new picture comes in through tall strips that open one
//    after another, alternately from above and below, each settling from a
//    zoom with a little parallax, while the old picture pushes in and darkens;
//  - the words: the small text's gold line draws, the title rises letter by
//    letter out of its mask, the description word by word, the buttons after;
//    on a change they leave upwards first;
//  - a slow Ken Burns zoom, a little parallax with the mouse, progress bars,
//    a rolling "01 / 03" counter with the next slide's name, swipe on phones.
// With reduced motion: plain fades.

const SLIDE_SECONDS = 7;
const STRIPS = 7;
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const two = (n: number) => String(n).padStart(2, "0");

// The title in words (kept on one line each), letters rising inside each word's mask.
function SplitTitle({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, w) => (
        <Fragment key={w}>
          {w > 0 && " "}
          <span className="-mb-[0.14em] inline-block overflow-hidden whitespace-nowrap pb-[0.14em] align-bottom">
            {Array.from(word).map((ch, c) => (
              <span key={c} className="hg-char hg-anim inline-block will-change-transform">
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </>
  );
}

export function HeroSection({ content }: { content: SiteContent["hero"] }) {
  const { openBooking } = useBooking();
  const slides = content.slides.filter((slide) => slide.active).map((slide) => ({ ...slide, image: mediaUrl(slide.image) }));
  const count = slides.length;
  // The slide whose words are on screen (the picture changes a moment before).
  const [shown, setShown] = useState(0);

  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const stripsRef = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const play = useRef({ active: 0, busy: false, kenBurns: null as gsap.core.Tween | null, timer: null as gsap.core.Tween | null });
  const goRef = useRef<(next: number) => void>(() => {});
  const touchX = useRef<number | null>(null);

  // A slide on screen: its slow zoom, its progress bar, and then the next one.
  const startSlide = useCallback(
    (i: number) => {
      const p = play.current;
      p.kenBurns?.kill();
      p.timer?.kill();
      const img = layers.current[i]?.querySelector("img");
      if (img && !reducedMotion()) p.kenBurns = gsap.fromTo(img, { scale: 1.08 }, { scale: 1.2, duration: SLIDE_SECONDS + 3, ease: "none" });
      bars.current.forEach((bar, j) => bar && j !== i && gsap.to(bar, { scaleX: 0, duration: 0.4, ease: "power2.out" }));
      const bar = bars.current[i];
      if (count > 1 && bar) {
        p.timer = gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: SLIDE_SECONDS, ease: "none", onComplete: () => goRef.current((i + 1) % count) });
      }
    },
    [count]
  );

  // From the slide on screen to `next`.
  const goTo = useCallback(
    (next: number) => {
      const p = play.current;
      if (p.busy || next === p.active || count < 2) return;
      const prev = p.active;
      const from = layers.current[prev];
      const to = layers.current[next];
      const stripsEl = stripsRef.current;
      if (!from || !to || !stripsEl) return;
      p.busy = true;
      p.active = next;
      p.kenBurns?.kill();
      p.timer?.kill();
      const text = textRef.current;
      const fromImg = from.querySelector("img");
      const toImg = to.querySelector("img");

      // (when it's all in: the new slide's own layer on top, the strips put away)
      const finish = () => {
        gsap.set(to, { visibility: "visible", zIndex: 3, opacity: 1 });
        if (toImg) gsap.set(toImg, { scale: 1.08, filter: "none" });
        gsap.set(from, { visibility: "hidden", zIndex: 1 });
        if (fromImg) gsap.set(fromImg, { scale: 1.08, filter: "none" });
        gsap.set(stripsEl, { visibility: "hidden" });
        p.busy = false;
        startSlide(next);
      };

      if (reducedMotion()) {
        gsap.set(to, { visibility: "visible", zIndex: 4, opacity: 0 });
        gsap.to(to, { opacity: 1, duration: 0.8, ease: "power1.inOut", onComplete: finish });
        if (text) gsap.to(text, { opacity: 0, duration: 0.3, onComplete: () => setShown(next) });
        return;
      }

      // (forward: the strips open left to right; back: right to left)
      const forward = next === (prev + 1) % count;
      const strips = Array.from(stripsEl.children) as HTMLElement[];
      const stripImgs = strips.map((s) => s.querySelector("img")).filter((img): img is HTMLImageElement => !!img);
      const nextSrc = toImg?.getAttribute("src") ?? "";
      stripImgs.forEach((img) => {
        img.src = nextSrc;
      });

      const run = () => {
        gsap.set(stripsEl, { visibility: "visible" });
        strips.forEach((s, i) => gsap.set(s, { clipPath: i % 2 ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)" }));
        const order = { each: 0.075, from: forward ? ("start" as const) : ("end" as const) };
        const tl = gsap.timeline({ onComplete: finish });

        // (the words leave upwards)
        if (text) {
          tl.to(text.querySelectorAll(".hg-char"), { yPercent: -110, duration: 0.45, stagger: 0.008, ease: "power3.in" }, 0);
          tl.to(text.querySelectorAll(".hg-eyebrow, .hg-desc, .hg-cta, .hg-meta"), { y: -14, opacity: 0, duration: 0.4, stagger: 0.04, ease: "power2.in" }, 0);
        }
        tl.call(() => setShown(next), [], 0.62);

        // (the old picture pushes in and darkens)
        if (fromImg) tl.to(fromImg, { scale: "+=0.1", filter: "brightness(0.35)", duration: 1.5, ease: "power3.inOut" }, 0);
        // (the new one, strip by strip, settling from a zoom)
        tl.to(strips, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "expo.inOut", stagger: order }, 0.15);
        tl.fromTo(
          stripImgs,
          { scale: 1.32, yPercent: (i: number) => (i % 2 ? -7 : 7) },
          { scale: 1.08, yPercent: 0, duration: 1.8, ease: "expo.out", stagger: order },
          0.2
        );
      };
      // (start once the picture is ready, so no strip opens empty)
      Promise.all(stripImgs.map((img) => img.decode().catch(() => undefined))).then(run);
    },
    [count, startSlide]
  );

  useEffect(() => {
    goRef.current = goTo;
  }, [goTo]);

  // First load: the first slide comes out of the dark, then plays.
  useIsoLayoutEffect(() => {
    if (!count) return;
    const ctx = gsap.context(() => {
      layers.current.forEach((layer, i) => layer && gsap.set(layer, { visibility: i === 0 ? "visible" : "hidden", zIndex: i === 0 ? 3 : 1 }));
      const img = layers.current[0]?.querySelector("img");
      if (img && !reducedMotion()) gsap.fromTo(img, { scale: 1.28, filter: "brightness(0)" }, { scale: 1.08, filter: "brightness(1)", duration: 2.4, ease: "expo.out" });
    }, rootRef);
    const p = play.current;
    const first = gsap.delayedCall(reducedMotion() ? 0 : 2, () => startSlide(0));
    return () => {
      first.kill();
      p.kenBurns?.kill();
      p.timer?.kill();
      ctx.revert();
    };
  }, [count, startSlide]);

  // The words of the slide on screen come in.
  useIsoLayoutEffect(() => {
    const root = textRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      if (reducedMotion()) {
        gsap.fromTo(root, { opacity: 0 }, { opacity: 1, duration: 0.6 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(".hg-eyebrow-line", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power3.inOut" }, 0)
        .fromTo(".hg-eyebrow", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 1 }, 0.1)
        .fromTo(".hg-char", { yPercent: 110 }, { yPercent: 0, opacity: 1, duration: 1.15, stagger: 0.028 }, 0.2)
        .fromTo(".hg-word", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.014 }, 0.55)
        .fromTo(".hg-cta", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1 }, 0.8)
        .fromTo(".hg-meta", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.9 }, 0.95)
        .fromTo(".hg-count-now", { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: "power4.out" }, 0.95);
    }, root);
    rootRef.current?.classList.add("hg-ready");
    return () => ctx.revert();
  }, [shown]);

  // A little parallax with the mouse: the picture one way, the words the other.
  useEffect(() => {
    const root = rootRef.current;
    const media = mediaRef.current;
    if (!root || !media || reducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
    const mx = gsap.quickTo(media, "x", { duration: 1.2, ease: "power3.out" });
    const my = gsap.quickTo(media, "y", { duration: 1.2, ease: "power3.out" });
    const text = textRef.current?.parentElement;
    const tx = text ? gsap.quickTo(text, "x", { duration: 1.4, ease: "power3.out" }) : null;
    const ty = text ? gsap.quickTo(text, "y", { duration: 1.4, ease: "power3.out" }) : null;
    const move = (e: PointerEvent) => {
      const box = root.getBoundingClientRect();
      const u = (e.clientX - box.left) / box.width - 0.5;
      const v = (e.clientY - box.top) / box.height - 0.5;
      mx(u * -22);
      my(v * -14);
      tx?.(u * 10);
      ty?.(v * 6);
    };
    const leave = () => {
      mx(0);
      my(0);
      tx?.(0);
      ty?.(0);
    };
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    return () => {
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, []);

  if (count === 0) return null;
  const slide = slides[shown % count];
  const nextSlide = slides[(shown + 1) % count];

  return (
    <section
      ref={rootRef}
      className="hg-hero relative -mt-[68px] h-[100svh] w-full overflow-hidden bg-black md:-mt-[100px]"
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        touchX.current = null;
        if (start === null) return;
        const dx = e.changedTouches[0].clientX - start;
        if (Math.abs(dx) > 50) goRef.current((play.current.active + (dx < 0 ? 1 : count - 1)) % count);
      }}
    >
      {/* The pictures, stacked; the next one comes in through the strips */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-black">
        <div ref={mediaRef} className="absolute -inset-[3%] will-change-transform">
          {slides.map((s, i) => (
            <div
              key={i}
              ref={(el) => {
                layers.current[i] = el;
              }}
              className="absolute inset-0 overflow-hidden"
              style={{ visibility: i === 0 ? "visible" : "hidden", zIndex: i === 0 ? 3 : 1 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.image}
                alt={i === shown ? s.title : ""}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding="async"
                className="absolute inset-0 h-full w-full scale-[1.08] object-cover will-change-transform"
              />
            </div>
          ))}
          {/* The strips: each shows its part of the next picture */}
          <div ref={stripsRef} aria-hidden className="pointer-events-none invisible absolute inset-0 z-[5]">
            {Array.from({ length: STRIPS }, (_, i) => (
              <div key={i} className="absolute inset-y-0 overflow-hidden" style={{ left: `${(i * 100) / STRIPS}%`, width: `${100 / STRIPS}%` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt=""
                  src={slides[Math.min(1, count - 1)].image}
                  decoding="async"
                  className="absolute inset-y-0 h-full max-w-none object-cover will-change-transform"
                  style={{ width: `${STRIPS * 100}%`, left: `-${i * 100}%` }}
                />
              </div>
            ))}
          </div>
        </div>
        {/* Premium ambient overlays */}
        <div className="absolute inset-0 z-10 bg-black/25" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/60 via-black/15 to-transparent" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
        {/* (a soft vignette) */}
        <div className="absolute inset-0 z-10 shadow-[inset_0_0_180px_40px_rgba(0,0,0,0.55)]" />
        {/* Subtle grain */}
        <div
          className="pointer-events-none absolute inset-0 z-10 opacity-[0.04] mix-blend-overlay"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")" }}
        />
      </div>

      {/* The words */}
      <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col items-start justify-center px-6 pb-10 pt-32 text-left text-white will-change-transform md:pb-0 md:pt-0">
        <div key={shown} ref={textRef} className="max-w-3xl font-sans">
          {/* Small text: a gold line draws, the words slide in */}
          <div className="hg-eyebrow hg-anim mb-6 flex items-center gap-3">
            <span className="hg-eyebrow-line h-px w-12 origin-left bg-[var(--gold)]/80" />
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.4em] text-[var(--gold)]">
              <Sparkles size={14} className="text-[var(--gold)]/70" />
              {slide.subtitle}
            </span>
          </div>

          {/* Title: letter by letter, rising out of its mask */}
          <h1 aria-label={slide.title} className="mb-8 text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
            <span aria-hidden>
              <SplitTitle text={slide.title} />
            </span>
          </h1>

          {/* Description: word by word */}
          <p className="hg-desc mb-12 max-w-xl text-sm font-light leading-relaxed tracking-wide text-white/80 md:text-lg">
            {slide.description.split(" ").map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span className="hg-word hg-anim inline-block">{word}</span>
              </Fragment>
            ))}
          </p>

          {/* Buttons */}
          <div className="flex flex-col gap-5 sm:flex-row">
            <div className="hg-cta hg-anim">
              <a href="#book" onClick={(e) => { e.preventDefault(); openBooking(); }}>
                <button className="group relative overflow-hidden rounded-none border border-[var(--gold)] bg-[var(--gold)] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.25em] text-black transition-all duration-500 md:px-8 md:py-4">
                  <span className="relative z-10 flex items-center gap-2">
                    {content.primaryLabel}
                    <ChevronRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <span className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="absolute inset-0 bg-white opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center whitespace-nowrap px-5 py-3 text-black opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:px-8 md:py-4">
                    {content.primaryLabel}
                    <ChevronRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </button>
              </a>
            </div>
            <div className="hg-cta hg-anim">
              <Link href="/services">
                <button className="group relative overflow-hidden rounded-none border border-white/40 bg-white/5 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.25em] text-white backdrop-blur-md transition-all duration-500 hover:border-white hover:bg-white hover:text-black md:px-8 md:py-4">
                  <span className="relative z-10 flex items-center gap-2">
                    {content.secondaryLabel}
                    <Sparkles size={14} className="transition-transform duration-500 group-hover:rotate-180" />
                  </span>
                </button>
              </Link>
            </div>
          </div>

          {/* Counter and what comes next */}
          {count > 1 && (
            <div className="hg-meta hg-anim mt-14 hidden items-center gap-5 text-white/70 md:flex">
              <div className="flex items-end gap-2 leading-none">
                <span className="inline-block overflow-hidden">
                  <span className="hg-count-now inline-block text-3xl font-light text-white">{two(shown + 1)}</span>
                </span>
                <span className="pb-1 text-xs tracking-[0.3em] text-white/45">/ {two(count)}</span>
              </div>
              <span className="h-px w-14 bg-white/25" />
              <button
                type="button"
                onClick={() => goRef.current((shown + 1) % count)}
                className="group flex items-center gap-2 text-left text-[10px] uppercase tracking-[0.3em] text-white/55 transition-colors hover:text-[var(--gold)]"
              >
                <span className="text-[var(--gold)]/80">Next</span>
                <span className="max-w-[220px] truncate normal-case tracking-[0.08em] text-white/75 group-hover:text-[var(--gold)]">{nextSlide.title}</span>
                <ChevronRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Progress bars (GSAP fills the one on screen) */}
      {count > 1 && (
        <div className="absolute bottom-16 right-12 z-30 hidden flex-col gap-6 md:flex">
          {slides.map((_, i) => (
            <button key={i} type="button" onClick={() => goRef.current(i)} aria-label={`Slide ${i + 1}`} className="group relative flex items-center justify-end">
              <span className={`mr-4 text-[10px] font-semibold uppercase tracking-wider transition-colors duration-300 ${i === shown ? "text-[var(--gold)]" : "text-white/35 group-hover:text-white/80"}`}>
                {two(i + 1)}
              </span>
              <span className="relative h-[2px] w-16 overflow-hidden bg-white/20">
                <span
                  ref={(el) => {
                    bars.current[i] = el;
                  }}
                  className="absolute inset-0 origin-left scale-x-0 bg-[var(--gold)]"
                />
              </span>
              <span
                className={`ml-3 h-2 w-2 rounded-full transition-all duration-300 ${
                  i === shown ? "scale-125 bg-[var(--gold)] shadow-[0_0_10px_rgba(205,134,83,0.5)]" : "scale-75 bg-white/30 group-hover:bg-[var(--gold)]/50"
                }`}
              />
            </button>
          ))}
        </div>
      )}

      {/* Cinematic bottom line */}
      <div className="absolute inset-x-0 bottom-0 z-30 h-px bg-gradient-to-r from-transparent via-[var(--gold)]/30 to-transparent" />
    </section>
  );
}

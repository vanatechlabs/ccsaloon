"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export function LenisProvider() {
  const lenisRef = useRef<Lenis | null>(null);
  // Back / forward keeps the browser's scroll position; anything else opens at the top.
  const historyNavRef = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const lenis = new Lenis({
      lerp: 0.08, // Adjust smoothness (lower is smoother, default is 0.1)
      wheelMultiplier: 1.0, // Wheel scroll multiplier
      smoothWheel: true, // Enable smooth scrolling for mouse wheels
    });
    lenisRef.current = lenis;
    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const onPopState = () => {
      historyNavRef.current = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Every new page starts at the very top (Next scrolls only to the page's
  // own top, which sits under the fixed navbar, and Lenis would otherwise
  // carry on from the old position). Links to a #section are left alone.
  useEffect(() => {
    if (historyNavRef.current) {
      historyNavRef.current = false;
      return;
    }
    if (window.location.hash) return;
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { BookingForm } from "@/components/booking/BookingForm";
import { HiGlowLogo } from "@/components/brand/HiGlowLogo";

interface BookingContextValue {
  // Opens the booking drawer, with that service picked when a slug is given.
  openBooking: (serviceSlug?: string) => void;
}

const BookingContext = createContext<BookingContextValue>({ openBooking: () => undefined });

export const useBooking = () => useContext(BookingContext);

// Wraps the site so any "Book" button can open the one booking drawer.
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [serviceSlug, setServiceSlug] = useState<string | undefined>();
  // A fresh form for every opening (with that service picked).
  const [formKey, setFormKey] = useState(0);

  const openBooking = useCallback((slug?: string) => {
    setServiceSlug(slug);
    setFormKey((k) => k + 1);
    setOpen(true);
  }, []);
  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingDrawer isOpen={open} onClose={() => setOpen(false)} serviceSlug={serviceSlug} formKey={formKey} />
    </BookingContext.Provider>
  );
}

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  serviceSlug?: string;
  formKey: number;
}

export function BookingDrawer({ isOpen, onClose, serviceSlug, formKey }: BookingDrawerProps) {
  // Page behind stays put while the drawer is open; Esc closes it.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Book an appointment"
            className="fixed right-0 top-0 z-[100] flex h-full w-full max-w-[560px] flex-col border-l border-[rgba(197,141,100,0.25)] bg-[#1c1511] shadow-[-30px_0_80px_rgba(0,0,0,0.6)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 300 }}
          >
            {/* Glow behind the header */}
            <div className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-[rgba(197,141,100,0.22)] blur-[90px]" />
            <header className="relative flex items-center justify-between border-b border-[rgba(197,141,100,0.18)] bg-gradient-coke px-6 py-4">
              <div className="flex items-center gap-4">
                <HiGlowLogo size="sm" />
                <div>
                  <p className="eyebrow text-[10px]">Book an appointment</p>
                  <p className="text-xs text-[rgba(245,233,224,0.6)]">Takes about a minute</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(197,141,100,0.3)] text-[#e4bda2] transition-all duration-300 hover:rotate-90 hover:bg-[rgba(197,141,100,0.12)]"
              >
                <X className="h-5 w-5" />
              </button>
            </header>
            {/* data-lenis-prevent: let this panel scroll on its own under Lenis smooth scrolling */}
            <div data-lenis-prevent className="relative flex-1 overflow-y-auto overscroll-contain px-6 py-7">
              <BookingForm key={formKey} initialSlug={serviceSlug} onDone={onClose} />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

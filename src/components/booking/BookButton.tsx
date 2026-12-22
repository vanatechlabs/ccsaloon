"use client";

import { useBooking } from "@/components/layout/BookingDrawer/BookingDrawer";

// A button that opens the booking drawer, with a service picked if given.
export function BookButton({
  serviceSlug,
  className,
  children,
}: {
  serviceSlug?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { openBooking } = useBooking();
  return (
    <button type="button" onClick={() => openBooking(serviceSlug)} className={className}>
      {children}
    </button>
  );
}

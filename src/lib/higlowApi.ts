const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1").replace(/\/$/, "");
const BOOKINGS_URL = `${API_BASE_URL}/public/websites/higlow/bookings`;

// Backend: src/modules/websites/higlow. The amount is always worked out on
// the server from its own copy of the menu.

// Same lists as the backend (higlowBookings.validation.ts).
export const TIME_SLOTS = [
  "10:00 AM - 12:00 PM",
  "12:00 PM - 02:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 06:00 PM",
  "06:00 PM - 08:00 PM",
  "08:00 PM - 09:00 PM",
] as const;
export type TimeSlot = (typeof TIME_SLOTS)[number];

// Or an exact time ("07:30 AM") the customer picks, 6 AM – 10 PM.
export const CUSTOM_TIME_FROM = 6 * 60;
export const CUSTOM_TIME_TO = 22 * 60;

// Minutes after midnight for "07:30 AM"; null for anything else.
export function customTimeMinutes(value: string) {
  const match = /^(0?[1-9]|1[0-2]):([0-5]\d) (AM|PM)$/.exec(value);
  if (!match) return null;
  return ((Number(match[1]) % 12) + (match[3] === "PM" ? 12 : 0)) * 60 + Number(match[2]);
}

// Home-visit cities are the Location Pages cities (Admin → HiGlow).
export type HomeCity = string;

export type VisitType = "SALON" | "HOME";
export type PaymentMode = "ONLINE" | "AFTER_SERVICE";

export interface BookingPayload {
  serviceSlug: string;
  visitType: VisitType;
  fullName: string;
  email: string;
  phone: string;
  altPhone?: string;
  address?: string;
  pincode?: string;
  city?: HomeCity;
  // "2026-12-24"
  preferredDate: string;
  // One of TIME_SLOTS, or an exact time ("07:30 AM").
  timeSlot: string;
  instructions?: string;
  paymentMode: PaymentMode;
}

export interface BookingQuote {
  serviceSlug: string;
  serviceName: string;
  categoryName: string;
  duration: number;
  total: number;
}

export interface Checkout {
  keyId: string;
  orderId: string;
  amount: number;
  currency: string;
  description: string;
  prefill: { name: string; email: string; contact: string };
}

export interface ConfirmedBooking {
  registrationNo: string;
  serviceName: string;
  total: number;
}

export type BookingResult =
  | { paymentRequired: false; quote: BookingQuote; booking: ConfirmedBooking }
  | { paymentRequired: true; quote: BookingQuote; checkout: Checkout };

// An error from the API, keeping which form field it is about.
export class BookingApiError extends Error {
  field?: string;

  constructor(message: string, field?: string) {
    super(message);
    this.field = field;
  }
}

async function post<T>(url: string, payload: unknown, fallbackMessage: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new BookingApiError("Could not reach HiGlow. Please check your internet connection and try again.");
  }
  const body = (await response.json().catch(() => null)) as
    | { data?: T; message?: string; errors?: { field?: string; message: string }[] }
    | null;
  if (!response.ok || !body?.data) {
    const error = body?.errors?.[0];
    // Validation errors carry a generic top-level message; the field's own is clearer.
    throw new BookingApiError(error?.message || body?.message || fallbackMessage, error?.field);
  }
  return body.data;
}

export function createBooking(payload: BookingPayload) {
  return post<BookingResult>(BOOKINGS_URL, payload, "Could not place your booking. Please try again.");
}

export function confirmPayment(input: { razorpayOrderId: string; razorpayPaymentId: string; razorpaySignature: string }) {
  return post<ConfirmedBooking>(
    `${BOOKINGS_URL}/verify-payment`,
    input,
    "We could not confirm your payment. If money was deducted, please call us on +91 74288 08884."
  );
}

// Checkout said the payment failed: the booking stays with our team as a call
// to follow up, marked "payment failed". Best effort — never blocks the form.
export function reportPaymentFailed(razorpayOrderId: string, reason: string) {
  return post<{ recorded: boolean }>(`${BOOKINGS_URL}/payment-failed`, { razorpayOrderId, reason: reason.slice(0, 300) }, "").catch(() => undefined);
}

// Quick Book ("call me back") → Admin → Enquiry Section → HiGlow Quick Booking.
export function createQuickBooking(input: { name: string; phone: string; serviceName: string; message?: string; page?: string }) {
  return post<{ referenceNo: string; serviceName: string }>(
    `${API_BASE_URL}/public/websites/higlow/quick-bookings`,
    input,
    "Could not send your request. Please try again or call us."
  );
}

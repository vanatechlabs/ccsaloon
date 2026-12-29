"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle, CalendarDays, Check, Clock, CreditCard, Home, Loader2, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, Wallet,
} from "lucide-react";
import { formatDuration, formatPrice, type Catalog } from "@/data/services";
import { useCatalog, useLocations, useSite } from "@/components/content/SiteContentProvider";
import {
  BookingApiError, CUSTOM_TIME_FROM, CUSTOM_TIME_TO, ConfirmedBooking, TIME_SLOTS, confirmPayment, createBooking, customTimeMinutes,
  reportPaymentFailed,
} from "@/lib/higlowApi";
import { loadRazorpayCheckout, openRazorpayCheckout } from "@/lib/razorpay";
import { cn } from "@/lib/utils";

// "2026-12-24" for a moment, in India time.
const istDay = (date: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(date);
const DAY_MS = 24 * 60 * 60 * 1000;
const BOOKING_WINDOW_DAYS = 60;

// The next week as date chips.
function upcomingDays(count = 7) {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(now + i * DAY_MS);
    return {
      value: istDay(date),
      week: i === 0 ? "Today" : i === 1 ? "Tomorrow" : new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: "Asia/Kolkata" }).format(date),
      day: new Intl.DateTimeFormat("en-IN", { day: "numeric", timeZone: "Asia/Kolkata" }).format(date),
      month: new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "Asia/Kolkata" }).format(date),
    };
  });
}

const isSlot = (value: string) => (TIME_SLOTS as readonly string[]).includes(value);

function nowIstMinutes() {
  const nowIst = new Date(Date.now() + 330 * 60 * 1000);
  return nowIst.getUTCHours() * 60 + nowIst.getUTCMinutes();
}

// Today's slots that have already ended can't be booked.
function slotEnded(slot: string, day: string) {
  if (day !== istDay(new Date()) || !isSlot(slot)) return false;
  const endMinutes = customTimeMinutes(slot.split(" - ")[1]) ?? 0;
  return nowIstMinutes() >= endMinutes - 30;
}

// "Choose your own time": hour, minute and AM / PM.
const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
const MINUTES = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0"));
type TimeParts = { hour: string; minute: string; meridiem: "AM" | "PM" };
const joinTime = (t: TimeParts) => `${t.hour}:${t.minute} ${t.meridiem}`;
const CUSTOM_TIME_HINT = "Any time between 6:00 AM and 10:00 PM";

// Why an exact time can't be booked, or null when it can.
function customTimeProblem(time: string, day: string) {
  const minutes = customTimeMinutes(time);
  if (minutes === null || minutes < CUSTOM_TIME_FROM || minutes > CUSTOM_TIME_TO) return `Pick a time between 6:00 AM and 10:00 PM`;
  if (day === istDay(new Date()) && minutes <= nowIstMinutes()) return "That time has already passed today — pick a later time";
  return null;
}

const formatDay = (day: string) =>
  new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(new Date(`${day}T12:00:00+05:30`));

const fields = z.object({
  serviceSlug: z.string().min(1, "Choose a service"),
  visitType: z.enum(["SALON", "HOME"]),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date"),
  timeSlot: z.string().min(1, "Pick a time slot"),
  fullName: z.string().trim().min(2, "Please enter your name").max(120),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().email("Enter a valid email").max(160),
  address: z.string().trim().max(300).optional(),
  pincode: z.string().trim().optional(),
  city: z.string().optional(),
  instructions: z.string().trim().max(300).optional(),
  paymentMode: z.enum(["ONLINE", "AFTER_SERVICE"]),
});

// A home visit (or a home-only service) also needs where to come.
const makeSchema = (catalog: Catalog) => fields.superRefine((v, ctx) => {
  const timeProblem = v.timeSlot && !isSlot(v.timeSlot) ? customTimeProblem(v.timeSlot, v.preferredDate) : null;
  if (timeProblem) ctx.addIssue({ code: "custom", path: ["timeSlot"], message: timeProblem });
  const home = v.visitType === "HOME" || catalog.bySlug(v.serviceSlug)?.atHome;
  if (!home) return;
  if (!v.address || v.address.length < 5) ctx.addIssue({ code: "custom", path: ["address"], message: "Enter your full address" });
  if (!v.pincode || !/^\d{6}$/.test(v.pincode)) ctx.addIssue({ code: "custom", path: ["pincode"], message: "Enter a 6-digit pincode" });
  if (!v.city) ctx.addIssue({ code: "custom", path: ["city"], message: "Choose your city" });
});

type FormValues = z.infer<typeof fields>;

const inputCls =
  "w-full rounded-xl border border-[rgba(197,141,100,0.22)] bg-[rgba(255,250,246,0.04)] px-4 py-3 text-sm text-[#fffaf6] placeholder:text-[rgba(245,233,224,0.32)] outline-none transition-all duration-300 focus:border-[#c58d64] focus:bg-[rgba(197,141,100,0.06)] focus:shadow-[0_0_0_4px_rgba(197,141,100,0.12)]";

function Field({ label, error, children, className }: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e4bda2]">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1 block text-[11px] text-red-300">
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

function StepTitle({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#e4bda2] to-[#b9784f] text-xs font-bold text-[#1c1511] shadow-[0_0_18px_rgba(197,141,100,0.35)]">
        {n}
      </span>
      <h3 className="font-brand text-lg tracking-wide text-[#fffaf6]">{children}</h3>
    </div>
  );
}

function Choice({ active, disabled, onClick, children, className }: { active: boolean; disabled?: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <motion.button
      type="button"
      whileTap={disabled ? undefined : { scale: 0.96 }}
      disabled={disabled}
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "relative rounded-xl border text-left transition-all duration-300",
        active
          ? "border-[#c58d64] bg-[rgba(197,141,100,0.14)] text-[#fffaf6] shadow-[0_0_24px_rgba(197,141,100,0.18)]"
          : "border-[rgba(197,141,100,0.2)] bg-[rgba(255,250,246,0.03)] text-[rgba(245,233,224,0.75)] hover:border-[rgba(197,141,100,0.5)] hover:text-[#fffaf6]",
        disabled && "cursor-not-allowed opacity-35 hover:border-[rgba(197,141,100,0.2)]",
        className
      )}
    >
      {children}
    </motion.button>
  );
}

interface BookingFormProps {
  // The service to start with (e.g. from a "Book" button).
  initialSlug?: string;
  // Lock the service (on a service's own page).
  lockService?: boolean;
  // Location pages: start on that city, with the area as a hint for the address.
  defaultCity?: string;
  addressHint?: string;
  onDone?: () => void;
}

type Stage = { kind: "form" } | { kind: "paying" } | { kind: "done"; booking: ConfirmedBooking; paid: boolean; day: string; slot: string };

export function BookingForm({ initialSlug, lockService = false, defaultCity, addressHint, onDone }: BookingFormProps) {
  const catalog = useCatalog();
  const site = useSite();
  const { cities } = useLocations();
  const homeCities = cities.map((c) => c.homeCity);
  const schema = useMemo(() => makeSchema(catalog), [catalog]);
  const days = useMemo(() => upcomingDays(), []);
  const [stage, setStage] = useState<Stage>({ kind: "form" });
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [customDate, setCustomDate] = useState(false);
  const [customTime, setCustomTime] = useState(false);
  const [timeParts, setTimeParts] = useState<TimeParts>({ hour: "11", minute: "00", meridiem: "AM" });

  const {
    register, handleSubmit, watch, setValue, setError, reset, formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      serviceSlug: initialSlug && catalog.bySlug(initialSlug) ? initialSlug : "",
      // Every booking is a home visit: our beautician comes to you.
      visitType: "HOME",
      preferredDate: days[0].value,
      timeSlot: "",
      paymentMode: "ONLINE",
      city: defaultCity ?? homeCities[0] ?? "Ghaziabad",
    },
  });

  const slug = watch("serviceSlug");
  const service = catalog.bySlug(slug);
  const visitType = watch("visitType");
  const day = watch("preferredDate");
  const slot = watch("timeSlot");
  const paymentMode = watch("paymentMode");
  const home = visitType === "HOME" || !!service?.atHome;

  // A home-only service is always a home visit.
  useEffect(() => {
    if (service?.atHome) setValue("visitType", "HOME");
  }, [service?.atHome, setValue]);

  // A slot that ended (today) is cleared when the day changes.
  useEffect(() => {
    if (slot && slotEnded(slot, day)) setValue("timeSlot", "");
  }, [day, slot, setValue]);

  function pickTime(parts: TimeParts) {
    setCustomTime(true);
    setTimeParts(parts);
    setValue("timeSlot", joinTime(parts), { shouldValidate: true });
  }
  const timeProblem = customTime && slot ? customTimeProblem(slot, day) : null;

  const minDay = days[0].value;
  const maxDay = istDay(new Date(Date.now() + BOOKING_WINDOW_DAYS * DAY_MS));

  async function onSubmit(values: FormValues) {
    setApiError(null);
    setSubmitting(true);
    const payload = {
      serviceSlug: values.serviceSlug,
      visitType: home ? ("HOME" as const) : ("SALON" as const),
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      ...(home && { address: values.address, pincode: values.pincode, city: values.city }),
      preferredDate: values.preferredDate,
      timeSlot: values.timeSlot,
      instructions: values.instructions || undefined,
      paymentMode: values.paymentMode,
    };
    try {
      const result = await createBooking(payload);
      if (!result.paymentRequired) {
        setStage({ kind: "done", booking: result.booking, paid: false, day: values.preferredDate, slot: values.timeSlot });
        return;
      }
      await loadRazorpayCheckout();
      setStage({ kind: "paying" });
      const { checkout } = result;
      openRazorpayCheckout(
        {
          key: checkout.keyId,
          order_id: checkout.orderId,
          amount: checkout.amount,
          currency: checkout.currency,
          name: "HiGlow",
          description: checkout.description,
          prefill: checkout.prefill,
          notes: { website: "HiGlow" },
          theme: { color: "#3c3127" },
          handler: async (response) => {
            try {
              const booking = await confirmPayment({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              });
              setStage({ kind: "done", booking, paid: true, day: values.preferredDate, slot: values.timeSlot });
            } catch (error) {
              setStage({ kind: "form" });
              setApiError(error instanceof Error ? error.message : "We could not confirm your payment.");
            }
          },
          modal: {
            ondismiss: () => {
              setStage((s) => (s.kind === "paying" ? { kind: "form" } : s));
              setApiError("Payment was not completed. You can try again, or choose “Pay after service”.");
            },
          },
        },
        (message) => {
          void reportPaymentFailed(checkout.orderId, message);
          setApiError(`${message} You can try again, or choose “Pay after service”.`);
        }
      );
    } catch (error) {
      if (error instanceof BookingApiError && error.field && error.field in fields.shape) {
        setError(error.field as keyof FormValues, { message: error.message });
      }
      setApiError(error instanceof Error ? error.message : "Could not place your booking. Please try again.");
      setStage({ kind: "form" });
    } finally {
      setSubmitting(false);
    }
  }

  if (stage.kind === "done") {
    const whatsapp = `${site.socials.whatsapp}?text=${encodeURIComponent(`Hi HiGlow! My booking ID is ${stage.booking.registrationNo}.`)}`;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", damping: 22, stiffness: 220 }}
        className="flex flex-col items-center px-2 py-8 text-center"
      >
        <div className="relative mb-6">
          <motion.span
            className="absolute inset-0 rounded-full bg-[rgba(197,141,100,0.35)]"
            initial={{ scale: 0.6, opacity: 0.9 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
          />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#e4bda2] to-[#b9784f] shadow-[0_0_40px_rgba(197,141,100,0.45)]">
            <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.2, type: "spring" }}>
              <Check className="h-10 w-10 text-[#1c1511]" strokeWidth={3} />
            </motion.div>
          </div>
        </div>
        <p className="eyebrow mb-2">{stage.paid ? "Payment received" : "Booking received"}</p>
        <h3 className="font-brand text-3xl text-[#fffaf6]">You&apos;re booked, glow on!</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-[rgba(245,233,224,0.7)]">
          Our team will call you shortly to confirm. You&apos;ll also get the details on WhatsApp.
        </p>

        <dl className="mt-7 w-full max-w-sm divide-y divide-[rgba(197,141,100,0.15)] rounded-2xl border border-[rgba(197,141,100,0.25)] bg-[rgba(255,250,246,0.03)] text-left text-sm">
          {[
            ["Booking ID", stage.booking.registrationNo],
            ["Service", stage.booking.serviceName],
            ["When", `${formatDay(stage.day)} · ${stage.slot}`],
            [stage.paid ? "Paid" : "To pay at visit", formatPrice(stage.booking.total)],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 px-5 py-3">
              <dt className="text-[11px] uppercase tracking-[0.18em] text-[#e4bda2]">{label}</dt>
              <dd className="text-right font-medium text-[#fffaf6]">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-7 flex w-full max-w-sm flex-col gap-3 sm:flex-row">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="hg-shine flex flex-1 items-center justify-center gap-2 rounded-full bg-[#c58d64] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#1c1511]">
            <MessageCircle className="h-4 w-4" /> WhatsApp us
          </a>
          <button
            type="button"
            onClick={() => {
              reset();
              setStage({ kind: "form" });
              onDone?.();
            }}
            className="flex flex-1 items-center justify-center rounded-full border border-[rgba(197,141,100,0.45)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#e4bda2] transition-colors hover:bg-[rgba(197,141,100,0.1)]"
          >
            {onDone ? "Done" : "Book another"}
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      {/* 1 · Service */}
      <section>
        <StepTitle n={1}>Choose your service</StepTitle>
        {!lockService && (
          <Field label="Service" error={errors.serviceSlug?.message}>
            <select {...register("serviceSlug")} className={cn(inputCls, "appearance-none")}>
              <option value="" className="bg-[#231a15]">Select a service…</option>
              {catalog.categories.map((category) => (
                <optgroup key={category.key} label={category.title} className="bg-[#231a15] text-[#e4bda2]">
                  {category.items.map((item) => (
                    <option key={item.slug} value={item.slug} className="bg-[#231a15] text-[#fffaf6]">
                      {item.name} — {formatPrice(item.price)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>
        )}
        <AnimatePresence mode="wait">
          {service && (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-3 flex items-center justify-between gap-4 rounded-2xl border border-[rgba(197,141,100,0.3)] bg-gradient-to-br from-[rgba(197,141,100,0.16)] to-[rgba(60,49,39,0.4)] px-5 py-4"
            >
              <div className="min-w-0">
                <p className="truncate font-brand text-lg text-[#fffaf6]">{service.name}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[rgba(245,233,224,0.65)]">
                  <Clock className="h-3.5 w-3.5" /> About {formatDuration(service.duration)}
                  {service.atHome && <><span className="mx-1">·</span><Home className="h-3.5 w-3.5" /> At home</>}
                </p>
              </div>
              <p className="shrink-0 font-brand text-2xl text-[#e4bda2]">{formatPrice(service.price)}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 2 · When */}
      <section>
        <StepTitle n={2}>Pick a date & time</StepTitle>
        <div className="hide-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {days.map((d) => (
            <Choice
              key={d.value}
              active={!customDate && day === d.value}
              onClick={() => {
                setCustomDate(false);
                setValue("preferredDate", d.value, { shouldValidate: true });
              }}
              className="min-w-[66px] shrink-0 px-2.5 py-2.5 text-center"
            >
              <p className="whitespace-nowrap text-[8.5px] font-semibold uppercase tracking-[0.06em] opacity-75">{d.week}</p>
              <p className="font-brand text-xl leading-tight">{d.day}</p>
              <p className="text-[10px] uppercase opacity-70">{d.month}</p>
            </Choice>
          ))}
          <Choice active={customDate} onClick={() => setCustomDate(true)} className="min-w-[66px] shrink-0 px-2.5 py-2.5 text-center">
            <CalendarDays className="mx-auto mb-1 h-5 w-5 text-[#e4bda2]" />
            <p className="text-[10px] font-semibold uppercase">Other</p>
          </Choice>
        </div>
        <AnimatePresence>
          {customDate && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <Field label="Date" error={errors.preferredDate?.message} className="mt-3">
                <input type="date" min={minDay} max={maxDay} {...register("preferredDate")} className={cn(inputCls, "[color-scheme:dark]")} />
              </Field>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {TIME_SLOTS.map((s) => {
            const ended = slotEnded(s, day);
            return (
              <Choice
                key={s}
                active={!customTime && slot === s}
                disabled={ended}
                onClick={() => {
                  setCustomTime(false);
                  setValue("timeSlot", s, { shouldValidate: true });
                }}
                className="px-3 py-2.5 text-center text-xs font-medium"
              >
                {s.replace(" - ", " – ")}
              </Choice>
            );
          })}
          <Choice
            active={customTime}
            onClick={() => pickTime(timeParts)}
            className="col-span-2 flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium sm:col-span-3"
          >
            <Clock className="h-4 w-4 text-[#e4bda2]" />
            {customTime ? `Your time · ${joinTime(timeParts)}` : "Choose your own time"}
          </Choice>
        </div>
        <AnimatePresence>
          {customTime && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="mt-3 flex flex-wrap items-end gap-1.5 sm:gap-2">
                <Field label="Hour" className="w-[68px]">
                  <select aria-label="Hour" value={timeParts.hour} onChange={(e) => pickTime({ ...timeParts, hour: e.target.value })} className={cn(inputCls, "appearance-none px-3 text-center")}>
                    {HOURS.map((h) => <option key={h} value={h} className="bg-[#231a15]">{h}</option>)}
                  </select>
                </Field>
                <span className="pb-2.5 font-brand text-2xl text-[#e4bda2]">:</span>
                <Field label="Minute" className="w-[68px]">
                  <select aria-label="Minute" value={timeParts.minute} onChange={(e) => pickTime({ ...timeParts, minute: e.target.value })} className={cn(inputCls, "appearance-none px-3 text-center")}>
                    {MINUTES.map((m) => <option key={m} value={m} className="bg-[#231a15]">{m}</option>)}
                  </select>
                </Field>
                <div role="group" aria-label="AM or PM">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e4bda2]">AM / PM</span>
                  <div className="flex gap-1.5">
                    {(["AM", "PM"] as const).map((m) => (
                      <Choice key={m} active={timeParts.meridiem === m} onClick={() => pickTime({ ...timeParts, meridiem: m })} className="w-[52px] py-3 text-center text-xs font-semibold">
                        {m}
                      </Choice>
                    ))}
                  </div>
                </div>
              </div>
              {!timeProblem && <p className="mt-2 text-[11px] text-[rgba(245,233,224,0.55)]">{CUSTOM_TIME_HINT} — our team confirms it on call.</p>}
            </motion.div>
          )}
        </AnimatePresence>
        {(timeProblem || errors.timeSlot) && <p className="mt-2 text-[11px] text-red-300">{timeProblem ?? errors.timeSlot?.message}</p>}
      </section>

      {/* 4 · Details */}
      <section>
        <StepTitle n={3}>Your details</StepTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Full name" error={errors.fullName?.message} className="sm:col-span-2">
            <input {...register("fullName")} autoComplete="name" placeholder="Your name" className={inputCls} />
          </Field>
          <Field label="Mobile number" error={errors.phone?.message}>
            <input {...register("phone")} inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10-digit mobile" className={inputCls} />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input {...register("email")} type="email" autoComplete="email" placeholder="you@email.com" className={inputCls} />
          </Field>
        </div>
        <AnimatePresence initial={false}>
          {home && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="grid gap-3 pt-3 sm:grid-cols-2">
                <Field label="Home address" error={errors.address?.message} className="sm:col-span-2">
                  <input {...register("address")} autoComplete="street-address" placeholder={addressHint ?? "House no., society / street, landmark"} className={inputCls} />
                </Field>
                <Field label="Pincode" error={errors.pincode?.message}>
                  <input {...register("pincode")} inputMode="numeric" maxLength={6} autoComplete="postal-code" placeholder="201002" className={inputCls} />
                </Field>
                <Field label="City" error={errors.city?.message}>
                  <select {...register("city")} className={cn(inputCls, "appearance-none")}>
                    {homeCities.map((c) => <option key={c} value={c} className="bg-[#231a15]">{c}</option>)}
                  </select>
                </Field>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <Field label="Anything we should know? (optional)" error={errors.instructions?.message} className="mt-3">
          <textarea {...register("instructions")} rows={2} maxLength={300} placeholder="Skin sensitivity, preferred stylist, look reference…" className={cn(inputCls, "resize-none")} />
        </Field>
      </section>

      {/* 5 · Payment */}
      <section>
        <StepTitle n={4}>How would you like to pay?</StepTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          <Choice active={paymentMode === "ONLINE"} onClick={() => setValue("paymentMode", "ONLINE")} className="p-4">
            <CreditCard className="mb-2 h-5 w-5 text-[#e4bda2]" />
            <p className="text-sm font-semibold">Pay online now</p>
            <p className="mt-0.5 text-[11px] opacity-70">UPI · Cards · Net banking (Razorpay)</p>
          </Choice>
          <Choice active={paymentMode === "AFTER_SERVICE"} onClick={() => setValue("paymentMode", "AFTER_SERVICE")} className="p-4">
            <Wallet className="mb-2 h-5 w-5 text-[#e4bda2]" />
            <p className="text-sm font-semibold">Pay after service</p>
            <p className="mt-0.5 text-[11px] opacity-70">Cash or UPI to the beautician</p>
          </Choice>
        </div>
      </section>

      <AnimatePresence>
        {apiError && (
          <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {apiError}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Summary + submit */}
      <div className="rounded-2xl border border-[rgba(197,141,100,0.3)] bg-[rgba(60,49,39,0.55)] p-5">
        <div className="mb-4 space-y-1.5 text-sm">
          <div className="flex items-center justify-between gap-3 text-[rgba(245,233,224,0.7)]">
            <span className="flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5" /> {service?.name ?? "No service chosen"}</span>
            <span>{service ? formatPrice(service.price) : "—"}</span>
          </div>
          {slot && (
            <div className="flex items-center gap-1.5 text-[rgba(245,233,224,0.6)]">
              <MapPin className="h-3.5 w-3.5" /> At your home · {formatDay(day)} · {slot}
            </div>
          )}
          <div className="flex items-center justify-between border-t border-[rgba(197,141,100,0.2)] pt-2 font-brand text-lg text-[#fffaf6]">
            <span>{paymentMode === "ONLINE" ? "Pay now" : "Pay at visit"}</span>
            <span className="text-[#e4bda2]">{service ? formatPrice(service.price) : "—"}</span>
          </div>
        </div>
        <button
          type="submit"
          disabled={submitting || stage.kind === "paying"}
          className="hg-shine animate-glow flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b9784f] via-[#e4bda2] to-[#c58d64] bg-[length:200%_100%] px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-[#1c1511] transition-[background-position] duration-700 hover:bg-[position:100%_0] disabled:opacity-60"
        >
          {submitting || stage.kind === "paying" ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> {stage.kind === "paying" ? "Waiting for payment…" : "Booking…"}</>
          ) : paymentMode === "ONLINE" ? (
            <>Pay {service ? formatPrice(service.price) : ""} & book</>
          ) : (
            <>Confirm booking</>
          )}
        </button>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[rgba(245,233,224,0.5)]">
          <ShieldCheck className="h-3.5 w-3.5" /> Secure payments by Razorpay ·
          <a href={`tel:${site.phonesRaw[0]}`} className="inline-flex items-center gap-1 hover:text-[#e4bda2]"><Phone className="h-3 w-3" /> {site.phones[0]}</a>
        </p>
      </div>

      {Object.keys(errors).length > 0 && (
        <p className="flex items-center gap-1.5 text-center text-[11px] text-red-300"><AlertCircle className="h-3.5 w-3.5" /> Please fill the highlighted fields above.</p>
      )}
    </form>
  );
}

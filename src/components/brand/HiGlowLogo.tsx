import { cn } from "@/lib/utils";

const SIZES = {
  sm: { box: "h-11 px-3", word: "text-[22px]", tag: "text-[6.5px]" },
  md: { box: "h-14 px-4", word: "text-[28px]", tag: "text-[8px]" },
  lg: { box: "h-20 px-6", word: "text-[40px]", tag: "text-[10px]" },
} as const;

// The HiGlow mark: white "HiGlow" in Tw Cen MT on a coke-brown block, with
// "beauty & salon …by CityCalls" under it (as on the approved brand sheet).
export function HiGlowLogo({ size = "md", className, withTagline = true }: { size?: keyof typeof SIZES; className?: string; withTagline?: boolean }) {
  const s = SIZES[size];
  return (
    <span
      className={cn(
        "group relative inline-flex flex-col items-center justify-center overflow-hidden rounded-[4px] bg-[#3c3127] leading-none text-white shadow-[0_6px_24px_rgba(0,0,0,0.35)] ring-1 ring-[rgba(228,189,162,0.25)]",
        s.box,
        className
      )}
    >
      {/* soft light sweep */}
      <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-[420%]" />
      <span className={cn("font-brand font-normal tracking-[0.01em]", s.word)}>
        HiGlow
      </span>
      {withTagline && (
        <span className={cn("mt-[3px] font-brand uppercase tracking-[0.2em] text-white/75", s.tag)}>beauty &amp; salon …by CityCalls</span>
      )}
    </span>
  );
}

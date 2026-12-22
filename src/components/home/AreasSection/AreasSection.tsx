import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Locations, NCR_PATH, areaPath, cityPath } from "@/data/locations";
import { Highlighted } from "@/components/ui/Highlighted/Highlighted";
import { RevealText } from "@/components/ui/RevealText/RevealText";

// "Areas we serve" — every city with its areas, linking to the local pages
// (Admin → HiGlow → Location Pages / Sub Location Pages).
export function AreasSection({ locations }: { locations: Locations }) {
  const { heading, cities } = locations;
  return (
    <section className="relative overflow-hidden bg-gradient-coke py-24">
      <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-[rgba(197,141,100,0.16)] blur-[110px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <RevealText><p className="eyebrow mb-3">{heading.eyebrow}</p></RevealText>
          <RevealText delay={0.08}>
            <h2 className="font-brand text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-tight text-[#fffaf6]">
              <Highlighted text={heading.heading} highlight={heading.highlight} />
            </h2>
          </RevealText>
          <RevealText delay={0.15}>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[rgba(245,233,224,0.65)]">
              {heading.description}
            </p>
          </RevealText>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {cities.map((city, i) => (
            <RevealText key={city.slug} delay={i * 0.08}>
              <div className="hg-shine h-full rounded-3xl border border-[rgba(197,141,100,0.22)] bg-[rgba(28,21,17,0.6)] p-6 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-[rgba(197,141,100,0.5)]">
                <Link href={cityPath(city)} className="group flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(197,141,100,0.15)] text-[#e4bda2] ring-1 ring-[rgba(197,141,100,0.35)]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-brand text-2xl font-bold text-[#fffaf6]">Salon in {city.name}</span>
                      <span className="block text-xs text-[rgba(245,233,224,0.55)]">{city.salon ? "Salon visit or salon at home" : "Salon at home"}</span>
                    </span>
                  </span>
                  <ArrowRight className="h-5 w-5 text-[#e4bda2] transition-transform group-hover:translate-x-1" />
                </Link>
                <div className="mt-5 flex flex-wrap gap-2">
                  {city.areas.map((area) => (
                    <Link
                      key={area.slug}
                      href={areaPath(city, area)}
                      className="rounded-full border border-[rgba(197,141,100,0.25)] px-3 py-1.5 text-[12px] text-[rgba(245,233,224,0.75)] transition-all duration-300 hover:border-[#c58d64] hover:bg-[rgba(197,141,100,0.12)] hover:text-[#fffaf6]"
                    >
                      {area.name}
                    </Link>
                  ))}
                </div>
              </div>
            </RevealText>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href={NCR_PATH} className="hg-shine inline-flex items-center gap-3 rounded-full border border-[rgba(197,141,100,0.45)] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#fffaf6] transition-colors hover:bg-[rgba(197,141,100,0.12)]">
            Salon in Delhi NCR <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AreasSection;

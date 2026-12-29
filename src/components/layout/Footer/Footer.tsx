"use client";

// HiGlow — Footer.tsx. Every text, link and toggle comes from
// Admin → Website Section → HiGlow → Footer.

import Link from "next/link";
import {
  Instagram,
  Facebook,
  Phone,
  MapPin,
  Mail,
  ArrowUpRight,
  MessageCircle,
  Clock,
  Youtube,
} from "lucide-react";
import { servicePath } from "@/data/services";
import { useCatalog, useLocations, useSettings, useSite } from "@/components/content/SiteContentProvider";
import { HiGlowLogo } from "@/components/brand/HiGlowLogo";
import { NCR_PATH, cityPath } from "@/data/locations";

// ─── STYLES ──────────────────────────────────────────────────────────────────

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .ft {
    position: relative;
    background: #1f1712;
    font-family: 'DM Sans', sans-serif;
    overflow: hidden;
  }

  /* deep blue-tinted dark with subtle texture */
  .ft::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 40% at 15% 0%, rgba(197,141,100,0.05) 0%, transparent 60%),
      radial-gradient(ellipse 50% 35% at 85% 100%, rgba(197,141,100,0.04) 0%, transparent 55%);
    pointer-events: none;
  }

  /* top gold shimmer line */
  .ft-shimmer {
    height: 1px;
    background: linear-gradient(90deg,
      transparent 0%,
      rgba(197,141,100,0.15) 20%,
      rgba(197,141,100,0.7) 50%,
      rgba(197,141,100,0.15) 80%,
      transparent 100%
    );
  }

  /* ── CTA banner ── */
  .ft-cta {
    position: relative;
    z-index: 1;
    max-width: 1280px;
    margin: 0 auto;
    padding: 4rem 2rem 0;
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: 2rem;
    border-bottom: 1px solid rgba(197,141,100,0.1);
    padding-bottom: 3.5rem;
  }
  @media (max-width: 700px) {
    .ft-cta { grid-template-columns: 1fr; text-align: center; }
    .ft-cta-btns { justify-content: center !important; }
  }
  .ft-cta-label {
    font-size: 13px;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: rgba(197,141,100,0.55);
    margin-bottom: 0.6rem;
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }
  .ft-cta-label::before {
    content: '';
    width: 24px; height: 1px;
    background: rgba(197,141,100,0.4);
  }
  .ft-cta-heading {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.6rem, 3.5vw, 2.4rem);
    font-weight: 600;
    color: #f2e2d7;
    line-height: 1.2;
  }
  .ft-cta-heading em {
    font-style: italic;
    font-weight: 400;
    color: #c58d64;
  }
  .ft-cta-btns {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
  }
  .ft-btn-gold {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.6rem;
    background: linear-gradient(135deg, #c58d64, #ae7348);
    color: #1f1712;
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    border-radius: 50px;
    text-decoration: none;
    border: none;
    cursor: pointer;
    transition: box-shadow 0.22s, transform 0.22s;
    white-space: nowrap;
  }
  .ft-btn-gold:hover {
    box-shadow: 0 8px 28px rgba(197,141,100,0.3);
    transform: translateY(-2px);
  }
  .ft-btn-outline {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.6rem;
    background: transparent;
    color: #c58d64;
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    border-radius: 50px;
    text-decoration: none;
    border: 1px solid rgba(197,141,100,0.3);
    cursor: pointer;
    transition: background 0.22s, border-color 0.22s;
    white-space: nowrap;
  }
  .ft-btn-outline:hover {
    background: rgba(197,141,100,0.06);
    border-color: rgba(197,141,100,0.55);
  }

  /* ── Main grid ── */
  .ft-grid {
    position: relative;
    z-index: 1;
    max-width: 1280px;
    margin: 0 auto;
    padding: 3.5rem 2rem;
    display: grid;
    grid-template-columns: 1.6fr 1fr 1fr 1.2fr;
    gap: 3rem;
  }
  @media (max-width: 1024px) {
    .ft-grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 560px) {
    .ft-grid { grid-template-columns: 1fr; gap: 2rem; }
  }

  /* ── Brand column ── */
  .ft-brand-logo {
    display: inline-flex;
    align-items: center;
    gap: 0.85rem;
    text-decoration: none;
    margin-bottom: 1.5rem;
  }
  .ft-logo-mark {
    width: 48px; height: 48px;
    border-radius: 50%;
    border: 1px solid rgba(197,141,100,0.35);
    background: rgba(197,141,100,0.05);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem;
    font-weight: 600;
    color: #c58d64;
    letter-spacing: 0.05em;
    flex-shrink: 0;
  }
  .ft-logo-text { line-height: 1; }
  .ft-logo-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem;
    font-weight: 600;
    color: #f2e2d7;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    display: block;
  }
  .ft-logo-sub {
    font-size: 9px;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: #c58d64;
    margin-top: 2px;
    display: block;
  }

  .ft-tagline {
    font-family: 'Playfair Display', serif;
    font-size: 1rem;
    font-style: italic;
    font-weight: 400;
    color: rgba(225,211,200,0.5);
    line-height: 1.5;
    margin-bottom: 0.85rem;
  }
  .ft-desc {
    font-size: 13px;
    font-weight: 300;
    color: rgba(194,181,172,0.55);
    line-height: 1.75;
    margin-bottom: 1.6rem;
    max-width: 260px;
  }

  /* social icons */
  .ft-socials { display: flex; gap: 0.6rem; }
  .ft-social {
    width: 36px; height: 36px;
    border-radius: 50%;
    border: 1px solid rgba(197,141,100,0.2);
    background: transparent;
    display: flex; align-items: center; justify-content: center;
    color: rgba(197,141,100,0.55);
    text-decoration: none;
    transition: all 0.22s ease;
  }
  .ft-social:hover {
    border-color: rgba(197,141,100,0.55);
    background: rgba(197,141,100,0.07);
    color: #c58d64;
    transform: translateY(-2px);
  }

  /* ── Column shared ── */
  .ft-col-heading {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.38em;
    text-transform: uppercase;
    color: rgba(197,141,100,0.55);
    margin-bottom: 1.4rem;
    display: flex;
    align-items: center;
    gap: 0.55rem;
  }
  .ft-col-heading::after {
    content: '';
    flex: 0 0 40px;
    height: 1px;
    background: rgba(197,141,100,0.15);
  }

  .ft-nav-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem; }
  .ft-nav-link {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 13px;
    font-weight: 300;
    color: #e4bea2;
    text-decoration: none;
    transition: color 0.2s;
  }
  .ft-nav-link svg { opacity: 0; transition: opacity 0.2s, transform 0.2s; transform: translate(-3px, 3px); }
  .ft-nav-link:hover { color: #FFFFFF; }
  .ft-nav-link:hover svg { opacity: 1; transform: translate(0, 0); }

  /* ── Contact column ── */
  .ft-contact-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1.1rem; }
  .ft-contact-item { display: flex; align-items: flex-start; gap: 0.85rem; }
  .ft-contact-icon {
    width: 32px; height: 32px;
    border-radius: 8px;
    background: rgba(197,141,100,0.06);
    border: 1px solid rgba(197,141,100,0.14);
    display: flex; align-items: center; justify-content: center;
    color: #c58d64;
    flex-shrink: 0;
    margin-top: 1px;
  }
  .ft-contact-label {
    font-size: 9px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c58d64;
    margin-bottom: 0.25rem;
    display: block;
  }
  .ft-contact-value {
    font-size: 13px;
    font-weight: 300;
    color: #e4bea2;
    text-decoration: none;
    display: block;
    line-height: 1.55;
    transition: color 0.2s;
  }
  a.ft-contact-value:hover { color: #FFFFFF; }

  /* ── Divider ── */
  .ft-divider {
    position: relative;
    z-index: 1;
    max-width: 1280px;
    margin: 0 auto;
    height: 1px;
    background: linear-gradient(90deg,
      transparent,
      rgba(197,141,100,0.12) 20%,
      rgba(197,141,100,0.22) 50%,
      rgba(197,141,100,0.12) 80%,
      transparent
    );
  }

  /* ── Bottom bar ── */
  .ft-bottom {
    position: relative;
    z-index: 1;
    max-width: 1280px;
    margin: 0 auto;
    padding: 1.4rem 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 1rem;
    flex-wrap: wrap;
  }
  .ft-copy {
    font-size: 13px;
    font-weight: 300;
    color: #FFFFFF;
    letter-spacing: 0.05em;
  }
  @media (max-width: 560px) {
    .ft-bottom { justify-content: center; text-align: center; }
    .ft-cta { padding: 3rem 1.5rem 0; }
    .ft-grid { padding: 2.5rem 1.5rem; }
    .ft-desc { max-width: 100%; }
  }
`;

// ─── WHATSAPP ICON ────────────────────────────────────────────────────────────

function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.93 11.93 0 0012 0C5.37 0 0 5.37 0 12a11.94 11.94 0 001.64 6L0 24l6.18-1.62A11.93 11.93 0 0012 24c6.63 0 12-5.37 12-12a11.93 11.93 0 00-3.48-8.52z" />
    </svg>
  );
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────

// "Ready for your transformation?" with "transformation?" in italics.
function Highlight({ text, highlight }: { text: string; highlight: string }) {
  const at = highlight ? text.indexOf(highlight) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em>{highlight}</em>
      {text.slice(at + highlight.length)}
    </>
  );
}

export function Footer() {
  const SITE = useSite();
  const settings = useSettings();
  const catalog = useCatalog();
  const { cities } = useLocations();
  const picked = settings.services
    .map(({ service }) => catalog.all.find((s) => s.slug === service))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const services = picked.length ? picked : catalog.all.filter((s) => s.popular).slice(0, 7);
  const apps = [
    { href: settings.playStoreUrl, src: "/play.png", label: "Get it on Google Play" },
    { href: settings.appStoreUrl, src: "/apple.png", label: "Download on the App Store" },
  ];
  const socials = [
    { href: SITE.socials.instagram, label: "Instagram", icon: <Instagram size={15} strokeWidth={1.5} /> },
    { href: SITE.socials.facebook, label: "Facebook", icon: <Facebook size={15} strokeWidth={1.5} /> },
    { href: SITE.socials.youtube, label: "YouTube", icon: <Youtube size={15} strokeWidth={1.5} /> },
    { href: SITE.socials.whatsapp, label: "WhatsApp", icon: <WhatsAppIcon size={15} /> },
  ].filter((s) => s.href);
  return (
    <>
      <style>{CSS}</style>

      <footer id="footer" className="ft">
        {/* top shimmer */}
        <div className="ft-shimmer" />

        {/* ── CTA Banner ── */}
        <div className="ft-cta">
          <div>
            {settings.ctaEyebrow && <p className="ft-cta-label">{settings.ctaEyebrow}</p>}
            <h2 className="ft-cta-heading">
              <Highlight text={settings.ctaHeading} highlight={settings.ctaHighlight} />
            </h2>
          </div>
          <div className="ft-cta-btns">
            <a
              href={SITE.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="ft-btn-gold"
            >
              <MessageCircle size={14} strokeWidth={1.5} />
              WhatsApp Us
            </a>
            <a href={`tel:${SITE.phonesRaw[0]}`} className="ft-btn-outline">
              <Phone size={14} strokeWidth={1.5} />
              Call Now
            </a>
          </div>
        </div>

        {/* ── Main 4-col grid ── */}
        <div className="ft-grid">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center mb-4 transition-transform hover:-translate-y-1 duration-300">
              <HiGlowLogo size="md" />
            </Link>

            <p className="ft-tagline">{SITE.tagline}</p>
            {settings.description && <p className="ft-desc">{settings.description}</p>}

            <div className="ft-socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="ft-social">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          {settings.exploreLinks.length > 0 && (
            <div>
              <h4 className="ft-col-heading">{settings.exploreHeading}</h4>
              <ul className="ft-nav-list">
                {settings.exploreLinks.map((l, i) => (
                  <li key={`${l.href}-${i}`}>
                    {l.href.startsWith("/") ? (
                      <Link href={l.href} className="ft-nav-link">
                        {l.label}
                        <ArrowUpRight size={11} strokeWidth={2} />
                      </Link>
                    ) : (
                      <a href={l.href} className="ft-nav-link" {...(/^https?:/i.test(l.href) && { target: "_blank", rel: "noopener noreferrer" })}>
                        {l.label}
                        <ArrowUpRight size={11} strokeWidth={2} />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Services */}
          <div>
            <h4 className="ft-col-heading">{settings.servicesHeading}</h4>
            <ul className="ft-nav-list">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={servicePath(s.slug)} className="ft-nav-link">
                    {s.name}
                    <ArrowUpRight size={11} strokeWidth={2} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="ft-col-heading">{settings.contactHeading}</h4>
            <ul className="ft-contact-list">
              <li className="ft-contact-item">
                <div className="ft-contact-icon">
                  <Phone size={14} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="ft-contact-label">Call Us</span>
                  <a
                    href={`tel:${SITE.phonesRaw[0]}`}
                    className="ft-contact-value"
                  >
                    {SITE.phones[0]}
                  </a>
                </div>
              </li>

              <li className="ft-contact-item">
                <div className="ft-contact-icon">
                  <Mail size={14} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="ft-contact-label">Email</span>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="ft-contact-value"
                  >
                    {SITE.email}
                  </a>
                </div>
              </li>

              <li className="ft-contact-item">
                <div className="ft-contact-icon">
                  <MapPin size={14} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="ft-contact-label">{SITE.addresses.length > 1 ? "Locations" : "Location"}</span>
                  {SITE.addresses.map((address, i) => (
                    <span key={i} className={`ft-contact-value${i > 0 ? " mt-2" : ""}`}>{address}</span>
                  ))}
                </div>
              </li>

              <li className="ft-contact-item">
                <div className="ft-contact-icon">
                  <Clock size={14} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="ft-contact-label">Hours</span>
                  <span className="ft-contact-value">{SITE.hours}</span>
                </div>
              </li>
            </ul>

            {settings.showApps && (
              <div className="mt-6 pt-5 border-t border-[rgba(197,141,100,0.15)]">
                {settings.appHeading && <h4 className="ft-col-heading !mb-3">{settings.appHeading}</h4>}
                <div className="flex items-center gap-2.5 flex-wrap">
                  {apps.map((app) => (
                    <a
                      key={app.src}
                      href={app.href || "#"}
                      {...(app.href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="transition-transform hover:scale-105"
                      aria-label={app.label}
                    >
                      <img src={app.src} alt={app.label} className="h-10 w-auto object-contain rounded" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Divider ── */}
        {/* ── Areas we serve (local pages) ── */}
        {settings.showAreas && (
        <div className="relative z-[1] mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-5 gap-y-2 px-8 pb-6 text-[12px]">
          {settings.areasLabel && <span className="uppercase tracking-[0.2em] text-[#c58d64]">{settings.areasLabel}</span>}
          <Link href={NCR_PATH} className="text-[rgba(245,233,224,0.7)] transition-colors hover:text-[#e4bda2]">Salon in Delhi NCR</Link>
          {cities.map((c) => (
            <Link key={c.slug} href={cityPath(c)} className="text-[rgba(245,233,224,0.7)] transition-colors hover:text-[#e4bda2]">
              Salon in {c.name}
            </Link>
          ))}
        </div>
        )}

        <div className="ft-divider" />

        {/* ── Bottom bar ── */}
        <div className="ft-bottom">
          <p className="ft-copy">
            © {new Date().getFullYear()} {SITE.name} — {settings.copyright}
          </p>
        </div>
      </footer>
    </>
  );
}

export default Footer;

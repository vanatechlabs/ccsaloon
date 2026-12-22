// HiGlow service menu. The booking amount always comes from the CityCalls
// backend's copy (backend/src/modules/websites/higlow/higlowCatalog.ts) — keep
// slugs and prices of both in step.

export type ServiceCategoryKey =
  | "hair"
  | "hair-spa"
  | "skin"
  | "makeup"
  | "waxing"
  | "threading"
  | "nails"
  | "body"
  | "packages"
  | "at-home";

export interface ServiceItem {
  slug: string;
  name: string;
  // Rupees, and about how long it takes in minutes.
  price: number;
  duration: number;
  description: string;
  category: ServiceCategoryKey;
  popular?: boolean;
  // Done at the customer's home only.
  atHome?: boolean;
}

export interface ServiceCategory {
  key: ServiceCategoryKey;
  title: string;
  tagline: string;
  description: string;
  image: string;
  benefits: string[];
  // What every service in this category comes with (service pages).
  includes: string[];
  items: ServiceItem[];
}

type Row = [slug: string, name: string, price: number, duration: number, description: string, flags?: { popular?: boolean; atHome?: boolean }];

const CATEGORY_INFO: Omit<ServiceCategory, "items">[] = [
  {
    key: "hair",
    title: "Hair Care & Styling",
    tagline: "Cut · Colour · Treatment",
    description: "Precision cuts, luminous colour and smoothing therapies by senior stylists — finished with a blow-dry you'll love.",
    image: "/assets/image/hair-styling.jpg",
    benefits: ["Senior stylists", "Ammonia-free colour options", "Bond-repair add-ons", "Personalised consultation"],
    includes: ["Hair & scalp consultation", "Professional products for your hair type", "Wash, condition & styled finish", "Aftercare tips to make it last"],
  },
  {
    key: "hair-spa",
    title: "Hair Spa",
    tagline: "Nourish · Repair · Shine",
    description: "Deep-nourishing hair spa rituals with a relaxing head massage, steam and mask for soft, glossy hair.",
    image: "/assets/service-hair.jpg",
    benefits: ["Relaxing head massage", "Steam & deep mask", "Frizz control", "Visible shine"],
    includes: ["Scalp check", "Massage with nourishing oils", "Steam & treatment mask", "Wash & blow-dry"],
  },
  {
    key: "skin",
    title: "Facials & Skin Care",
    tagline: "Glow · Hydrate · Renew",
    description: "Facials, clean-ups and skin treatments matched to your skin type — for a clear, bright, healthy glow.",
    image: "/assets/image/Facial.jpg",
    benefits: ["Skin-type analysis", "Premium facial kits", "Hygienic single-use tools", "Instant glow"],
    includes: ["Skin analysis", "Cleanse, exfoliate & steam", "Massage & mask", "SPF & home-care advice"],
  },
  {
    key: "makeup",
    title: "Makeup & Bridal",
    tagline: "Party · Engagement · Bridal",
    description: "Camera-ready looks for every occasion — from party glam to HD, airbrush and bridal makeup by expert artists.",
    image: "/assets/image/makeup.jpg",
    benefits: ["Expert makeup artists", "Premium international brands", "Long-wear, sweat-proof finish", "Trial on request"],
    includes: ["Look consultation", "Skin prep & primer", "Full makeup with lashes", "Touch-up tips"],
  },
  {
    key: "waxing",
    title: "Waxing",
    tagline: "Smooth · Gentle · Quick",
    description: "Gentle, hygienic waxing with regular, Rica and chocolate wax options for smooth skin that lasts.",
    image: "/assets/image/Beauty.jpg",
    benefits: ["Single-use spatulas", "Low-pain wax options", "Soothing after-care", "Quick appointments"],
    includes: ["Skin prep", "Wax of your choice", "Soothing post-wax lotion", "Ingrown-hair care tips"],
  },
  {
    key: "threading",
    title: "Threading, Brows & Lashes",
    tagline: "Shape · Define · Lift",
    description: "Neat threading, perfectly shaped brows and lash lifts & extensions that frame your face.",
    image: "/assets/service-beauty.jpg",
    benefits: ["Precise shaping", "Hygienic thread every time", "Face-shape mapping", "Natural results"],
    includes: ["Shape consultation", "Threading / styling", "Soothing finish", "Aftercare advice"],
  },
  {
    key: "nails",
    title: "Manicure, Pedicure & Nails",
    tagline: "Gel · Extensions · Art",
    description: "Relaxing manicures and pedicures, long-lasting gel, extensions and nail art in the latest trends.",
    image: "/assets/image/nail.jpg",
    benefits: ["Sterilised tools", "Long-lasting gel", "Trend-led nail art", "Relaxing massage"],
    includes: ["Soak & cuticle care", "Shaping & buffing", "Scrub & massage", "Polish or finish of your choice"],
  },
  {
    key: "body",
    title: "Body Care",
    tagline: "Polish · Scrub · Spa",
    description: "Full-body polishing, scrubs, spa and bleach treatments for soft, even-toned, radiant skin.",
    image: "/assets/service-facial.jpg",
    benefits: ["Full-body glow", "Premium body products", "Private, hygienic rooms", "Relaxing therapy"],
    includes: ["Skin prep", "Exfoliation / treatment", "Massage & wrap", "Moisturising finish"],
  },
  {
    key: "packages",
    title: "Packages & Combos",
    tagline: "More care · Better value",
    description: "Bundled beauty, bridal and monthly packages that give you more services for less.",
    image: "/assets/hero-bridal.jpg",
    benefits: ["Save more than single services", "One relaxed visit", "Bridal planning", "Monthly membership"],
    includes: ["Personal consultation", "All services in the package", "Premium products", "Priority slot booking"],
  },
  {
    key: "at-home",
    title: "Salon at Home",
    tagline: "HiGlow comes to you",
    description: "Trained beauticians at your doorstep with sanitised kits, disposables and everything needed for a salon finish at home.",
    image: "/assets/gallery-3.jpg",
    benefits: ["Verified beauticians", "Sanitised kits & disposables", "On-time arrival", "Clean-up after service"],
    includes: ["Beautician visit to your home", "All products & disposables", "Services as per package", "Mess-free clean-up"],
  },
];

const ROWS: Record<ServiceCategoryKey, Row[]> = {
  hair: [
    ["haircut-styling", "Haircut & Styling", 499, 45, "A cut tailored to your face shape and lifestyle, finished with a blow-dry.", { popular: true }],
    ["hair-wash-blow-dry", "Hair Wash & Blow Dry", 399, 30, "A refreshing wash, conditioning and a smooth, bouncy blow-dry."],
    ["hair-styling", "Hair Styling", 599, 40, "Curls, waves, straight or sleek — styled for your day or night out."],
    ["hairstyling-for-events", "Hairstyling for Events", 1499, 60, "Buns, braids and updos that hold beautifully through any function."],
    ["head-massage", "Head Massage", 399, 30, "A calming oil head massage that relieves stress and nourishes the scalp."],
    ["hair-coloring", "Hair Coloring", 1499, 90, "Highlights, streaks or a fresh shade with care-rich colour."],
    ["global-hair-color", "Global Hair Color", 2999, 120, "Even, all-over colour from root to tip with a glossy finish.", { popular: true }],
    ["root-touch-up", "Root Touch-Up", 999, 60, "Cover regrowth and greys at the roots to match your colour."],
    ["hair-straightening", "Hair Straightening", 3999, 180, "Long-lasting straight, sleek hair that's easy to manage."],
    ["hair-smoothening", "Hair Smoothening", 3499, 180, "Tames frizz for softer, smoother, natural-looking hair."],
    ["keratin-treatment", "Keratin Treatment", 4499, 180, "Keratin infusion for frizz-free, shiny and stronger hair.", { popular: true }],
    ["hair-rebonding", "Hair Rebonding", 4999, 210, "Permanently restructures hair for poker-straight results."],
    ["hair-treatment", "Hair Treatment", 1499, 60, "A targeted repair treatment for dry, damaged or chemically treated hair."],
    ["anti-dandruff-treatment", "Anti-Dandruff Treatment", 999, 45, "Scalp treatment that clears flakes and soothes itchiness."],
    ["hair-fall-treatment", "Hair Fall Treatment", 1199, 45, "Strengthening scalp therapy to reduce hair fall and boost growth."],
    ["hair-botox-treatment", "Hair Botox Treatment", 4999, 150, "Deep conditioning that fills damaged strands for fuller, glossy hair."],
    ["premium-hair-botox-treatment", "Premium Hair Botox Treatment", 6999, 180, "Our richest botox therapy for maximum repair, smoothness and shine."],
  ],
  "hair-spa": [
    ["hair-spa", "Hair Spa", 999, 60, "Classic hair spa with massage, steam and a nourishing mask.", { popular: true }],
    ["basic-hair-spa", "Basic Hair Spa", 799, 45, "A quick nourishing spa to revive dull, tired hair."],
    ["premium-hair-spa", "Premium Hair Spa", 1499, 75, "Premium spa products for intense hydration and silky softness."],
    ["deep-conditioning-hair-spa", "Deep Conditioning Hair Spa", 1799, 75, "Intensive conditioning for very dry, frizzy or coloured hair."],
  ],
  skin: [
    ["facial", "Facial", 999, 60, "A classic facial that cleanses, nourishes and brightens your skin."],
    ["cleanup", "Cleanup", 599, 40, "Quick deep-cleanse to unclog pores and refresh tired skin."],
    ["skin-cleanup", "Skin Cleanup", 699, 45, "Exfoliation, blackhead removal and a calming mask."],
    ["fruit-facial", "Fruit Facial", 899, 60, "Vitamin-rich fruit extracts for a fresh, natural glow."],
    ["pearl-facial", "Pearl Facial", 1199, 60, "Pearl-powder facial for even tone and a luminous finish."],
    ["gold-facial", "Gold Facial", 1499, 70, "24K gold-infused facial for radiant, festive-ready skin.", { popular: true }],
    ["diamond-facial", "Diamond Facial", 1799, 75, "Micro-exfoliating diamond facial for brighter, smoother skin."],
    ["hydrating-facial", "Hydrating Facial", 1499, 60, "Deep hydration for plump, dewy, comfortable skin.", { popular: true }],
    ["acne-facial", "Acne Facial", 1399, 60, "Purifying facial that calms breakouts and controls oil."],
    ["anti-ageing-facial", "Anti-Ageing Facial", 1999, 75, "Firming facial that softens fine lines and lifts the skin."],
    ["bridal-facial", "Bridal Facial", 2499, 90, "A luxurious multi-step facial for a bridal-day glow."],
    ["back-facial", "Back Facial", 1199, 45, "Deep-cleansing back treatment for clear, smooth skin."],
    ["skin-polishing", "Skin Polishing", 1999, 60, "Polishing treatment that evens tone and adds instant radiance."],
    ["de-tan-treatment", "De-Tan Treatment", 699, 40, "Removes sun tan and dullness for brighter, even skin."],
    ["bleach", "Bleach", 399, 25, "Gentle bleach to lighten facial hair and brighten skin."],
    ["face-bleach", "Face Bleach", 299, 20, "Quick face bleach for an instantly even look."],
    ["bridal-skin-care", "Bridal Skin Care", 3999, 120, "A complete skin-prep session for brides-to-be."],
  ],
  makeup: [
    ["makeup", "Makeup", 1999, 60, "Soft, natural makeup for day events, meetings or photos."],
    ["party-makeup", "Party Makeup", 2499, 75, "Glam party makeup with lashes that lasts all night.", { popular: true }],
    ["engagement-makeup", "Engagement Makeup", 5999, 120, "Elegant engagement look with hairstyling-ready finish."],
    ["reception-makeup", "Reception Makeup", 7999, 120, "Statement reception look made for lights and cameras."],
    ["hd-makeup", "HD Makeup", 8999, 120, "High-definition makeup that looks flawless on camera."],
    ["airbrush-makeup", "Airbrush Makeup", 11999, 150, "Feather-light airbrush finish that's sweat- and smudge-proof."],
    ["bridal-makeup", "Bridal Makeup", 14999, 180, "Your dream bridal look — skin prep, makeup, lashes & draping.", { popular: true }],
    ["saree-draping", "Saree Draping", 499, 20, "Neat, secure saree or dupatta draping in your favourite style."],
  ],
  waxing: [
    ["waxing", "Waxing", 599, 45, "Arms, half legs and underarms waxing in one quick visit."],
    ["face-waxing", "Face Waxing", 299, 20, "Gentle face wax for smooth, glowing skin."],
    ["underarm-waxing", "Underarm Waxing", 149, 10, "Quick, hygienic underarm wax."],
    ["half-arms-waxing", "Half Arms Waxing", 249, 15, "Smooth forearms with a gentle wax."],
    ["full-arms-waxing", "Full Arms Waxing", 399, 20, "Full arms wax for silky smooth skin.", { popular: true }],
    ["half-legs-waxing", "Half Legs Waxing", 349, 20, "Below-knee wax for smooth legs."],
    ["full-legs-waxing", "Full Legs Waxing", 599, 30, "Full legs wax with soothing after-care."],
    ["full-body-waxing", "Full Body Waxing", 1999, 90, "Complete body waxing in one relaxed session."],
    ["rica-waxing", "Rica Waxing", 999, 45, "Italian Rica wax — less pain, ideal for sensitive skin.", { popular: true }],
    ["chocolate-waxing", "Chocolate Waxing", 899, 45, "Nourishing chocolate wax that's gentle on skin."],
  ],
  threading: [
    ["threading", "Threading", 99, 15, "Eyebrows and upper lip threading together."],
    ["eyebrow-threading", "Eyebrow Threading", 49, 10, "Clean, defined brows shaped to your face.", { popular: true }],
    ["upper-lip-threading", "Upper Lip Threading", 39, 5, "Quick, precise upper lip threading."],
    ["chin-threading", "Chin Threading", 39, 5, "Neat chin threading in minutes."],
    ["full-face-threading", "Full Face Threading", 249, 25, "Full face threading for a smooth, clean look."],
    ["eyebrow-shaping", "Eyebrow Shaping", 149, 15, "Brow mapping and shaping for your best arch."],
    ["eyelash-lift", "Eyelash Lift", 1999, 60, "Lifts and curls your natural lashes for weeks."],
    ["eyelash-extensions", "Eyelash Extensions", 2999, 90, "Fuller, longer lashes with natural-looking extensions."],
  ],
  nails: [
    ["manicure", "Manicure", 499, 40, "Classic manicure with cuticle care, massage and polish."],
    ["pedicure", "Pedicure", 599, 45, "Classic pedicure with soak, scrub, massage and polish."],
    ["manicure-pedicure", "Manicure & Pedicure", 999, 80, "Hands and feet pampered together — better value.", { popular: true }],
    ["spa-manicure", "Spa Manicure", 799, 50, "Spa manicure with mask and extended massage."],
    ["spa-pedicure", "Spa Pedicure", 999, 60, "Spa pedicure with salts, mask and relaxing massage."],
    ["gel-manicure", "Gel Manicure", 999, 60, "Chip-free gel polish that stays glossy for weeks.", { popular: true }],
    ["nail-extension", "Nail Extension", 1499, 90, "Gel or acrylic extensions in your preferred length and shape."],
    ["nail-art", "Nail Art", 499, 30, "French, ombre, chrome and custom nail art designs."],
    ["nail-removal", "Nail Removal", 299, 20, "Safe removal of gel or extensions without damage."],
  ],
  body: [
    ["body-polishing", "Body Polishing", 2999, 90, "Full-body polishing for soft, radiant, even skin.", { popular: true }],
    ["body-scrub", "Body Scrub", 1499, 60, "Exfoliating scrub that removes dead skin and smooths."],
    ["body-spa", "Body Spa", 2499, 90, "Relaxing full-body spa with massage and wrap."],
    ["body-bleach", "Body Bleach", 1499, 60, "Full-body bleach for an even, brighter tone."],
  ],
  packages: [
    ["basic-beauty-package", "Basic Beauty Package", 1299, 120, "Threading, waxing, clean-up and manicure essentials."],
    ["glow-glam-package", "Glow & Glam Package", 2499, 150, "Facial, waxing, threading and a hair spa for a full glow-up.", { popular: true }],
    ["party-ready-package", "Party Ready Package", 3499, 180, "Clean-up, party makeup and hairstyling before your big night."],
    ["hair-beauty-combo", "Hair & Beauty Combo", 1999, 150, "Haircut, hair spa, threading and clean-up together."],
    ["skin-care-combo", "Skin Care Combo", 1799, 120, "Facial, de-tan and bleach for bright, even skin."],
    ["nail-care-combo", "Nail Care Combo", 1299, 100, "Manicure, pedicure and nail art in one visit."],
    ["full-body-care-package", "Full Body Care Package", 4999, 240, "Body polishing, full body wax and a relaxing spa."],
    ["complete-salon-package", "Complete Salon Package", 5999, 300, "Hair, skin, nails and waxing — the full HiGlow experience."],
    ["pre-bridal-package", "Pre-Bridal Package", 9999, 360, "Multi-session skin, hair and body prep before the wedding.", { popular: true }],
    ["bridal-beauty-package", "Bridal Beauty Package", 19999, 420, "Bridal makeup, hairstyling, draping, nails and skin prep."],
    ["monthly-beauty-membership", "Monthly Beauty Membership", 2999, 120, "Monthly essentials with member pricing and priority slots."],
  ],
  "at-home": [
    ["womens-salon-at-home", "Women's Salon at Home", 999, 90, "Waxing, threading, clean-up and more by a beautician at home.", { popular: true, atHome: true }],
    ["premium-salon-at-home", "Premium Salon at Home", 1999, 120, "Premium products and senior beauticians at your doorstep.", { atHome: true }],
    ["luxury-beauty-at-home", "Luxury Beauty at Home", 3499, 150, "Our most indulgent at-home facial, spa and grooming experience.", { atHome: true }],
  ],
};

export const SERVICE_CATEGORIES: ServiceCategory[] = CATEGORY_INFO.map((info) => ({
  ...info,
  items: ROWS[info.key].map(([slug, name, price, duration, description, flags]) => ({
    slug, name, price, duration, description, category: info.key, ...flags,
  })),
}));

export const ALL_SERVICES: ServiceItem[] = SERVICE_CATEGORIES.flatMap((c) => c.items);

const BY_SLUG = new Map(ALL_SERVICES.map((s) => [s.slug, s]));
export const serviceBySlug = (slug: string) => BY_SLUG.get(slug);
export const categoryByKey = (key: ServiceCategoryKey) => SERVICE_CATEGORIES.find((c) => c.key === key)!;

export const servicePath = (slug: string) => `/services/${slug}`;

export const formatPrice = (rupees: number) => `₹${rupees.toLocaleString("en-IN")}`;

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} hr ${m} min` : `${h} hr${h > 1 ? "s" : ""}`;
}

export const FEATURED: { key: ServiceCategoryKey; title: string; image: string; blurb: string }[] = [
  { key: "hair", title: "Hair Styling", image: "/assets/image/hair-styling.jpg", blurb: "Cut · Colour · Keratin" },
  { key: "skin", title: "Facials", image: "/assets/image/Facial.jpg", blurb: "Glow · Hydrate · Renew" },
  { key: "makeup", title: "Makeup & Bridal", image: "/assets/image/makeup.jpg", blurb: "Party · HD · Bridal" },
  { key: "nails", title: "Mani & Pedi", image: "/assets/image/mani.jpg", blurb: "Spa · Gel · Nail Art" },
  { key: "waxing", title: "Waxing & Threading", image: "/assets/image/Beauty.jpg", blurb: "Rica · Chocolate · Brows" },
  { key: "at-home", title: "Salon at Home", image: "/assets/image/nail.jpg", blurb: "HiGlow at your doorstep" },
];

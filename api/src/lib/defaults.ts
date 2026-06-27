// Default editable site content for Alzario Infrastructure.
// Used by prisma/seed.ts and as a fallback in GET /settings so the site
// is never empty even before the admin customises anything.

const IMG = {
  hero: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80",
  about:
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1400&q=80",
};

export const DEFAULT_SETTINGS = {
  brandName: "Alzario Infrastructure",
  tagline: "Developer & Contractor · Civil Contractor & Interior Decorator",
  logoUrl: "",
  hero: {
    eyebrow: "Building Excellence Since 2009",
    headline: "We Build Spaces That Stand The Test Of Time",
    subtext:
      "Alzario Infrastructure is a construction management, civil contracting and interior decoration firm — delivering turnkey projects with integrity, precision and superior workmanship.",
    image: IMG.hero,
    ctaText: "Start Your Project",
    ctaLink: "/contact",
    secondaryCtaText: "View Our Work",
    secondaryCtaLink: "/projects",
  },
  stats: [
    { label: "Years of Experience", value: 15, suffix: "+" },
    { label: "Projects Delivered", value: 120, suffix: "+" },
    { label: "Sq. Ft. Constructed", value: 850, suffix: "K+" },
    { label: "Happy Clients", value: 95, suffix: "+" },
  ],
  about: {
    heading: "About Alzario Infrastructure",
    story:
      "Alzario Infrastructure is a construction management / interior decoration and general contracting firm. We continue to build our reputation through integrity, competitive pricing, and a genuine concern for each of our customer's special needs. Every project undertaken with us is under the direct supervision of one of our principals — we constantly monitor the project, touching base with you on a daily basis. Our attention to the little details is unparalleled in the general contracting industry and we take great pride in quality.",
    mission:
      "To deliver value-added interior and architectural design and execution projects for a wide profile of clients — communicating clearly so they are continuously informed of the process and every key decision, and always feel in control.",
    vision:
      "To be the most trusted name in turnkey construction and interior execution, backed by experienced engineers, project managers and a strong skilled force — using the finest materials and superior workmanship to enhance the quality of life.",
    image: IMG.about,
  },
  whyChooseUs: [
    {
      title: "Turnkey Execution",
      text: "From foundation to finishing and interiors — one accountable team handles the entire project lifecycle.",
    },
    {
      title: "Daily Site Supervision",
      text: "Experienced engineers and supervisors monitor every site daily, resolving issues early.",
    },
    {
      title: "Quality Control Program",
      text: "Field inspections plus document review for accuracy, the most current methods and materials.",
    },
    {
      title: "Transparent Communication",
      text: "You stay informed of progress and every key decision, with no hidden surprises.",
    },
  ],
  process: [
    { step: "01", title: "Consultation", text: "We assess your needs, schedule, concerns and vision for the project." },
    { step: "02", title: "Design & Planning", text: "Creative, practical and cost-effective solutions, drawings and budgeting." },
    { step: "03", title: "Construction", text: "Skilled execution with daily inspections and strict quality control." },
    { step: "04", title: "Handover", text: "Finishing, interiors and a clean handover — on time, every time." },
  ],
  contact: {
    phone: "+91 95559 65987",
    email: "info@alzario.com",
    address: "G-50/2, AL-Noor Plaza, Kalindi Kunj Road, Okhla, New Delhi – 110025",
    mapLat: 28.5469,
    mapLng: 77.3036,
    hours: "Mon – Sat: 9:00 AM – 7:00 PM",
  },
  socials: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
    whatsapp: "919555965987",
  },
};

export type SiteSettings = typeof DEFAULT_SETTINGS;

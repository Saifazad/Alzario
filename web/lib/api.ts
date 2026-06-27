import type {
  Project,
  Service,
  Testimonial,
  TeamMember,
  SiteSettings,
} from "./types";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

/**
 * Server-side fetch helper. Fully dynamic (no-store) so admin changes are
 * reflected immediately. Returns `fallback` if the API is unreachable, so the
 * marketing site never crashes when the backend/DB is not yet connected.
 */
async function getJSON<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${path}`, { cache: "no-store" });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export const getProjects = (query = "") =>
  getJSON<Project[]>(`/projects${query}`, []);

export const getProject = (slug: string) =>
  getJSON<Project | null>(`/projects/${slug}`, null);

export const getServices = () => getJSON<Service[]>("/services", []);

export const getService = (slug: string) =>
  getJSON<Service | null>(`/services/${slug}`, null);

export const getTestimonials = () =>
  getJSON<Testimonial[]>("/testimonials", []);

export const getTeam = () => getJSON<TeamMember[]>("/team", []);

export const getSettings = () =>
  getJSON<SiteSettings>("/settings", DEFAULT_SETTINGS);

// Mirror of api/src/lib/defaults.ts so the frontend renders even with no backend.
export const DEFAULT_SETTINGS: SiteSettings = {
  brandName: "Alzario Infrastructure",
  tagline: "Developer & Contractor · Civil Contractor & Interior Decorator",
  logoUrl: "",
  hero: {
    eyebrow: "Building Excellence Since 2009",
    headline: "We Build Spaces That Stand The Test Of Time",
    subtext:
      "Alzario Infrastructure is a construction management, civil contracting and interior decoration firm — delivering turnkey projects with integrity, precision and superior workmanship.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80",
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
      "Alzario Infrastructure is a construction management / interior decoration and general contracting firm. We continue to build our reputation through integrity, competitive pricing, and a genuine concern for each of our customer's special needs. Every project is under the direct supervision of one of our principals — we constantly monitor the project, touching base with you on a daily basis.",
    mission:
      "To deliver value-added interior and architectural design and execution projects — communicating clearly so clients are continuously informed and always feel in control.",
    vision:
      "To be the most trusted name in turnkey construction and interior execution, using the finest materials and superior workmanship to enhance the quality of life.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1400&q=80",
  },
  whyChooseUs: [
    { title: "Turnkey Execution", text: "From foundation to finishing and interiors — one accountable team." },
    { title: "Daily Site Supervision", text: "Engineers and supervisors monitor every site daily." },
    { title: "Quality Control Program", text: "Field inspections plus document review for accuracy." },
    { title: "Transparent Communication", text: "You stay informed of progress and every key decision." },
  ],
  process: [
    { step: "01", title: "Consultation", text: "We assess your needs, schedule and vision." },
    { step: "02", title: "Design & Planning", text: "Creative, cost-effective solutions and budgeting." },
    { step: "03", title: "Construction", text: "Skilled execution with daily quality control." },
    { step: "04", title: "Handover", text: "Finishing, interiors and a clean handover, on time." },
  ],
  contact: {
    phone: "+91 95559 65987",
    email: "info@alzario.com",
    address: "G-50/2, AL-Noor Plaza, Kalindi Kunj Road, Okhla, New Delhi – 110025",
    mapLat: 28.5469,
    mapLng: 77.3036,
    hours: "Mon – Sat: 9:00 AM – 7:00 PM",
  },
  socials: { facebook: "", instagram: "", linkedin: "", youtube: "", whatsapp: "919555965987" },
};

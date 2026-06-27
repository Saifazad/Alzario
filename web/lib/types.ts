export type ProjectStatus = "completed" | "ongoing";
export type LeadStatus = "new" | "contacted" | "won" | "lost";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  location: string | null;
  sizeSqft: number | null;
  lat: number | null;
  lng: number | null;
  summary: string | null;
  description: string | null;
  coverImage: string | null;
  gallery: string[];
  featured: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  group: string;
  summary: string | null;
  description: string | null;
  image: string | null;
  icon: string | null;
  bullets: string[];
  featured: boolean;
  sortOrder: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string | null;
  quote: string;
  rating: number;
  avatar: string | null;
  published: boolean;
  sortOrder: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string | null;
  photo: string | null;
  bio: string | null;
  sortOrder: number;
}

export interface Lead {
  id: string;
  name: string;
  email: string | null;
  phone: string;
  serviceInterest: string | null;
  message: string | null;
  status: LeadStatus;
  notes: string | null;
  createdAt: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  logoUrl: string;
  hero: {
    eyebrow: string;
    headline: string;
    subtext: string;
    image: string;
    ctaText: string;
    ctaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
  };
  stats: { label: string; value: number; suffix: string }[];
  about: { heading: string; story: string; mission: string; vision: string; image: string };
  whyChooseUs: { title: string; text: string }[];
  process: { step: string; title: string; text: string }[];
  contact: {
    phone: string;
    email: string;
    address: string;
    mapLat: number;
    mapLng: number;
    hours: string;
  };
  socials: {
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
    whatsapp: string;
  };
}

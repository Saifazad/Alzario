import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";
import { DEFAULT_SETTINGS } from "../src/lib/defaults";

const prisma = new PrismaClient();

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const CONSTRUCTION = [
  u("1504307651254-35680f356dfd"),
  u("1541888946425-d81bb19240f5"),
  u("1503387762-592deb58ef4e"),
  u("1486406146926-c627a92ad1ab"),
  u("1581094794329-c8112a89af12"),
  u("1487958449943-2429e8be8625"),
  u("1564013799919-ab600027ffc6"),
  u("1600585154340-be6161a56a0c"),
];
const INTERIOR = [
  u("1586023492125-27b2c045efd7"),
  u("1616594039964-ae9021a400a0"),
  u("1618221195710-dd6b41faaea6"),
  u("1600210492486-724fe5c67fb0"),
];

async function main() {
  console.log("🌱 Seeding Alzario Infrastructure database...");

  // ---- Admin user ----
  const email = (process.env.ADMIN_EMAIL || "admin@alzario.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "Admin@12345";
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "Alzario Admin",
      role: "admin",
      passwordHash: await hashPassword(password),
    },
  });
  console.log(`   ✓ Admin user: ${email} / ${password}`);

  // ---- Site settings ----
  await prisma.siteSetting.upsert({
    where: { id: 1 },
    update: { data: DEFAULT_SETTINGS },
    create: { id: 1, data: DEFAULT_SETTINGS },
  });
  console.log("   ✓ Site settings");

  // ---- Services ----
  await prisma.service.deleteMany();
  const services = [
    {
      title: "Building Construction",
      group: "Construction",
      icon: "Building2",
      summary: "Residential, commercial and institutional structures — from foundation to finishing.",
      description:
        "We build the most constructive structures across every category — residential homes, commercial complexes, retail outlets, resorts, restaurants, shopping malls, institutions and hospitals. Daily inspections by our Project Manager and quality control team resolve issues early, eliminating unexpected costs and non-compliance.",
      bullets: ["Residential & Commercial", "Shopping Malls & Retail", "Institutions & Hospitals", "Resorts & Restaurants"],
      image: CONSTRUCTION[1],
      featured: true,
    },
    {
      title: "Civil Engineering & RCC Structure",
      group: "Construction",
      icon: "HardHat",
      summary: "Expert RCC framework, structural design and execution backed by in-house engineers.",
      description:
        "Our civil engineering team brings experience and expertise to every project — utilising research, planning and creativity to deliver high-quality, practical and cost-effective structural solutions, from basement to top floor.",
      bullets: ["RCC Framework", "Structural Design", "Foundation to Roof", "Quality Control Program"],
      image: CONSTRUCTION[0],
      featured: true,
    },
    {
      title: "Landscaping & Site Development",
      group: "Construction",
      icon: "Trees",
      summary: "Outdoor spaces, hardscaping and site development that complement your build.",
      description: "Complete site development and landscaping services that enhance the value and appeal of your property.",
      bullets: ["Hardscaping", "Green Spaces", "Pathways & Boundary", "Drainage"],
      image: CONSTRUCTION[5],
    },
    {
      title: "Interior Design & Decoration",
      group: "Interior",
      icon: "Sofa",
      summary: "Turnkey interiors — from initial concept and material selection to execution.",
      description:
        "We achieve the highest level of interior design with a turnkey approach. Our designers participate from initial concepts, furniture and decorative selections, document production and budgeting — managed by experienced engineers and a strong skilled force of carpenters, gypsum, POP, electrical, flooring and painting experts using the finest materials.",
      bullets: ["Concept to Execution", "Furniture & Decor", "Soft Furnishing", "Premium Finishes"],
      image: INTERIOR[0],
      featured: true,
    },
    {
      title: "Modular Kitchen & Wardrobes",
      group: "Interior",
      icon: "CookingPot",
      summary: "Functional, beautiful modular kitchens and storage built to last.",
      description: "Custom modular kitchens, wardrobes and storage solutions crafted by skilled carpenters using premium materials and hardware.",
      bullets: ["Modular Kitchen", "Wardrobes", "Wooden Work", "Premium Hardware"],
      image: INTERIOR[3],
    },
    {
      title: "False Ceiling & POP Work",
      group: "Interior",
      icon: "Layers",
      summary: "Gypsum, POP and false ceiling work with concealed lighting design.",
      description: "Expert gypsum and POP work, designer false ceilings and concealed lighting that transform any space.",
      bullets: ["Gypsum Ceiling", "POP Work", "Cove Lighting", "Designer Profiles"],
      image: INTERIOR[2],
    },
    {
      title: "Waterproofing, Tiling & Flooring",
      group: "Interior",
      icon: "Droplets",
      summary: "Wall tiling, flooring, wall plaster, wallpaper and reliable waterproofing.",
      description: "Complete finishing services — flooring, wall tiling, plaster, wallpaper, sanitary ware and long-lasting waterproofing.",
      bullets: ["Waterproofing", "Wall & Floor Tiling", "Wall Plaster & Paper", "Sanitary Ware"],
      image: INTERIOR[1],
    },
    {
      title: "Turnkey Projects",
      group: "Contract",
      icon: "KeyRound",
      summary: "End-to-end delivery — structure plus interiors, handed over ready to use.",
      description:
        "We have the infrastructure and technical capabilities to undertake Turnkey projects in large volume — managed by experienced engineers and supervisors with a strong skilled force, using the finest material and superior workmanship.",
      bullets: ["Single Point of Contact", "Structure + Interior", "On-time Handover", "Fixed Budgeting"],
      image: CONSTRUCTION[7],
      featured: true,
    },
    {
      title: "Architecture & Engineering Design",
      group: "Contract",
      icon: "PencilRuler",
      summary: "Architectural design, drawings, planning and city submittals.",
      description: "Architect designing and engineering services — from initial drawings and planning to city submittals and project coordination.",
      bullets: ["Architectural Design", "Drawings & Planning", "City Submittals", "Project Coordination"],
      image: CONSTRUCTION[4],
    },
    {
      title: "Renovation & Demolition",
      group: "Contract",
      icon: "Hammer",
      summary: "Safe demolition and full renovation of existing structures.",
      description: "Professional demolition and renovation services, executed safely and on schedule.",
      bullets: ["Safe Demolition", "Structural Renovation", "Debris Management", "Re-construction"],
      image: CONSTRUCTION[2],
    },
    {
      title: "AMC – Annual Maintenance",
      group: "Contract",
      icon: "Wrench",
      summary: "Annual maintenance contracts to keep your property in top condition.",
      description: "Comprehensive AMC and collaboration / developer-builder contracts in large volume, with timely, quality-conscious service.",
      bullets: ["Annual Maintenance", "Collaboration Contract", "Developer Builder", "Timely Service"],
      image: CONSTRUCTION[3],
    },
  ];
  for (let i = 0; i < services.length; i++) {
    const s = services[i];
    await prisma.service.create({
      data: {
        slug: s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        title: s.title,
        group: s.group,
        icon: s.icon,
        summary: s.summary,
        description: s.description,
        bullets: s.bullets,
        image: s.image,
        featured: s.featured || false,
        sortOrder: i,
      },
    });
  }
  console.log(`   ✓ ${services.length} services`);

  // ---- Projects (from Golden Eye portfolio, branded Alzario) ----
  await prisma.project.deleteMany();
  const projects = [
    {
      title: "Multi-Storey Residential — Okhla",
      category: "Residential",
      status: "completed" as const,
      location: "Okhla, South Delhi",
      sizeSqft: 10000,
      lat: 28.5355, lng: 77.291,
      summary: "Basement to fifth floor full building construction with complete interiors.",
      description:
        "A complete basement-to-fifth-floor residential build of approximately 10,000 sq.ft. in Okhla, South Delhi — structure and interior included, executed under daily site supervision.",
      images: [CONSTRUCTION[1], CONSTRUCTION[0], CONSTRUCTION[3]],
      featured: true,
    },
    {
      title: "Compact Floor Build — Jasola Vihar",
      category: "Residential",
      status: "completed" as const,
      location: "Jasola Vihar, New Delhi",
      sizeSqft: 1000,
      lat: 28.5388, lng: 77.2891,
      summary: "Fifth-floor residential project with premium finishing.",
      description: "A focused fifth-floor project of approximately 1,000 sq.ft. in Jasola Vihar, New Delhi.",
      images: [CONSTRUCTION[6], INTERIOR[0]],
    },
    {
      title: "Full Building + Interior — Jaitpur",
      category: "Commercial",
      status: "completed" as const,
      location: "Jaitpur, Badarpur, New Delhi",
      sizeSqft: 8000,
      lat: 28.5035, lng: 77.312,
      summary: "Ground to fifth floor full building construction with interiors.",
      description:
        "Ground-to-fifth-floor full building construction of approximately 8,000 sq.ft. in Jaitpur, Badarpur — structure and interior included.",
      images: [CONSTRUCTION[2], CONSTRUCTION[4], INTERIOR[2]],
      featured: true,
    },
    {
      title: "Structure & Finishing — Jaitpur II",
      category: "Residential",
      status: "ongoing" as const,
      location: "Jaitpur, Badarpur, New Delhi",
      sizeSqft: 8000,
      lat: 28.5045, lng: 77.3135,
      summary: "Ground to fifth floor build, structure and interior in progress.",
      description: "Ongoing ground-to-fifth-floor build of approximately 8,000 sq.ft. in Jaitpur, Badarpur.",
      images: [CONSTRUCTION[0], CONSTRUCTION[5]],
    },
    {
      title: "Premium Floor Project — Okhla",
      category: "Interior",
      status: "completed" as const,
      location: "Okhla, South Delhi",
      sizeSqft: 2200,
      lat: 28.5362, lng: 77.2925,
      summary: "Fifth-floor project with full interior decoration.",
      description: "A fifth-floor project of approximately 2,200 sq.ft. in Okhla, South Delhi, with complete interior work.",
      images: [INTERIOR[1], INTERIOR[3], CONSTRUCTION[7]],
      featured: true,
    },
    {
      title: "High-Rise Build — Kanchan Kunj",
      category: "Commercial",
      status: "ongoing" as const,
      location: "Kanchan Kunj, Khadar, New Delhi",
      sizeSqft: 15000,
      lat: 28.543, lng: 77.311,
      summary: "Basement to sixth floor — our largest ongoing project.",
      description: "Basement-to-sixth-floor project of approximately 15,000 sq.ft. in Kanchan Kunj, Khadar, New Delhi.",
      images: [CONSTRUCTION[3], CONSTRUCTION[1], CONSTRUCTION[4]],
      featured: true,
    },
    {
      title: "Six-Floor Structure — Thokar No. 8",
      category: "Residential",
      status: "ongoing" as const,
      location: "Thokar No. 8, Okhla, New Delhi",
      sizeSqft: 8000,
      lat: 28.55, lng: 77.28,
      summary: "Ground to sixth floor project under active construction.",
      description: "Ground-to-sixth-floor project of approximately 8,000 sq.ft. at Thokar No. 8, Okhla, New Delhi.",
      images: [CONSTRUCTION[5], CONSTRUCTION[2]],
    },
    {
      title: "Six-Floor Build — Jasola Vihar",
      category: "Commercial",
      status: "ongoing" as const,
      location: "Jasola Vihar, Okhla, New Delhi",
      sizeSqft: 7000,
      lat: 28.5395, lng: 77.2905,
      summary: "Ground to sixth floor project in progress.",
      description: "Ground-to-sixth-floor project of approximately 7,000 sq.ft. in Jasola Vihar, Okhla, New Delhi.",
      images: [CONSTRUCTION[6], CONSTRUCTION[0]],
    },
  ];
  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];
    await prisma.project.create({
      data: {
        slug: p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        title: p.title,
        category: p.category,
        status: p.status,
        location: p.location,
        sizeSqft: p.sizeSqft,
        lat: p.lat,
        lng: p.lng,
        summary: p.summary,
        description: p.description,
        coverImage: p.images[0],
        gallery: p.images,
        featured: p.featured || false,
        sortOrder: i,
      },
    });
  }
  console.log(`   ✓ ${projects.length} projects`);

  // ---- Testimonials ----
  await prisma.testimonial.deleteMany();
  const testimonials = [
    {
      name: "Rajeev Malhotra",
      role: "Homeowner · Okhla, New Delhi",
      quote:
        "Alzario handled our entire building from basement to finishing. Daily updates, clean site, and the quality of work is unmatched. We always felt in control.",
      rating: 5,
    },
    {
      name: "Sana Qureshi",
      role: "Restaurant Owner · Jasola",
      quote:
        "Their turnkey interior team transformed our space beautifully and delivered on time. Attention to the little details is exactly as promised.",
      rating: 5,
    },
    {
      name: "Vikram Sethi",
      role: "Developer · Badarpur",
      quote:
        "Professional engineers, transparent pricing and superior workmanship. We have collaborated on multiple floors and the results speak for themselves.",
      rating: 5,
    },
    {
      name: "Anita Deshmukh",
      role: "Client · Kanchan Kunj",
      quote:
        "From design to execution, the communication was excellent. Alzario truly treats the client as the core of their work.",
      rating: 5,
    },
  ];
  for (let i = 0; i < testimonials.length; i++) {
    await prisma.testimonial.create({ data: { ...testimonials[i], sortOrder: i } });
  }
  console.log(`   ✓ ${testimonials.length} testimonials`);

  // ---- Team ----
  await prisma.teamMember.deleteMany();
  const team = [
    { name: "Principal Engineer", role: "Founder & Lead Engineer", bio: "Direct supervision on every project, every day." },
    { name: "Project Manager", role: "Construction & QC", bio: "Field inspections and quality control program." },
    { name: "Lead Interior Designer", role: "Turnkey Interiors", bio: "Concept to execution with the finest materials." },
  ];
  for (let i = 0; i < team.length; i++) {
    await prisma.teamMember.create({ data: { ...team[i], sortOrder: i } });
  }
  console.log(`   ✓ ${team.length} team members`);

  console.log("✅ Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import { Router } from "express";
import multer from "multer";
import { prisma } from "../lib/prisma";
import { requireAuth, requireRole } from "../middleware/auth";
import { supabase, STORAGE_BUCKET, isStorageConfigured } from "../lib/supabase";
import { DEFAULT_SETTINGS } from "../lib/defaults";

const router = Router();

// All admin routes require an authenticated admin.
router.use(requireAuth, requireRole("admin"));

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

async function uniqueSlug(
  model: "project" | "service",
  base: string,
  ignoreId?: string
): Promise<string> {
  let slug = slugify(base) || "item";
  let n = 1;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const existing =
      model === "project"
        ? await prisma.project.findUnique({ where: { slug } })
        : await prisma.service.findUnique({ where: { slug } });
    if (!existing || existing.id === ignoreId) return slug;
    slug = `${slugify(base)}-${++n}`;
  }
}

// =================== DASHBOARD OVERVIEW ===================
router.get("/overview", async (_req, res) => {
  const [newLeads, totalLeads, totalProjects, ongoing, completed, testimonials] =
    await Promise.all([
      prisma.lead.count({ where: { status: "new" } }),
      prisma.lead.count(),
      prisma.project.count(),
      prisma.project.count({ where: { status: "ongoing" } }),
      prisma.project.count({ where: { status: "completed" } }),
      prisma.testimonial.count(),
    ]);
  const recentLeads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });
  res.json({
    stats: { newLeads, totalLeads, totalProjects, ongoing, completed, testimonials },
    recentLeads,
  });
});

// =================== PROJECTS ===================
router.get("/projects", async (_req, res) => {
  const projects = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  res.json(projects);
});

router.get("/projects/:id", async (req, res) => {
  const project = await prisma.project.findUnique({ where: { id: req.params.id } });
  if (!project) return res.status(404).json({ error: "Not found" });
  res.json(project);
});

router.post("/projects", async (req, res) => {
  const b = req.body;
  if (!b.title) return res.status(400).json({ error: "Title is required" });
  const slug = await uniqueSlug("project", b.slug || b.title);
  const project = await prisma.project.create({
    data: {
      slug,
      title: b.title,
      category: b.category || "Residential",
      status: b.status === "completed" ? "completed" : "ongoing",
      location: b.location || null,
      sizeSqft: b.sizeSqft ? Number(b.sizeSqft) : null,
      lat: b.lat ? Number(b.lat) : null,
      lng: b.lng ? Number(b.lng) : null,
      summary: b.summary || null,
      description: b.description || null,
      coverImage: b.coverImage || null,
      gallery: Array.isArray(b.gallery) ? b.gallery : [],
      featured: !!b.featured,
      sortOrder: b.sortOrder ? Number(b.sortOrder) : 0,
    },
  });
  res.status(201).json(project);
});

router.put("/projects/:id", async (req, res) => {
  const b = req.body;
  const existing = await prisma.project.findUnique({ where: { id: req.params.id } });
  if (!existing) return res.status(404).json({ error: "Not found" });
  const slug =
    b.slug && b.slug !== existing.slug
      ? await uniqueSlug("project", b.slug, existing.id)
      : existing.slug;
  const project = await prisma.project.update({
    where: { id: req.params.id },
    data: {
      slug,
      title: b.title ?? existing.title,
      category: b.category ?? existing.category,
      status: b.status === "completed" ? "completed" : b.status === "ongoing" ? "ongoing" : existing.status,
      location: b.location ?? existing.location,
      sizeSqft: b.sizeSqft !== undefined ? (b.sizeSqft ? Number(b.sizeSqft) : null) : existing.sizeSqft,
      lat: b.lat !== undefined ? (b.lat ? Number(b.lat) : null) : existing.lat,
      lng: b.lng !== undefined ? (b.lng ? Number(b.lng) : null) : existing.lng,
      summary: b.summary ?? existing.summary,
      description: b.description ?? existing.description,
      coverImage: b.coverImage ?? existing.coverImage,
      gallery: Array.isArray(b.gallery) ? b.gallery : existing.gallery,
      featured: b.featured !== undefined ? !!b.featured : existing.featured,
      sortOrder: b.sortOrder !== undefined ? Number(b.sortOrder) : existing.sortOrder,
    },
  });
  res.json(project);
});

router.delete("/projects/:id", async (req, res) => {
  await prisma.project.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

// =================== SERVICES ===================
router.get("/services", async (_req, res) => {
  const services = await prisma.service.findMany({ orderBy: { sortOrder: "asc" } });
  res.json(services);
});

router.post("/services", async (req, res) => {
  const b = req.body;
  if (!b.title) return res.status(400).json({ error: "Title is required" });
  const slug = await uniqueSlug("service", b.slug || b.title);
  const service = await prisma.service.create({
    data: {
      slug,
      title: b.title,
      group: b.group || "Construction",
      summary: b.summary || null,
      description: b.description || null,
      image: b.image || null,
      icon: b.icon || null,
      bullets: Array.isArray(b.bullets) ? b.bullets : [],
      featured: !!b.featured,
      sortOrder: b.sortOrder ? Number(b.sortOrder) : 0,
    },
  });
  res.status(201).json(service);
});

router.put("/services/:id", async (req, res) => {
  const b = req.body;
  const existing = await prisma.service.findUnique({ where: { id: req.params.id } });
  if (!existing) return res.status(404).json({ error: "Not found" });
  const slug =
    b.slug && b.slug !== existing.slug
      ? await uniqueSlug("service", b.slug, existing.id)
      : existing.slug;
  const service = await prisma.service.update({
    where: { id: req.params.id },
    data: {
      slug,
      title: b.title ?? existing.title,
      group: b.group ?? existing.group,
      summary: b.summary ?? existing.summary,
      description: b.description ?? existing.description,
      image: b.image ?? existing.image,
      icon: b.icon ?? existing.icon,
      bullets: Array.isArray(b.bullets) ? b.bullets : existing.bullets,
      featured: b.featured !== undefined ? !!b.featured : existing.featured,
      sortOrder: b.sortOrder !== undefined ? Number(b.sortOrder) : existing.sortOrder,
    },
  });
  res.json(service);
});

router.delete("/services/:id", async (req, res) => {
  await prisma.service.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

// =================== TESTIMONIALS ===================
router.get("/testimonials", async (_req, res) => {
  const items = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  res.json(items);
});

router.post("/testimonials", async (req, res) => {
  const b = req.body;
  if (!b.name || !b.quote)
    return res.status(400).json({ error: "Name and quote are required" });
  const item = await prisma.testimonial.create({
    data: {
      name: b.name,
      role: b.role || null,
      quote: b.quote,
      rating: b.rating ? Number(b.rating) : 5,
      avatar: b.avatar || null,
      published: b.published !== undefined ? !!b.published : true,
      sortOrder: b.sortOrder ? Number(b.sortOrder) : 0,
    },
  });
  res.status(201).json(item);
});

router.put("/testimonials/:id", async (req, res) => {
  const b = req.body;
  const existing = await prisma.testimonial.findUnique({ where: { id: req.params.id } });
  if (!existing) return res.status(404).json({ error: "Not found" });
  const item = await prisma.testimonial.update({
    where: { id: req.params.id },
    data: {
      name: b.name ?? existing.name,
      role: b.role ?? existing.role,
      quote: b.quote ?? existing.quote,
      rating: b.rating !== undefined ? Number(b.rating) : existing.rating,
      avatar: b.avatar ?? existing.avatar,
      published: b.published !== undefined ? !!b.published : existing.published,
      sortOrder: b.sortOrder !== undefined ? Number(b.sortOrder) : existing.sortOrder,
    },
  });
  res.json(item);
});

router.delete("/testimonials/:id", async (req, res) => {
  await prisma.testimonial.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

// =================== TEAM ===================
router.get("/team", async (_req, res) => {
  const team = await prisma.teamMember.findMany({ orderBy: { sortOrder: "asc" } });
  res.json(team);
});

router.post("/team", async (req, res) => {
  const b = req.body;
  if (!b.name) return res.status(400).json({ error: "Name is required" });
  const member = await prisma.teamMember.create({
    data: {
      name: b.name,
      role: b.role || null,
      photo: b.photo || null,
      bio: b.bio || null,
      sortOrder: b.sortOrder ? Number(b.sortOrder) : 0,
    },
  });
  res.status(201).json(member);
});

router.put("/team/:id", async (req, res) => {
  const b = req.body;
  const existing = await prisma.teamMember.findUnique({ where: { id: req.params.id } });
  if (!existing) return res.status(404).json({ error: "Not found" });
  const member = await prisma.teamMember.update({
    where: { id: req.params.id },
    data: {
      name: b.name ?? existing.name,
      role: b.role ?? existing.role,
      photo: b.photo ?? existing.photo,
      bio: b.bio ?? existing.bio,
      sortOrder: b.sortOrder !== undefined ? Number(b.sortOrder) : existing.sortOrder,
    },
  });
  res.json(member);
});

router.delete("/team/:id", async (req, res) => {
  await prisma.teamMember.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

// =================== LEADS (CRM) ===================
router.get("/leads", async (req, res) => {
  const { status } = req.query;
  const where: any = {};
  if (status) where.status = String(status);
  const leads = await prisma.lead.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
  res.json(leads);
});

router.put("/leads/:id", async (req, res) => {
  const b = req.body;
  const data: any = {};
  if (b.status) data.status = b.status;
  if (b.notes !== undefined) data.notes = b.notes;
  const lead = await prisma.lead.update({ where: { id: req.params.id }, data });
  res.json(lead);
});

router.delete("/leads/:id", async (req, res) => {
  await prisma.lead.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

// =================== SITE SETTINGS ===================
router.get("/settings", async (_req, res) => {
  const row = await prisma.siteSetting.findUnique({ where: { id: 1 } });
  res.json(row?.data ?? DEFAULT_SETTINGS);
});

router.put("/settings", async (req, res) => {
  const data = req.body && typeof req.body === "object" ? req.body : {};
  const row = await prisma.siteSetting.upsert({
    where: { id: 1 },
    create: { id: 1, data },
    update: { data },
  });
  res.json(row.data);
});

// =================== IMAGE UPLOAD (Supabase Storage) ===================
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 }, // 8 MB
});

router.post("/upload", upload.array("files", 10), async (req, res) => {
  if (!isStorageConfigured() || !supabase) {
    return res.status(503).json({
      error:
        "Image storage not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in api/.env.",
    });
  }
  const files = (req.files as Express.Multer.File[]) || [];
  if (files.length === 0) return res.status(400).json({ error: "No files uploaded" });

  const urls: string[] = [];
  for (const file of files) {
    const ext = file.originalname.split(".").pop() || "jpg";
    const key = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(key, file.buffer, { contentType: file.mimetype, upsert: false });
    if (error) return res.status(500).json({ error: error.message });
    const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(key);
    urls.push(data.publicUrl);
  }
  res.json({ urls });
});

export default router;

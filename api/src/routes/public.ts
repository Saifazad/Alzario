import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { DEFAULT_SETTINGS } from "../lib/defaults";

const router = Router();

// ---- Projects ----
router.get("/projects", async (req, res) => {
  const { category, status, featured } = req.query;
  const where: any = {};
  if (category && category !== "All") where.category = String(category);
  if (status) where.status = String(status);
  if (featured === "true") where.featured = true;

  const projects = await prisma.project.findMany({
    where,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  res.json(projects);
});

router.get("/projects/:slug", async (req, res) => {
  const project = await prisma.project.findUnique({
    where: { slug: req.params.slug },
  });
  if (!project) return res.status(404).json({ error: "Project not found" });
  res.json(project);
});

// ---- Services ----
router.get("/services", async (_req, res) => {
  const services = await prisma.service.findMany({
    orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
  });
  res.json(services);
});

router.get("/services/:slug", async (req, res) => {
  const service = await prisma.service.findUnique({
    where: { slug: req.params.slug },
  });
  if (!service) return res.status(404).json({ error: "Service not found" });
  res.json(service);
});

// ---- Testimonials ----
router.get("/testimonials", async (_req, res) => {
  const testimonials = await prisma.testimonial.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });
  res.json(testimonials);
});

// ---- Team ----
router.get("/team", async (_req, res) => {
  const team = await prisma.teamMember.findMany({ orderBy: { sortOrder: "asc" } });
  res.json(team);
});

// ---- Site settings (merged with defaults so site never looks empty) ----
router.get("/settings", async (_req, res) => {
  const row = await prisma.siteSetting.findUnique({ where: { id: 1 } });
  const data = row?.data ? { ...DEFAULT_SETTINGS, ...(row.data as object) } : DEFAULT_SETTINGS;
  res.json(data);
});

// ---- Lead capture (contact form) ----
const leadSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(6, "Valid phone is required"),
  email: z.string().email().optional().or(z.literal("")),
  serviceInterest: z.string().optional(),
  message: z.string().optional(),
});

router.post("/leads", async (req, res) => {
  const parsed = leadSchema.safeParse(req.body);
  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: parsed.error.issues[0]?.message || "Invalid form data" });
  }
  const lead = await prisma.lead.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      serviceInterest: parsed.data.serviceInterest || null,
      message: parsed.data.message || null,
    },
  });
  res.status(201).json({ ok: true, id: lead.id });
});

export default router;

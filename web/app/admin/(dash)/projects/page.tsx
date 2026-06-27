"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Star, Save } from "lucide-react";
import { adminApi } from "@/lib/adminApi";
import {
  Btn,
  Field,
  Input,
  Textarea,
  Select,
  Toggle,
  Modal,
  Badge,
  ImageUploader,
} from "@/components/admin/ui";
import type { Project } from "@/lib/types";

const CATEGORIES = [
  "Residential",
  "Commercial",
  "Interior",
  "Retail Outlet",
  "Institution",
  "Hospital",
  "Resort",
  "Restaurant",
  "Shopping Mall",
];

type Form = Partial<Project>;
const empty: Form = {
  title: "",
  category: "Residential",
  status: "ongoing",
  location: "",
  sizeSqft: undefined,
  lat: undefined,
  lng: undefined,
  summary: "",
  description: "",
  coverImage: "",
  gallery: [],
  featured: false,
  sortOrder: 0,
};

export default function AdminProjects() {
  const [items, setItems] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Form>(empty);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function load() {
    setLoading(true);
    setItems(await adminApi.get<Project[]>("/projects"));
    setLoading(false);
  }
  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setForm(empty);
    setErr("");
    setOpen(true);
  }
  function openEdit(p: Project) {
    setForm({ ...p });
    setErr("");
    setOpen(true);
  }

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function save() {
    if (!form.title) {
      setErr("Title is required");
      return;
    }
    setSaving(true);
    setErr("");
    try {
      const payload = {
        ...form,
        coverImage: form.coverImage || form.gallery?.[0] || "",
      };
      if (form.id) await adminApi.put(`/projects/${form.id}`, payload);
      else await adminApi.post("/projects", payload);
      setOpen(false);
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function remove(p: Project) {
    if (!confirm(`Delete project "${p.title}"?`)) return;
    await adminApi.del(`/projects/${p.id}`);
    setItems((x) => x.filter((i) => i.id !== p.id));
  }

  const cover = form.coverImage ? [form.coverImage] : [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl text-ink mb-1">Projects</h1>
          <p className="text-ink-muted">Manage your portfolio — shown on the website instantly.</p>
        </div>
        <Btn onClick={openNew}>
          <Plus size={16} /> Add Project
        </Btn>
      </div>

      {loading ? (
        <p className="text-ink-muted py-10">Loading…</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((p) => (
            <div key={p.id} className="rounded-xl2 bg-white border border-line overflow-hidden">
              <div className="relative aspect-[16/10] bg-paper-3">
                {p.coverImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover" />
                )}
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge tone={p.status === "completed" ? "green" : "gold"}>{p.status}</Badge>
                  {p.featured && <Badge tone="gold">★ Featured</Badge>}
                </div>
              </div>
              <div className="p-4">
                <div className="text-xs text-gold-deep font-semibold uppercase">{p.category}</div>
                <h3 className="font-display text-lg text-ink mt-1 line-clamp-1">{p.title}</h3>
                <p className="text-sm text-ink-muted mt-0.5">
                  {p.location} {p.sizeSqft ? `· ${p.sizeSqft.toLocaleString()} sq.ft.` : ""}
                </p>
                <div className="flex gap-2 mt-4">
                  <Btn variant="outline" className="flex-1 !py-2" onClick={() => openEdit(p)}>
                    <Pencil size={14} /> Edit
                  </Btn>
                  <Btn variant="ghost" className="!px-2" onClick={() => remove(p)}>
                    <Trash2 size={16} className="text-red-500" />
                  </Btn>
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <p className="col-span-full text-center text-ink-muted py-12">
              No projects yet. Click “Add Project”.
            </p>
          )}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={form.id ? "Edit Project" : "Add Project"} wide>
        <div className="space-y-4">
          <Field label="Title *">
            <Input value={form.title || ""} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Multi-Storey Residential — Okhla" />
          </Field>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Category">
              <Select value={form.category} onChange={(e) => set("category", e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </Select>
            </Field>
            <Field label="Status">
              <Select value={form.status} onChange={(e) => set("status", e.target.value as Project["status"])}>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </Select>
            </Field>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Location">
              <Input value={form.location || ""} onChange={(e) => set("location", e.target.value)} placeholder="Okhla, New Delhi" />
            </Field>
            <Field label="Size (sq.ft.)">
              <Input type="number" value={form.sizeSqft ?? ""} onChange={(e) => set("sizeSqft", e.target.value ? Number(e.target.value) : undefined)} />
            </Field>
            <Field label="Sort order">
              <Input type="number" value={form.sortOrder ?? 0} onChange={(e) => set("sortOrder", Number(e.target.value))} />
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Latitude (live map)" hint="Optional — for the active sites map">
              <Input type="number" step="any" value={form.lat ?? ""} onChange={(e) => set("lat", e.target.value ? Number(e.target.value) : undefined)} />
            </Field>
            <Field label="Longitude (live map)">
              <Input type="number" step="any" value={form.lng ?? ""} onChange={(e) => set("lng", e.target.value ? Number(e.target.value) : undefined)} />
            </Field>
          </div>

          <Field label="Short summary">
            <Input value={form.summary || ""} onChange={(e) => set("summary", e.target.value)} placeholder="One-line description" />
          </Field>
          <Field label="Full description">
            <Textarea rows={4} value={form.description || ""} onChange={(e) => set("description", e.target.value)} />
          </Field>

          <Field label="Cover image">
            <ImageUploader value={cover} onChange={(urls) => set("coverImage", urls[0] || "")} />
          </Field>
          <Field label="Gallery images">
            <ImageUploader value={form.gallery || []} onChange={(urls) => set("gallery", urls)} multiple />
          </Field>

          <Toggle checked={!!form.featured} onChange={(v) => set("featured", v)} label="Feature on homepage" />

          {err && <p className="text-sm text-red-600">{err}</p>}
          <div className="flex justify-end gap-2 pt-2">
            <Btn variant="outline" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn onClick={save} loading={saving}>
              <Save size={15} /> Save Project
            </Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
}

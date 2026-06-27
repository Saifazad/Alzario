"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Save, Star } from "lucide-react";
import { adminApi } from "@/lib/adminApi";
import { Btn, Field, Input, Textarea, Select, Toggle, Modal, Badge } from "@/components/admin/ui";
import type { Testimonial } from "@/lib/types";

type Form = Partial<Testimonial>;
const empty: Form = { name: "", role: "", quote: "", rating: 5, published: true, sortOrder: 0 };

export default function AdminTestimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Form>(empty);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function load() {
    setLoading(true);
    setItems(await adminApi.get<Testimonial[]>("/testimonials"));
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  function set<K extends keyof Form>(k: K, v: Form[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function save() {
    if (!form.name || !form.quote) { setErr("Name and quote are required"); return; }
    setSaving(true); setErr("");
    try {
      if (form.id) await adminApi.put(`/testimonials/${form.id}`, form);
      else await adminApi.post("/testimonials", form);
      setOpen(false); await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Save failed");
    } finally { setSaving(false); }
  }

  async function remove(t: Testimonial) {
    if (!confirm(`Delete testimonial from ${t.name}?`)) return;
    await adminApi.del(`/testimonials/${t.id}`);
    setItems((x) => x.filter((i) => i.id !== t.id));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl text-ink mb-1">Testimonials</h1>
          <p className="text-ink-muted">Client reviews shown on the homepage.</p>
        </div>
        <Btn onClick={() => { setForm(empty); setErr(""); setOpen(true); }}>
          <Plus size={16} /> Add Testimonial
        </Btn>
      </div>

      {loading ? (
        <p className="text-ink-muted py-10">Loading…</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((t) => (
            <div key={t.id} className="rounded-xl2 bg-white border border-line p-5">
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-gold text-gold" />
                  ))}
                </div>
                {!t.published && <Badge tone="red">Hidden</Badge>}
              </div>
              <p className="text-ink-soft mt-3 line-clamp-3">“{t.quote}”</p>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-ink">{t.name}</div>
                  <div className="text-sm text-ink-muted">{t.role}</div>
                </div>
                <div className="flex gap-1">
                  <Btn variant="outline" className="!py-1.5 !px-2.5" onClick={() => { setForm({ ...t }); setErr(""); setOpen(true); }}>
                    <Pencil size={14} />
                  </Btn>
                  <Btn variant="ghost" className="!px-2" onClick={() => remove(t)}>
                    <Trash2 size={16} className="text-red-500" />
                  </Btn>
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <p className="col-span-full text-center text-ink-muted py-12">No testimonials yet.</p>
          )}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={form.id ? "Edit Testimonial" : "Add Testimonial"}>
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Client name *">
              <Input value={form.name || ""} onChange={(e) => set("name", e.target.value)} />
            </Field>
            <Field label="Role / location">
              <Input value={form.role || ""} onChange={(e) => set("role", e.target.value)} placeholder="Homeowner · Okhla" />
            </Field>
          </div>
          <Field label="Quote *">
            <Textarea rows={4} value={form.quote || ""} onChange={(e) => set("quote", e.target.value)} />
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Rating">
              <Select value={form.rating} onChange={(e) => set("rating", Number(e.target.value))}>
                {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} stars</option>)}
              </Select>
            </Field>
            <Field label="Sort order">
              <Input type="number" value={form.sortOrder ?? 0} onChange={(e) => set("sortOrder", Number(e.target.value))} />
            </Field>
          </div>
          <Toggle checked={!!form.published} onChange={(v) => set("published", v)} label="Published (visible on site)" />

          {err && <p className="text-sm text-red-600">{err}</p>}
          <div className="flex justify-end gap-2 pt-2">
            <Btn variant="outline" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn onClick={save} loading={saving}><Save size={15} /> Save</Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
}

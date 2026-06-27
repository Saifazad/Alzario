"use client";

import { useEffect, useState } from "react";
import { Save, Plus, Trash2, Check } from "lucide-react";
import { adminApi } from "@/lib/adminApi";
import { Btn, Field, Input, Textarea, ImageUploader } from "@/components/admin/ui";
import type { SiteSettings } from "@/lib/types";

const TABS = ["Hero", "About", "Stats", "Why Us", "Process", "Contact", "Socials"] as const;
type Tab = (typeof TABS)[number];

export default function AdminSettings() {
  const [data, setData] = useState<SiteSettings | null>(null);
  const [tab, setTab] = useState<Tab>("Hero");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    adminApi.get<SiteSettings>("/settings").then(setData).catch((e) => setErr(e.message));
  }, []);

  function patch(updater: (d: SiteSettings) => void) {
    setData((d) => {
      if (!d) return d;
      const copy = structuredClone(d);
      updater(copy);
      return copy;
    });
    setSaved(false);
  }

  async function save() {
    if (!data) return;
    setSaving(true);
    setErr("");
    try {
      await adminApi.put("/settings", data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  if (!data) return <p className="text-ink-muted py-10">{err || "Loading…"}</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl text-ink mb-1">Site Settings</h1>
          <p className="text-ink-muted">Edit your homepage content, contact info and more.</p>
        </div>
        <Btn onClick={save} loading={saving}>
          {saved ? <><Check size={16} /> Saved</> : <><Save size={15} /> Save Changes</>}
        </Btn>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 mb-6 border-b border-line">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab === t ? "border-gold text-ink" : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="rounded-xl2 bg-white border border-line p-6 max-w-3xl space-y-4">
        {tab === "Hero" && (
          <>
            <Field label="Eyebrow text">
              <Input value={data.hero.eyebrow} onChange={(e) => patch((d) => { d.hero.eyebrow = e.target.value; })} />
            </Field>
            <Field label="Headline">
              <Textarea rows={2} value={data.hero.headline} onChange={(e) => patch((d) => { d.hero.headline = e.target.value; })} />
            </Field>
            <Field label="Subtext">
              <Textarea rows={3} value={data.hero.subtext} onChange={(e) => patch((d) => { d.hero.subtext = e.target.value; })} />
            </Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Primary button text">
                <Input value={data.hero.ctaText} onChange={(e) => patch((d) => { d.hero.ctaText = e.target.value; })} />
              </Field>
              <Field label="Secondary button text">
                <Input value={data.hero.secondaryCtaText} onChange={(e) => patch((d) => { d.hero.secondaryCtaText = e.target.value; })} />
              </Field>
            </div>
            <Field label="Hero background image">
              <ImageUploader value={data.hero.image ? [data.hero.image] : []} onChange={(u) => patch((d) => { d.hero.image = u[0] || ""; })} />
            </Field>
          </>
        )}

        {tab === "About" && (
          <>
            <Field label="Heading">
              <Input value={data.about.heading} onChange={(e) => patch((d) => { d.about.heading = e.target.value; })} />
            </Field>
            <Field label="Story">
              <Textarea rows={5} value={data.about.story} onChange={(e) => patch((d) => { d.about.story = e.target.value; })} />
            </Field>
            <Field label="Mission">
              <Textarea rows={3} value={data.about.mission} onChange={(e) => patch((d) => { d.about.mission = e.target.value; })} />
            </Field>
            <Field label="Vision">
              <Textarea rows={3} value={data.about.vision} onChange={(e) => patch((d) => { d.about.vision = e.target.value; })} />
            </Field>
            <Field label="About image">
              <ImageUploader value={data.about.image ? [data.about.image] : []} onChange={(u) => patch((d) => { d.about.image = u[0] || ""; })} />
            </Field>
          </>
        )}

        {tab === "Stats" && (
          <ArrayEditor
            items={data.stats}
            onAdd={() => patch((d) => { d.stats.push({ label: "New stat", value: 0, suffix: "+" }); })}
            onRemove={(i) => patch((d) => { d.stats.splice(i, 1); })}
            render={(s, i) => (
              <div className="grid grid-cols-3 gap-3">
                <Input placeholder="Label" value={s.label} onChange={(e) => patch((d) => { d.stats[i].label = e.target.value; })} />
                <Input type="number" placeholder="Value" value={s.value} onChange={(e) => patch((d) => { d.stats[i].value = Number(e.target.value); })} />
                <Input placeholder="Suffix (+, K+)" value={s.suffix} onChange={(e) => patch((d) => { d.stats[i].suffix = e.target.value; })} />
              </div>
            )}
          />
        )}

        {tab === "Why Us" && (
          <ArrayEditor
            items={data.whyChooseUs}
            onAdd={() => patch((d) => { d.whyChooseUs.push({ title: "New reason", text: "" }); })}
            onRemove={(i) => patch((d) => { d.whyChooseUs.splice(i, 1); })}
            render={(w, i) => (
              <div className="space-y-2">
                <Input placeholder="Title" value={w.title} onChange={(e) => patch((d) => { d.whyChooseUs[i].title = e.target.value; })} />
                <Textarea rows={2} placeholder="Text" value={w.text} onChange={(e) => patch((d) => { d.whyChooseUs[i].text = e.target.value; })} />
              </div>
            )}
          />
        )}

        {tab === "Process" && (
          <ArrayEditor
            items={data.process}
            onAdd={() => patch((d) => { d.process.push({ step: String(d.process.length + 1).padStart(2, "0"), title: "", text: "" }); })}
            onRemove={(i) => patch((d) => { d.process.splice(i, 1); })}
            render={(p, i) => (
              <div className="space-y-2">
                <div className="grid grid-cols-4 gap-3">
                  <Input placeholder="Step" value={p.step} onChange={(e) => patch((d) => { d.process[i].step = e.target.value; })} />
                  <Input className="col-span-3" placeholder="Title" value={p.title} onChange={(e) => patch((d) => { d.process[i].title = e.target.value; })} />
                </div>
                <Textarea rows={2} placeholder="Text" value={p.text} onChange={(e) => patch((d) => { d.process[i].text = e.target.value; })} />
              </div>
            )}
          />
        )}

        {tab === "Contact" && (
          <>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Phone">
                <Input value={data.contact.phone} onChange={(e) => patch((d) => { d.contact.phone = e.target.value; })} />
              </Field>
              <Field label="Email">
                <Input value={data.contact.email} onChange={(e) => patch((d) => { d.contact.email = e.target.value; })} />
              </Field>
            </div>
            <Field label="Address">
              <Textarea rows={2} value={data.contact.address} onChange={(e) => patch((d) => { d.contact.address = e.target.value; })} />
            </Field>
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="Map latitude">
                <Input type="number" step="any" value={data.contact.mapLat} onChange={(e) => patch((d) => { d.contact.mapLat = Number(e.target.value); })} />
              </Field>
              <Field label="Map longitude">
                <Input type="number" step="any" value={data.contact.mapLng} onChange={(e) => patch((d) => { d.contact.mapLng = Number(e.target.value); })} />
              </Field>
              <Field label="Working hours">
                <Input value={data.contact.hours} onChange={(e) => patch((d) => { d.contact.hours = e.target.value; })} />
              </Field>
            </div>
          </>
        )}

        {tab === "Socials" && (
          <div className="grid sm:grid-cols-2 gap-4">
            {(["facebook", "instagram", "linkedin", "youtube", "whatsapp"] as const).map((key) => (
              <Field key={key} label={key[0].toUpperCase() + key.slice(1)} hint={key === "whatsapp" ? "Number only, e.g. 919555965987" : "Full URL"}>
                <Input value={data.socials[key]} onChange={(e) => patch((d) => { d.socials[key] = e.target.value; })} />
              </Field>
            ))}
          </div>
        )}
      </div>

      {err && <p className="text-sm text-red-600 mt-4">{err}</p>}
    </div>
  );
}

function ArrayEditor<T>({
  items,
  onAdd,
  onRemove,
  render,
}: {
  items: T[];
  onAdd: () => void;
  onRemove: (i: number) => void;
  render: (item: T, i: number) => React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="flex gap-3 items-start p-3 rounded-lg bg-paper-2 border border-line">
          <div className="flex-1">{render(item, i)}</div>
          <button onClick={() => onRemove(i)} className="text-ink-muted hover:text-red-600 pt-1">
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <Btn variant="outline" onClick={onAdd}>
        <Plus size={15} /> Add item
      </Btn>
    </div>
  );
}

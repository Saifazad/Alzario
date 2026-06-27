"use client";

import { useEffect, useState } from "react";
import { Phone, Mail, Trash2, Save } from "lucide-react";
import { adminApi } from "@/lib/adminApi";
import { Badge, Btn, Select, Modal, Textarea } from "@/components/admin/ui";
import type { Lead, LeadStatus } from "@/lib/types";

const STATUSES: LeadStatus[] = ["new", "contacted", "won", "lost"];
const tone: Record<LeadStatus, string> = {
  new: "gold",
  contacted: "blue",
  won: "green",
  lost: "red",
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | LeadStatus>("all");
  const [active, setActive] = useState<Lead | null>(null);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const data = await adminApi.get<Lead[]>("/leads");
    setLeads(data);
    setLoading(false);
  }
  useEffect(() => {
    load();
  }, []);

  async function updateStatus(lead: Lead, status: LeadStatus) {
    setLeads((ls) => ls.map((l) => (l.id === lead.id ? { ...l, status } : l)));
    await adminApi.put(`/leads/${lead.id}`, { status });
  }

  async function saveNotes() {
    if (!active) return;
    setSaving(true);
    await adminApi.put(`/leads/${active.id}`, { notes });
    setLeads((ls) => ls.map((l) => (l.id === active.id ? { ...l, notes } : l)));
    setSaving(false);
    setActive(null);
  }

  async function remove(lead: Lead) {
    if (!confirm(`Delete lead from ${lead.name}?`)) return;
    await adminApi.del(`/leads/${lead.id}`);
    setLeads((ls) => ls.filter((l) => l.id !== lead.id));
  }

  const filtered = filter === "all" ? leads : leads.filter((l) => l.status === filter);

  return (
    <div>
      <h1 className="font-display text-3xl text-ink mb-1">Leads / CRM</h1>
      <p className="text-ink-muted mb-6">Enquiries from the website contact form.</p>

      <div className="flex flex-wrap gap-2 mb-5">
        {(["all", ...STATUSES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
              filter === s ? "bg-ink text-white" : "bg-white border border-line text-ink-soft"
            }`}
          >
            {s} {s !== "all" && `(${leads.filter((l) => l.status === s).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-ink-muted py-10">Loading…</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl2 bg-white border border-line p-12 text-center text-ink-muted">
          No leads here yet.
        </div>
      ) : (
        <div className="rounded-xl2 bg-white border border-line overflow-hidden">
          <div className="overflow-x-auto thin-scroll">
            <table className="w-full text-sm">
              <thead className="bg-paper-2 text-ink-muted text-left">
                <tr>
                  <th className="px-5 py-3 font-medium">Contact</th>
                  <th className="px-5 py-3 font-medium">Service</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((lead) => (
                  <tr key={lead.id} className="hover:bg-paper-2/50">
                    <td className="px-5 py-4">
                      <div className="font-medium text-ink">{lead.name}</div>
                      <div className="flex items-center gap-3 text-ink-muted mt-0.5">
                        <a href={`tel:${lead.phone}`} className="flex items-center gap-1 hover:text-gold-deep">
                          <Phone size={13} /> {lead.phone}
                        </a>
                        {lead.email && (
                          <a href={`mailto:${lead.email}`} className="flex items-center gap-1 hover:text-gold-deep">
                            <Mail size={13} /> {lead.email}
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-ink-soft">{lead.serviceInterest || "—"}</td>
                    <td className="px-5 py-4 text-ink-muted whitespace-nowrap">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4">
                      <Select
                        value={lead.status}
                        onChange={(e) => updateStatus(lead, e.target.value as LeadStatus)}
                        className="!py-1.5 !w-32"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </Select>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Badge tone={tone[lead.status]}>{lead.status}</Badge>
                        <button
                          onClick={() => { setActive(lead); setNotes(lead.notes || ""); }}
                          className="text-ink-muted hover:text-ink px-2"
                          title="View / notes"
                        >
                          View
                        </button>
                        <button
                          onClick={() => remove(lead)}
                          className="text-ink-muted hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail modal */}
      <Modal open={!!active} onClose={() => setActive(null)} title="Lead details">
        {active && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <Info label="Name" value={active.name} />
              <Info label="Phone" value={active.phone} />
              <Info label="Email" value={active.email || "—"} />
              <Info label="Service" value={active.serviceInterest || "—"} />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-ink-muted mb-1">Message</div>
              <p className="text-ink-soft bg-paper-2 rounded-lg p-3">
                {active.message || "No message."}
              </p>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-ink-muted mb-1">Internal notes</div>
              <Textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
            <div className="flex justify-end">
              <Btn onClick={saveNotes} loading={saving}>
                <Save size={15} /> Save notes
              </Btn>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-ink-muted">{label}</div>
      <div className="font-medium text-ink">{value}</div>
    </div>
  );
}

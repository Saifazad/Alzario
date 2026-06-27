"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { API_URL } from "@/lib/api";

export default function ContactForm({ services }: { services: string[] }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      serviceInterest: String(fd.get("serviceInterest") || ""),
      message: String(fd.get("message") || ""),
    };

    try {
      const res = await fetch(`${API_URL}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || "Something went wrong");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Failed to send. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl2 border border-line bg-paper-2 p-10 text-center">
        <span className="grid place-items-center w-16 h-16 rounded-full bg-gold/15 text-gold-deep mx-auto mb-5">
          <CheckCircle2 size={32} />
        </span>
        <h3 className="font-display text-2xl text-ink">Thank you!</h3>
        <p className="text-ink-muted mt-2 max-w-sm mx-auto">
          Your enquiry has been received. Our team will get back to you shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn btn-outline text-ink mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  const field =
    "w-full rounded-lg border border-line bg-paper px-4 py-3 text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-ink-soft mb-1.5">Full name *</label>
          <input name="name" required placeholder="Your name" className={field} />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink-soft mb-1.5">Phone *</label>
          <input name="phone" required placeholder="+91 ..." className={field} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-ink-soft mb-1.5">Email</label>
          <input name="email" type="email" placeholder="you@email.com" className={field} />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink-soft mb-1.5">Service interested in</label>
          <select name="serviceInterest" className={field} defaultValue="">
            <option value="" disabled>Select a service</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-ink-soft mb-1.5">Message</label>
        <textarea
          name="message"
          rows={5}
          placeholder="Tell us about your project, plot size, location and budget..."
          className={field}
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-primary w-full sm:w-auto px-8 disabled:opacity-60"
      >
        {status === "loading" ? (
          <><Loader2 size={18} className="animate-spin" /> Sending...</>
        ) : (
          <>Send Enquiry <Send size={16} /></>
        )}
      </button>
    </form>
  );
}

"use client";

import { useState, useRef, type ReactNode } from "react";
import { X, UploadCloud, Loader2, ImageIcon, Trash2 } from "lucide-react";
import { adminApi } from "@/lib/adminApi";

/* ---------------- Inputs ---------------- */
const base =
  "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-ink-soft mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-xs text-ink-muted mt-1">{hint}</span>}
    </label>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${base} ${props.className || ""}`} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${base} ${props.className || ""}`} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${base} ${props.className || ""}`} />;
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex items-center gap-3"
    >
      <span
        className={`relative w-11 h-6 rounded-full transition-colors ${
          checked ? "bg-gold" : "bg-line"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-5" : ""
          }`}
        />
      </span>
      <span className="text-sm text-ink-soft">{label}</span>
    </button>
  );
}

/* ---------------- Buttons ---------------- */
export function Btn({
  children,
  variant = "primary",
  loading,
  className,
  ...props
}: {
  children: ReactNode;
  variant?: "primary" | "outline" | "danger" | "ghost";
  loading?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const styles = {
    primary: "bg-ink text-white hover:bg-gold-deep",
    outline: "border border-line text-ink hover:border-ink",
    danger: "bg-red-600 text-white hover:bg-red-700",
    ghost: "text-ink-muted hover:text-ink",
  }[variant];
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors disabled:opacity-60 ${styles} ${className || ""}`}
    >
      {loading && <Loader2 size={15} className="animate-spin" />}
      {children}
    </button>
  );
}

/* ---------------- Modal ---------------- */
export function Modal({
  open,
  onClose,
  title,
  children,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] bg-ink/50 backdrop-blur-sm grid place-items-start sm:place-items-center p-4 overflow-y-auto">
      <div
        className={`bg-white rounded-xl2 w-full ${wide ? "max-w-3xl" : "max-w-xl"} my-8 shadow-2xl`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-line sticky top-0 bg-white rounded-t-xl2">
          <h3 className="font-display text-xl text-ink">{title}</h3>
          <button onClick={onClose} className="text-ink-muted hover:text-ink">
            <X size={22} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

/* ---------------- Status badge ---------------- */
export function Badge({ children, tone = "gray" }: { children: ReactNode; tone?: string }) {
  const tones: Record<string, string> = {
    gray: "bg-paper-3 text-ink-soft",
    gold: "bg-gold/15 text-gold-deep",
    green: "bg-green-100 text-green-700",
    blue: "bg-blue-100 text-blue-700",
    red: "bg-red-100 text-red-700",
  };
  return (
    <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${tones[tone]}`}>
      {children}
    </span>
  );
}

/* ---------------- Image uploader ---------------- */
export function ImageUploader({
  value,
  onChange,
  multiple,
}: {
  value: string[];
  onChange: (urls: string[]) => void;
  multiple?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [manual, setManual] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setBusy(true);
    setErr("");
    try {
      const urls = await adminApi.upload(Array.from(files));
      onChange(multiple ? [...value, ...urls] : [urls[0]]);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Upload failed. Add image URL manually below.");
    } finally {
      setBusy(false);
    }
  }

  function addManual() {
    if (!manual.trim()) return;
    onChange(multiple ? [...value, manual.trim()] : [manual.trim()]);
    setManual("");
  }

  function removeAt(i: number) {
    onChange(value.filter((_, idx) => idx !== i));
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-3">
        {value.map((url, i) => (
          <div key={i} className="relative w-24 h-24 rounded-lg overflow-hidden border border-line group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => removeAt(i)}
              className="absolute inset-0 bg-ink/60 text-white grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-24 h-24 rounded-lg border-2 border-dashed border-line grid place-items-center text-ink-muted hover:border-gold hover:text-gold-deep transition-colors"
        >
          {busy ? <Loader2 size={20} className="animate-spin" /> : <UploadCloud size={22} />}
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />
      <div className="flex gap-2">
        <input
          value={manual}
          onChange={(e) => setManual(e.target.value)}
          placeholder="…or paste an image URL"
          className={base}
        />
        <Btn type="button" variant="outline" onClick={addManual}>
          <ImageIcon size={15} /> Add
        </Btn>
      </div>
      {err && <p className="text-xs text-red-600 mt-2">{err}</p>}
    </div>
  );
}

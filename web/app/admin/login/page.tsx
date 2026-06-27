"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, Loader2, ArrowLeft } from "lucide-react";
import { adminApi, setToken, getToken } from "@/lib/adminApi";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@alzario.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (getToken()) router.replace("/admin");
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await adminApi.login(email, password);
      setToken(res.token);
      router.replace("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
      setLoading(false);
    }
  }

  const field =
    "w-full rounded-lg border border-line bg-white pl-11 pr-3.5 py-3 text-sm text-ink focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition";

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left visual */}
      <div className="relative hidden lg:block bg-ink">
        <div
          className="absolute inset-0 opacity-40 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        <div className="relative z-10 h-full flex flex-col justify-between p-12">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid place-items-center w-9 h-9 rounded-md bg-gold text-white font-display text-lg font-semibold">
              A
            </span>
            <span className="font-display text-xl text-white">Alzario Infrastructure</span>
          </Link>
          <div>
            <p className="eyebrow text-gold-soft mb-3">Admin Panel</p>
            <h1 className="font-display text-4xl text-white leading-tight max-w-sm">
              Manage every part of your website in one place.
            </h1>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center p-6 bg-paper-2">
        <div className="w-full max-w-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink mb-8"
          >
            <ArrowLeft size={16} /> Back to site
          </Link>
          <h2 className="font-display text-3xl text-ink">Welcome back</h2>
          <p className="text-ink-muted mt-1 mb-8">Sign in to your admin dashboard.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Mail size={18} className="absolute left-3.5 top-3.5 text-ink-muted" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className={field}
              />
            </div>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-3.5 text-ink-muted" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className={field}
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full disabled:opacity-60"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : "Sign In"}
            </button>
          </form>

          <p className="text-xs text-ink-muted mt-6 text-center">
            Default seed login: <strong>admin@alzario.com</strong> / <strong>Admin@12345</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

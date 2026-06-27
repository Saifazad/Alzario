"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Inbox,
  Building2,
  Wrench,
  Star,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { adminApi, getToken, clearToken } from "@/lib/adminApi";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/leads", label: "Leads / CRM", icon: Inbox },
  { href: "/admin/projects", label: "Projects", icon: Building2 },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/testimonials", label: "Testimonials", icon: Star },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<{ name?: string; email?: string } | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/admin/login");
      return;
    }
    adminApi
      .me()
      .then((res) => {
        setUser(res.user);
        setReady(true);
      })
      .catch(() => router.replace("/admin/login"));
  }, [router]);

  useEffect(() => setOpen(false), [pathname]);

  async function logout() {
    try {
      await adminApi.logout();
    } catch {}
    clearToken();
    router.replace("/admin/login");
  }

  if (!ready) {
    return (
      <div className="min-h-screen grid place-items-center text-ink-muted">
        Loading dashboard…
      </div>
    );
  }

  const SidebarInner = (
    <div className="flex flex-col h-full">
      <div className="px-6 py-5 border-b border-white/10">
        <Link href="/admin" className="flex items-center gap-2.5">
          <span className="grid place-items-center w-9 h-9 rounded-md bg-gold text-white font-display text-lg font-semibold">
            A
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg text-white">Alzario</span>
            <span className="block text-[10px] tracking-[0.2em] uppercase text-white/45">
              Admin Panel
            </span>
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 thin-scroll overflow-y-auto">
        {NAV.map((n) => {
          const active = n.exact ? pathname === n.href : pathname.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active ? "bg-gold text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <n.icon size={18} /> {n.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-white/10 space-y-1">
        <a
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
        >
          <ExternalLink size={18} /> View Site
        </a>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-paper-2 flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 bg-ink fixed inset-y-0 left-0">{SidebarInner}</aside>

      {/* Mobile sidebar */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-64 bg-ink">{SidebarInner}</div>
          <div className="flex-1 bg-ink/50" onClick={() => setOpen(false)} />
        </div>
      )}

      {/* Main */}
      <div className="flex-1 lg:ml-64 min-w-0">
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-line h-16 flex items-center justify-between px-4 lg:px-8">
          <button
            className="lg:hidden text-ink"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
          <div className="hidden lg:block text-sm text-ink-muted">
            Welcome back{user?.name ? `, ${user.name}` : ""}
          </div>
          <div className="flex items-center gap-3">
            <span className="grid place-items-center w-9 h-9 rounded-full bg-ink text-gold-soft text-sm font-semibold">
              {(user?.name || user?.email || "A").charAt(0).toUpperCase()}
            </span>
          </div>
        </header>

        <main className="p-4 lg:p-8 max-w-6xl">{children}</main>
      </div>
    </div>
  );
}

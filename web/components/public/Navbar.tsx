"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/cn";
import type { SiteSettings } from "@/lib/types";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // On non-home pages we always want a solid bar (no hero behind it).
  const isHome = pathname === "/";
  const solid = scrolled || !isHome || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        solid
          ? "bg-paper/90 backdrop-blur-md border-b border-line shadow-[0_2px_30px_-20px_rgba(0,0,0,0.35)]"
          : "bg-transparent"
      )}
    >
      <div className="container-x flex items-center justify-between h-18 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span
            className={cn(
              "grid place-items-center w-9 h-9 rounded-md font-display text-lg font-semibold transition-colors",
              solid ? "bg-ink text-white" : "bg-white/15 text-white backdrop-blur"
            )}
          >
            A
          </span>
          <span className="leading-tight">
            <span
              className={cn(
                "block font-display text-lg font-semibold tracking-tight transition-colors",
                solid ? "text-ink" : "text-white"
              )}
            >
              Alzario
            </span>
            <span
              className={cn(
                "block text-[10px] tracking-[0.25em] uppercase transition-colors",
                solid ? "text-ink-muted" : "text-white/70"
              )}
            >
              Infrastructure
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-9">
          {LINKS.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "relative text-sm font-medium transition-colors",
                  solid ? "text-ink-soft hover:text-gold-deep" : "text-white/85 hover:text-white",
                  active && "text-gold-deep"
                )}
              >
                {l.label}
                {active && (
                  <span className="absolute -bottom-1.5 left-0 w-full h-px bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${settings.contact.phone.replace(/\s/g, "")}`}
            className={cn(
              "flex items-center gap-2 text-sm font-medium transition-colors",
              solid ? "text-ink-soft hover:text-gold-deep" : "text-white"
            )}
          >
            <Phone size={16} className="text-gold" />
            {settings.contact.phone}
          </a>
          <Link href="/contact" className="btn btn-gold py-2.5 px-5 text-sm">
            Get a Quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "lg:hidden grid place-items-center w-10 h-10 rounded-md transition-colors",
            solid ? "text-ink" : "text-white"
          )}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-paper border-t border-line">
          <nav className="container-x py-4 flex flex-col">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="py-3 text-ink-soft font-medium border-b border-line/60 last:border-0"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/contact" className="btn btn-gold mt-4">
              Get a Quote
            </Link>
            <a
              href={`tel:${settings.contact.phone.replace(/\s/g, "")}`}
              className="mt-3 flex items-center justify-center gap-2 text-sm text-ink-muted"
            >
              <Phone size={15} className="text-gold" /> {settings.contact.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

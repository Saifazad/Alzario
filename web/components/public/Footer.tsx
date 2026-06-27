import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Facebook, Instagram, Linkedin, Youtube } from "./SocialIcons";
import type { SiteSettings, Service } from "@/lib/types";

export default function Footer({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: Service[];
}) {
  const year = new Date().getFullYear();
  const socials = [
    { href: settings.socials.facebook, icon: Facebook },
    { href: settings.socials.instagram, icon: Instagram },
    { href: settings.socials.linkedin, icon: Linkedin },
    { href: settings.socials.youtube, icon: Youtube },
  ].filter((s) => s.href);

  return (
    <footer className="bg-ink text-white/70">
      {/* CTA strip */}
      <div className="border-b border-white/10">
        <div className="container-x py-12 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="eyebrow text-gold-soft mb-3">Let&apos;s build together</p>
            <h2 className="font-display text-3xl md:text-4xl text-white max-w-xl leading-tight">
              Have a project in mind? Let&apos;s make it real.
            </h2>
          </div>
          <Link href="/contact" className="btn btn-gold text-base px-7 py-3.5">
            Start Your Project <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      {/* Main */}
      <div className="container-x py-14 grid gap-10 md:grid-cols-12">
        {/* Brand */}
        <div className="md:col-span-4">
          <div className="flex items-center gap-2.5 mb-5">
            <span className="grid place-items-center w-9 h-9 rounded-md bg-gold text-white font-display text-lg font-semibold">
              A
            </span>
            <span className="font-display text-xl text-white">
              Alzario <span className="text-gold-soft">Infrastructure</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed max-w-sm">
            A construction management, civil contracting and interior decoration
            firm — delivering turnkey projects with integrity, precision and
            superior workmanship.
          </p>
          {socials.length > 0 && (
            <div className="flex gap-3 mt-6">
              {socials.map(({ href, icon: Icon }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="grid place-items-center w-9 h-9 rounded-full border border-white/15 hover:bg-gold hover:border-gold hover:text-white transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Quick links */}
        <div className="md:col-span-2">
          <h3 className="text-white font-semibold text-sm mb-4">Company</h3>
          <ul className="space-y-2.5 text-sm">
            {[
              ["About Us", "/about"],
              ["Services", "/services"],
              ["Projects", "/projects"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-gold-soft transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="md:col-span-3">
          <h3 className="text-white font-semibold text-sm mb-4">What We Do</h3>
          <ul className="space-y-2.5 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link
                  href={`/services/${s.slug}`}
                  className="hover:text-gold-soft transition-colors"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-3">
          <h3 className="text-white font-semibold text-sm mb-4">Get in Touch</h3>
          <ul className="space-y-3.5 text-sm">
            <li className="flex gap-3">
              <MapPin size={17} className="text-gold shrink-0 mt-0.5" />
              <span>{settings.contact.address}</span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone size={17} className="text-gold shrink-0" />
              <a href={`tel:${settings.contact.phone.replace(/\s/g, "")}`} className="hover:text-gold-soft">
                {settings.contact.phone}
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <Mail size={17} className="text-gold shrink-0" />
              <a href={`mailto:${settings.contact.email}`} className="hover:text-gold-soft">
                {settings.contact.email}
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <Clock size={17} className="text-gold shrink-0" />
              <span>{settings.contact.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {year} Alzario Infrastructure. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span>Crafted with precision in New Delhi</span>
            <Link href="/admin" className="hover:text-gold-soft transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import PageHeader from "@/components/public/PageHeader";
import ContactForm from "@/components/public/ContactForm";
import SitesMapSection from "@/components/public/SitesMapSection";
import Reveal from "@/components/ui/Reveal";
import { getSettings, getServices, getProjects } from "@/lib/api";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Alzario Infrastructure for construction, civil contracting and interior projects in Delhi NCR.",
};

export default async function ContactPage() {
  const [settings, services, projects] = await Promise.all([
    getSettings(),
    getServices(),
    getProjects(),
  ]);
  const { contact } = settings;

  const cards = [
    { icon: Phone, label: "Call us", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email us", value: contact.email, href: `mailto:${contact.email}` },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with us",
      href: settings.socials.whatsapp ? `https://wa.me/${settings.socials.whatsapp}` : "#",
    },
    { icon: Clock, label: "Working hours", value: contact.hours },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Let's talk about your project"
        intro="Tell us about your plot, budget and vision — we'll respond with a clear plan and a competitive estimate."
        crumb="Contact"
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="section">
        <div className="container-x grid lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            <Reveal>
              <p className="eyebrow">Contact details</p>
              <h2 className="font-display text-3xl text-ink mt-3 mb-6">
                We're here to help
              </h2>
            </Reveal>
            {cards.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.06}>
                <a
                  href={c.href}
                  className="flex items-center gap-4 p-5 rounded-xl2 border border-line bg-paper hover:border-gold transition-colors"
                >
                  <span className="grid place-items-center w-12 h-12 rounded-xl bg-paper-2 text-gold-deep shrink-0">
                    <c.icon size={22} />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-ink-muted">
                      {c.label}
                    </div>
                    <div className="font-semibold text-ink">{c.value}</div>
                  </div>
                </a>
              </Reveal>
            ))}
            <Reveal>
              <div className="flex items-start gap-4 p-5 rounded-xl2 bg-ink text-white">
                <MapPin size={22} className="text-gold-soft shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/55">
                    Office
                  </div>
                  <div className="font-medium mt-0.5">{contact.address}</div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <Reveal>
              <div className="rounded-xl2 border border-line bg-paper p-7 md:p-9 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.3)]">
                <h2 className="font-display text-2xl text-ink mb-1">
                  Request a free quote
                </h2>
                <p className="text-ink-muted text-sm mb-7">
                  Fill in the form and we'll be in touch within one business day.
                </p>
                <ContactForm services={services.map((s) => s.title)} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Office map */}
      <section className="pb-20">
        <div className="container-x">
          <div className="rounded-xl2 overflow-hidden border border-line h-[22rem]">
            <iframe
              title="Alzario Infrastructure office location"
              src={`https://www.google.com/maps?q=${contact.mapLat},${contact.mapLng}&z=14&output=embed`}
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0 }}
            />
          </div>
        </div>
      </section>

      <SitesMapSection projects={projects} />
    </>
  );
}

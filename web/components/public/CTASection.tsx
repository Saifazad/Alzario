import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import type { SiteSettings } from "@/lib/types";

export default function CTASection({ settings }: { settings: SiteSettings }) {
  return (
    <section className="relative section overflow-hidden bg-ink">
      <div className="absolute inset-0 opacity-25">
        <Image
          src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />

      <div className="container-x relative z-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow text-gold-soft">Start Your Project</p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight mt-4 text-white">
              Ready to build something exceptional?
            </h2>
            <p className="mt-5 text-white/70 text-lg leading-relaxed">
              Tell us about your plot, budget and vision. Our team will get back
              to you with a clear plan and a competitive estimate.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-gold text-base px-7 py-3.5">
                Get a Free Quote <ArrowUpRight size={18} />
              </Link>
              <a
                href={`tel:${settings.contact.phone.replace(/\s/g, "")}`}
                className="btn btn-ghost-light text-base px-6 py-3.5"
              >
                <Phone size={16} /> {settings.contact.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

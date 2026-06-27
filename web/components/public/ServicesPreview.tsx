import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ServiceCard from "./ServiceCard";
import Reveal from "@/components/ui/Reveal";
import type { Service } from "@/lib/types";

export default function ServicesPreview({ services }: { services: Service[] }) {
  const featured = services.filter((s) => s.featured).slice(0, 6);
  const list = featured.length >= 3 ? featured : services.slice(0, 6);

  return (
    <section className="section bg-paper-2">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="What We Do"
            title="Full-spectrum construction & interior services"
            intro="From civil structure to turnkey interiors — one accountable team for the entire lifecycle of your build."
          />
          <Reveal delay={0.1}>
            <Link
              href="/services"
              className="btn btn-outline text-ink shrink-0 self-start md:self-auto"
            >
              All Services <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {list.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

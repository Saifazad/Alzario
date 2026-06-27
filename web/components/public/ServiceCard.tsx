import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ServiceIcon from "./ServiceIcon";
import type { Service } from "@/lib/types";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative block p-7 rounded-xl2 bg-paper border border-line card-hover overflow-hidden"
    >
      {/* gold corner accent */}
      <span className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-gold/0 group-hover:bg-gold/10 transition-colors" />

      <div className="grid place-items-center w-13 h-13 rounded-xl bg-paper-2 text-gold-deep group-hover:bg-ink group-hover:text-gold-soft transition-colors duration-300 mb-5">
        <ServiceIcon name={service.icon} size={24} />
      </div>

      <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep">
        {service.group}
      </span>
      <h3 className="font-display text-xl mt-1.5 text-ink">{service.title}</h3>
      <p className="mt-2.5 text-sm text-ink-muted leading-relaxed line-clamp-3">
        {service.summary}
      </p>

      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-gold-deep transition-colors">
        Learn more <ArrowUpRight size={15} />
      </span>
    </Link>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import ServiceIcon from "@/components/public/ServiceIcon";
import { getService, getServices } from "@/lib/api";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return { title: "Service not found" };
  return { title: service.title, description: service.summary || undefined };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const all = await getServices();
  const others = all.filter((s) => s.id !== service.id).slice(0, 4);

  return (
    <>
      <section className="relative pt-36 pb-14 md:pt-44 md:pb-16 bg-ink overflow-hidden">
        {service.image && (
          <div
            className="absolute inset-0 opacity-25 bg-cover bg-center"
            style={{ backgroundImage: `url(${service.image})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/60" />
        <div className="container-x relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-white/70 hover:text-gold-soft text-sm mb-6 transition-colors"
          >
            <ArrowLeft size={16} /> All Services
          </Link>
          <div className="flex items-center gap-4">
            <span className="grid place-items-center w-14 h-14 rounded-xl bg-gold text-white">
              <ServiceIcon name={service.icon} size={26} />
            </span>
            <p className="eyebrow text-gold-soft">{service.group}</p>
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-white font-semibold leading-tight mt-5 max-w-3xl">
            {service.title}
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {service.image && (
              <div className="relative aspect-[16/9] rounded-xl2 overflow-hidden mb-9">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="rich max-w-2xl">
              <p className="text-lg text-ink-soft">{service.summary}</p>
              {service.description && <p>{service.description}</p>}
            </div>

            {service.bullets.length > 0 && (
              <div className="mt-9 grid sm:grid-cols-2 gap-4">
                {service.bullets.map((b) => (
                  <div
                    key={b}
                    className="flex items-center gap-3 p-4 rounded-xl bg-paper-2 border border-line"
                  >
                    <span className="grid place-items-center w-8 h-8 rounded-full bg-gold/15 text-gold-deep shrink-0">
                      <Check size={16} />
                    </span>
                    <span className="font-medium text-ink-soft">{b}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-xl2 bg-ink text-white p-7">
                <h3 className="font-display text-xl mb-2">Interested in {service.title}?</h3>
                <p className="text-white/65 text-sm mb-5">
                  Request a free consultation and estimate from our team.
                </p>
                <Link href="/contact" className="btn btn-gold w-full">
                  Get a Quote <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="rounded-xl2 border border-line p-7">
                <h3 className="font-display text-lg text-ink mb-4">Other services</h3>
                <ul className="space-y-3">
                  {others.map((s) => (
                    <li key={s.id}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="flex items-center justify-between text-sm text-ink-soft hover:text-gold-deep transition-colors group"
                      >
                        {s.title}
                        <ArrowUpRight
                          size={15}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

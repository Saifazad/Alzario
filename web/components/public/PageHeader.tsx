import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHeader({
  eyebrow,
  title,
  intro,
  crumb,
  image = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  crumb: string;
  image?: string;
}) {
  return (
    <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 bg-ink overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/60" />

      <div className="container-x relative z-10">
        <p className="eyebrow text-gold-soft mb-4">{eyebrow}</p>
        <h1 className="font-display text-4xl md:text-6xl text-white font-semibold leading-tight max-w-3xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 text-white/70 text-lg max-w-2xl leading-relaxed">
            {intro}
          </p>
        )}
        <nav className="mt-7 flex items-center gap-2 text-sm text-white/55">
          <Link href="/" className="hover:text-gold-soft transition-colors">
            Home
          </Link>
          <ChevronRight size={14} />
          <span className="text-white/80">{crumb}</span>
        </nav>
      </div>
    </section>
  );
}

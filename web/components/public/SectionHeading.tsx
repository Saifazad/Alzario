import Reveal from "@/components/ui/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <Reveal>
      <div className={align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}>
        <p className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>
          {eyebrow}
        </p>
        <h2
          className={`font-display text-3xl md:text-[2.75rem] leading-[1.1] mt-4 ${
            light ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {intro && (
          <p className={`mt-4 text-base leading-relaxed ${light ? "text-white/65" : "text-ink-muted"}`}>
            {intro}
          </p>
        )}
      </div>
    </Reveal>
  );
}

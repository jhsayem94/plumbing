import { Badge } from "@/components/ui/badge";

export function SectionHeading({ eyebrow, title, description, align = "center" }) {
  const alignment = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`mx-auto flex max-w-3xl flex-col gap-4 ${alignment}`}>
      {eyebrow ? <Badge>{eyebrow}</Badge> : null}
      <h2 className="font-serif text-4xl text-ink md:text-6xl">{title}</h2>
      {description ? <p className="text-xl leading-9 text-slate-500">{description}</p> : null}
    </div>
  );
}

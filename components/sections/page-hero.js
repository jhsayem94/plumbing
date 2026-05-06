import { Container } from "@/components/layout/container";

export function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="bg-[#1b2430] py-24 text-white">
      <Container className="text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
        <h1 className="font-serif text-5xl leading-tight text-white md:text-7xl">{title}</h1>
        {description ? (
          <p className="mx-auto mt-6 max-w-3xl text-xl leading-9 text-slate-300">{description}</p>
        ) : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </Container>
    </section>
  );
}

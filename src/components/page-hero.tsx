export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute top-0 right-0 h-full w-1/2 bg-[radial-gradient(circle_at_top_right,var(--accent),transparent_68%)] opacity-50" />
      <div className="container-shell relative py-16 sm:py-20 lg:py-24">
        <p className="eyebrow hero-enter">{eyebrow}</p>
        <h1 className="display-title hero-enter mt-5 max-w-4xl text-4xl uppercase sm:text-5xl lg:text-6xl" style={{ animationDelay: "80ms" }}>
          {title}
        </h1>
        <p className="hero-enter mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg" style={{ animationDelay: "160ms" }}>
          {description}
        </p>
      </div>
    </section>
  );
}

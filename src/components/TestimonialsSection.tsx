export function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "Alpha Finance Solutions completely changed how we handle inbound. We're closing deals 3x faster and our reps actually enjoy using the platform.",
      initials: "CW",
      name: "Clara Whitfield",
      role: "VP Revenue, Meridian Health",
    },
    {
      quote:
        "The analytics alone are worth the price. We finally have a single source of truth for our entire revenue engine.",
      initials: "DT",
      name: "Derek Tanaka",
      role: "Growth Lead, Baseform",
    },
    {
      quote:
        "Implementation took days, not months. The automated compliance features saved us countless hours of manual review.",
      initials: "SR",
      name: "Simone Reuter",
      role: "CRO, Alpenhaus Group",
    },
  ];

  return (
    <section className="py-32 md:py-40 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-24">
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.05] bg-gradient-to-b from-white via-white/90 to-white/70 bg-clip-text text-transparent mb-6">
          Trusted by Revenue <br /> Leaders Everywhere
        </h2>
        <p className="text-hero-sub text-lg opacity-80">
          Hear from the teams that made the switch.
        </p>
      </div>

      {/* 3-Column Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => {
          const rotation = i === 0 ? "-rotate-1" : i === 2 ? "rotate-1" : "rotate-0";
          const translation = i === 1 ? "md:-translate-y-8" : "";
          return (
            <div
              key={i}
              className={`liquid-glass rounded-3xl p-8 flex flex-col hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 ease-out ${rotation} ${translation}`}
            >
              <p className="text-lg text-foreground/90 leading-relaxed mb-8 flex-1">
              "{t.quote}"
            </p>

            <div className="border-t border-border/50 pt-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-sm font-semibold text-foreground">
                {t.initials}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-hero-heading">
                  {t.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {t.role}
                </span>
              </div>
            </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

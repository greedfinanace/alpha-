import { HlsVideo } from "./HlsVideo";

export function NumbersSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Video */}
      <HlsVideo
        src="https://stream.mux.com/Kec29dVyJgiPdtWaQtPuEiiGHkJIYQAVUJcNiIHUYeo.m3u8"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, hsl(142 87% 3%) 0%, hsl(142 87% 3% / 0.85) 15%, hsl(142 87% 3% / 0.4) 40%, hsl(142 87% 3% / 0.15) 60%, hsl(142 87% 3% / 0.3) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 py-32 md:py-40 px-4 max-w-6xl mx-auto flex flex-col items-center">
        {/* Hero Metric */}
        <div className="text-center mb-24">
          <h2 className="text-7xl sm:text-[8rem] lg:text-[12rem] font-semibold tracking-[-0.03em] leading-[1.05] bg-gradient-to-b from-white via-white/90 to-white/70 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(255,255,255,0.1)] mb-4">
            $4.7B
          </h2>
          <div className="text-primary text-xl font-medium tracking-wide uppercase mb-4">
            Revenue influenced
          </div>
          <p className="text-hero-sub text-lg max-w-md mx-auto opacity-80">
            Across thousands of high-growth companies using Alpha Finance Solutions to scale their
            operations.
          </p>
        </div>

        {/* Bottom Metrics */}
        <div className="liquid-glass rounded-3xl p-12 grid md:grid-cols-2 w-full max-w-4xl relative hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 ease-out">
          <div className="flex flex-col items-center text-center pb-8 md:pb-0 md:pr-12">
            <span className="text-5xl font-semibold text-hero-heading mb-2">
              18M
            </span>
            <span className="text-muted-foreground font-medium">
              Leads processed monthly
            </span>
          </div>

          <div className="hidden md:block absolute top-12 bottom-12 left-1/2 w-px bg-border/50" />
          <div className="md:hidden absolute left-12 right-12 top-1/2 h-px bg-border/50" />

          <div className="flex flex-col items-center text-center pt-8 md:pt-0 md:pl-12">
            <span className="text-5xl font-semibold text-hero-heading mb-2">
              99.97%
            </span>
            <span className="text-muted-foreground font-medium">
              Platform uptime
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

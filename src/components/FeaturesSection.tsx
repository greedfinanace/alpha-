import { ChevronRight } from "lucide-react";
import { HlsVideo } from "./HlsVideo";
import { useModalStore } from "../store/useModalStore";

export function FeaturesSection() {
  const { openModal } = useModalStore();
  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      {/* Background Video */}
      <HlsVideo
        src="https://stream.mux.com/Jwr2RhmsNrd6GEspBNgm02vJsRZAGlaoQIh4AucGdASw.m3u8"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-transparent h-[40%]" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent h-[40%] top-auto bottom-0" />
      <div className="absolute inset-0 bg-background/60" />
      <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <button onClick={() => openModal('comingSoon', 'Platform overview coming soon.')} className="liquid-glass rounded-full pl-4 pr-1 py-1 flex items-center gap-3 mb-8 hover:bg-white/5 transition-colors cursor-pointer">
            <span className="text-sm font-medium">Core Platform</span>
            <div className="bg-white/10 rounded-full px-3 py-1 flex items-center gap-1 text-xs font-medium">
              Overview <ChevronRight className="w-3 h-3" />
            </div>
          </button>

          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.05] bg-gradient-to-b from-white via-white/90 to-white/70 bg-clip-text text-transparent max-w-2xl">
            Built for Teams That <br /> Ship Relentlessly
          </h2>
          <p className="text-hero-sub text-lg mt-8 max-w-xl opacity-80">
            Three pillars that keep your revenue engine humming without the
            operational drag.
          </p>
        </div>

        {/* 3-Column Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="liquid-glass rounded-3xl p-8 flex flex-col hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 ease-out">
            <h3 className="text-xl font-semibold text-hero-heading mb-4">
              Lightning Workflows
            </h3>
            <p className="text-muted-foreground mb-12 flex-1 opacity-80">
              Automate repetitive tasks with intelligent pipelines that adapt to
              your team's rhythm and velocity.
            </p>
            <div className="border-t border-border/50 pt-6">
              <div className="text-3xl font-semibold text-primary mb-1">
                3.2x faster
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                pipeline throughput
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="liquid-glass rounded-3xl p-8 flex flex-col hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 ease-out">
            <h3 className="text-xl font-semibold text-hero-heading mb-4">
              Deep-Dive Analytics
            </h3>
            <p className="text-muted-foreground mb-12 flex-1 opacity-80">
              Uncover patterns hiding in your funnel. Real-time cohort analysis
              with zero configuration required.
            </p>
            <div className="border-t border-border/50 pt-6">
              <div className="text-3xl font-semibold text-primary mb-1">
                148%
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                avg. conversion lift
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="liquid-glass rounded-3xl p-8 flex flex-col hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 ease-out">
            <h3 className="text-xl font-semibold text-hero-heading mb-4">
              Compliance Engine
            </h3>
            <p className="text-muted-foreground mb-12 flex-1 opacity-80">
              SOC 2, GDPR, and HIPAA guardrails baked into every interaction.
              Audit trails generated automatically.
            </p>
            <div className="border-t border-border/50 pt-6">
              <div className="text-3xl font-semibold text-primary mb-1">
                Zero
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                compliance incidents
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

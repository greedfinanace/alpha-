import { ChevronDown, ChevronRight, Crosshair } from "lucide-react";
import { Button } from "./ui/button";
import { useModalStore } from "../store/useModalStore";

export function HeroSection() {
  const { openModal } = useModalStore();
  const brands = ["Vortex", "Nimbus", "Prysma", "Cirrus", "Kynder", "Halcyn"];
  const marqueeBrands = [...brands, ...brands];

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260309_042944_4a2205b7-b061-490a-852b-92d9e9955ce9.mp4"
          type="video/mp4"
        />
      </video>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, transparent 30%, hsl(142 87% 3% / 0.1) 45%, hsl(142 87% 3% / 0.4) 60%, hsl(142 87% 3% / 0.75) 75%, hsl(142 87% 3%) 95%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navbar */}
        <div className="pt-6 px-4 flex justify-center w-full">
          <nav className="liquid-glass rounded-3xl max-w-[850px] w-full px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-b from-secondary to-muted flex items-center justify-center">
                <Crosshair className="w-4 h-4 text-foreground" />
              </div>
              <span className="text-xl font-semibold tracking-tight">Alpha Finance Solutions</span>
            </div>

            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground/80">
              <button onClick={() => openModal('comingSoon', 'Features section coming soon.')} className="flex items-center gap-1 hover:text-foreground transition-colors">
                Features <ChevronDown className="w-3 h-3" />
              </button>
              <button onClick={() => openModal('comingSoon', 'Solutions section coming soon.')} className="hover:text-foreground transition-colors">
                Solutions
              </button>
              <button onClick={() => openModal('comingSoon', 'Plans section coming soon.')} className="hover:text-foreground transition-colors">
                Plans
              </button>
              <button onClick={() => openModal('comingSoon', 'Learning section coming soon.')} className="flex items-center gap-1 hover:text-foreground transition-colors">
                Learning <ChevronDown className="w-3 h-3" />
              </button>
            </div>

            <div>
              <Button onClick={() => openModal('startFree')} variant="hero" size="sm" className="h-9 px-4 text-sm">
                Sign Up
              </Button>
            </div>
          </nav>
        </div>

        {/* Main Hero Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 text-center mt-20 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both">
          <button onClick={() => openModal('comingSoon', 'Nova+ details are coming soon.')} className="liquid-glass rounded-full pl-4 pr-1 py-1 flex items-center gap-3 mb-8 hover:bg-white/5 transition-colors cursor-pointer">
            <span className="text-sm font-medium">Nova+ Launched!</span>
            <div className="bg-white/10 rounded-full px-3 py-1 flex items-center gap-1 text-xs font-medium">
              Explore <ChevronRight className="w-3 h-3" />
            </div>
          </button>

          <h1 className="text-4xl sm:text-6xl lg:text-[5rem] xl:text-[5.5rem] font-semibold tracking-[-0.02em] leading-[1.05] bg-gradient-to-b from-white via-white/90 to-white/70 bg-clip-text text-transparent max-w-5xl">
            Accelerate Your <br /> Revenue Growth Now
          </h1>

          <p className="text-hero-sub text-lg max-w-md mt-8 opacity-80">
            Drive your funnel forward with clever workflows, analytics, and
            seamless lead management.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button onClick={() => openModal('startFree')} variant="hero">Start Free Right Now</Button>
            <Button onClick={() => openModal('consult')} variant="heroSecondary">Schedule a Consult</Button>
          </div>
        </div>

        {/* Social Proof Bar */}
        <div className="w-full border-t border-border/30 bg-background/50 backdrop-blur-sm py-4 px-6 flex flex-col md:flex-row items-center gap-6 overflow-hidden">
          <div className="text-foreground/50 text-sm font-medium whitespace-nowrap shrink-0 text-center md:text-left">
            Relied on by brands <br className="hidden md:block" /> across the globe
          </div>

          <div className="flex-1 overflow-hidden relative flex items-center">
            <div className="flex animate-marquee whitespace-nowrap items-center gap-12">
              {marqueeBrands.map((brand, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="liquid-glass w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold">
                    {brand.charAt(0)}
                  </div>
                  <span className="text-foreground/80 font-medium">{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

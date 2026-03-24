import { Button } from "./ui/button";
import { HlsVideo } from "./HlsVideo";
import { Crosshair } from "lucide-react";
import { useModalStore } from "../store/useModalStore";

export function CTAFooterWrapper() {
  const { openModal } = useModalStore();
  return (
    <section className="relative overflow-hidden">
      {/* Shared Background Video */}
      <HlsVideo
        src="https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8"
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
            "linear-gradient(to bottom, hsl(142 87% 3%) 0%, hsl(142 87% 3% / 0.85) 15%, hsl(142 87% 3% / 0.4) 40%, hsl(142 87% 3% / 0.15) 60%, hsl(142 87% 3% / 0.3) 100%)",
        }}
      />

      {/* CTA Section */}
      <div className="relative z-10 py-32 md:py-40 px-4 max-w-5xl mx-auto">
        <div className="liquid-glass rounded-[2rem] p-12 sm:p-20 flex flex-col items-center text-center backdrop-blur-2xl shadow-[0_0_60px_rgba(255,255,255,0.05)]">
          <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.02em] leading-[1.05] bg-gradient-to-b from-white via-white/90 to-white/70 bg-clip-text text-transparent mb-6">
            Ready to Outpace <br /> Your Pipeline Targets?
          </h2>
          <p className="text-hero-sub text-lg max-w-2xl mx-auto opacity-80 mb-12">
            Join 2,400+ teams already accelerating revenue with Alpha Finance Solutions. No credit
            card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Button onClick={() => openModal('startFree')} variant="hero" size="lg" className="px-8 py-6 text-lg">Start Free Today</Button>
            <Button onClick={() => openModal('consult')} variant="heroSecondary" size="lg" className="px-8 py-6 text-lg">Talk to Sales</Button>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="relative z-10 border-t border-border/30 bg-background/50 backdrop-blur-sm pt-20 pb-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
            {/* Brand */}
            <div className="col-span-2 flex flex-col items-start">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-b from-secondary to-muted flex items-center justify-center">
                  <Crosshair className="w-4 h-4 text-foreground" />
                </div>
                <span className="text-xl font-semibold tracking-tight">
                  Alpha Finance Solutions
                </span>
              </div>
              <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
                The revenue acceleration platform built for modern, high-velocity
                teams.
              </p>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-4">
              <h4 className="text-foreground font-semibold mb-2">Product</h4>
              {["Features", "Pricing", "Integrations", "Changelog", "Roadmap"].map(
                (link) => (
                  <button
                    key={link}
                    onClick={() => openModal('comingSoon', `${link} page is coming soon.`)}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors text-left"
                  >
                    {link}
                  </button>
                )
              )}
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-foreground font-semibold mb-2">Company</h4>
              {["About", "Blog", "Careers", "Press"].map((link) => (
                <button
                  key={link}
                  onClick={() => openModal('comingSoon', `${link} page is coming soon.`)}
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors text-left"
                >
                  {link}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-foreground font-semibold mb-2">Resources</h4>
              {["Documentation", "Community", "Support", "Status"].map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    if (link === 'Documentation') {
                      openModal('docs');
                    } else {
                      openModal('comingSoon', `${link} page is coming soon.`);
                    }
                  }}
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors text-left"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © 2026 Alpha Finance Solutions Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <button onClick={() => openModal('comingSoon', 'Privacy Policy coming soon.')} className="hover:text-foreground transition-colors">
                Privacy
              </button>
              <button onClick={() => openModal('comingSoon', 'Terms of Service coming soon.')} className="hover:text-foreground transition-colors">
                Terms
              </button>
              <button onClick={() => openModal('comingSoon', 'Cookie Policy coming soon.')} className="hover:text-foreground transition-colors">
                Cookies
              </button>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}

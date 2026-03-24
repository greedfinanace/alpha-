import { Button } from "./ui/button";
import { HlsVideo } from "./HlsVideo";
import { useModalStore } from "../store/useModalStore";

export function ChessSection() {
  const { openModal } = useModalStore();
  return (
    <section className="py-32 md:py-40 px-4 max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
      {/* Left — Video */}
      <div className="liquid-glass rounded-3xl aspect-[4/3] overflow-hidden relative shadow-[0_0_40px_rgba(255,255,255,0.05)]">
        <HlsVideo
          src="https://stream.mux.com/1CCfG6mPC7LbMOAs6iBOfPeNd3WaKlZuHuKHp00G62j8.m3u8"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Right — Content */}
      <div className="flex flex-col items-start">
        <div className="liquid-glass rounded-full px-4 py-1.5 flex items-center gap-2 mb-8">
          <span className="text-sm font-medium">Smart Routing</span>
          <span className="bg-primary/20 text-primary rounded-full px-2 py-0.5 text-xs font-semibold">
            New
          </span>
        </div>

        <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.05] bg-gradient-to-b from-white via-white/90 to-white/70 bg-clip-text text-transparent mb-6">
          Every Lead Finds <br /> Its Perfect Path
        </h2>

        <p className="text-hero-sub text-lg mb-10 opacity-80 leading-relaxed">
          Intelligent lead scoring meets adaptive routing. Each prospect is
          matched to the rep, sequence, and cadence most likely to convert — in
          real time.
        </p>

        <ul className="flex flex-col gap-6 mb-12">
          {[
            "AI-scored lead qualification",
            "Dynamic rep assignment",
            "Multi-touch attribution",
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-foreground/90">
              <div className="relative flex items-center justify-center w-2 h-2">
                <div className="absolute w-2 h-2 rounded-full bg-primary animate-ping opacity-75" />
                <div className="relative w-1.5 h-1.5 rounded-full bg-primary" />
              </div>
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={() => openModal('demo')} variant="hero">See It in Action</Button>
          <Button onClick={() => openModal('docs')} variant="heroSecondary">Read the Docs</Button>
        </div>
      </div>
    </section>
  );
}

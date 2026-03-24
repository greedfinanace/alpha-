import { Button } from "./ui/button";
import { HlsVideo } from "./HlsVideo";
import { useModalStore } from "../store/useModalStore";

export function ReverseChessSection() {
  const { openModal } = useModalStore();
  return (
    <section className="py-32 md:py-40 px-4 max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
      {/* Left — Content */}
      <div className="flex flex-col items-start order-2 lg:order-1">
        <div className="liquid-glass rounded-full px-4 py-1.5 flex items-center gap-2 mb-8">
          <span className="text-sm font-medium">Pipeline Studio</span>
          <span className="bg-primary/20 text-primary rounded-full px-2 py-0.5 text-xs font-semibold">
            Beta
          </span>
        </div>

        <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.05] bg-gradient-to-b from-white via-white/90 to-white/70 bg-clip-text text-transparent mb-6">
          Design Funnels <br /> That Actually Close
        </h2>

        <p className="text-hero-sub text-lg mb-12 opacity-80 leading-relaxed">
          Drag-and-drop pipeline builder with live conversion metrics at every
          stage. See exactly where deals stall and why.
        </p>

        <div className="grid grid-cols-2 gap-4 mb-12 w-full">
          {[
            { stat: "47.2%", label: "win-rate increase" },
            { stat: "12 days", label: "shorter sales cycle" },
            { stat: "2.8x", label: "deal velocity" },
            { stat: "91%", label: "forecast accuracy" },
          ].map((item, i) => (
            <div key={i} className="liquid-glass rounded-2xl p-5 flex flex-col hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 ease-out">
              <span className="text-3xl sm:text-4xl font-semibold bg-gradient-to-b from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent mb-2">
                {item.stat}
              </span>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <Button onClick={() => openModal('pipelineStudio')} variant="hero">Try Pipeline Studio</Button>
      </div>

      {/* Right — Video */}
      <div className="liquid-glass rounded-3xl aspect-[4/3] overflow-hidden relative order-1 lg:order-2 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
        <HlsVideo
          src="https://stream.mux.com/f0001qPDy00mvqP023lqK3lWx31uHvxirFCHK1yNLczzqxY.m3u8"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
}

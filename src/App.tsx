/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HeroSection } from "./components/HeroSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { ChessSection } from "./components/ChessSection";
import { ReverseChessSection } from "./components/ReverseChessSection";
import { NumbersSection } from "./components/NumbersSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { CTAFooterWrapper } from "./components/CTAFooterWrapper";
import { GlobalModals } from "./components/GlobalModals";

export default function App() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground">
      <HeroSection />
      <FeaturesSection />
      <ChessSection />
      <ReverseChessSection />
      <NumbersSection />
      <TestimonialsSection />
      <CTAFooterWrapper />
      <GlobalModals />
    </main>
  );
}

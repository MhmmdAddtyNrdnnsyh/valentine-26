"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroSection from "@/components/sections/HeroSection";
import ParallaxStorySection from "@/components/sections/ParallaxStorySection";
import EnvelopeLetter from "@/components/sections/EnvelopeLetter";
import SelfAppreciation from "@/components/sections/SelfAppreciation";
import BackgroundMusic from "@/components/BackgroundMusic";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <BackgroundMusic />
      <HeroSection />
      <ParallaxStorySection />
      <SelfAppreciation />
      <EnvelopeLetter />

      {/* Footer accent */}
      <footer className="flex items-center justify-center bg-valentine-soft py-8">
        <p className="text-sm text-valentine-deep/30">
          Dibuat dengan cinta oleh pacar kamu 💖
        </p>
      </footer>
    </main>
  );
}

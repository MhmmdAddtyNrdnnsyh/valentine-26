"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import FloatingHearts from "@/components/FloatingHearts";
import ScrollIndicator from "@/components/ScrollIndicator";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 60, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2 },
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.4",
        )
        .fromTo(
          indicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          "-=0.2",
        );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at center top, #fce7f3 0%, #fff1f2 35%, #fff5f7 60%, #ffffff 100%)",
      }}
    >
      {/* Soft glow orbs */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-valentine-pink/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-valentine-rose/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-valentine-gold/10 blur-3xl" />

      <FloatingHearts count={22} />

      <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
        <h1
          ref={titleRef}
          className="font-valentine text-6xl leading-tight text-valentine-rose drop-shadow-sm sm:text-7xl md:text-8xl lg:text-9xl"
          style={{ opacity: 0 }}
        >
          Happy Valentine&apos;s Day
        </h1>

        <p
          ref={subtitleRef}
          className="max-w-xl text-lg leading-relaxed text-valentine-deep/70 sm:text-xl"
          style={{ opacity: 0 }}
        >
          Setiap kisah cinta itu indah, tetapi kisah cinta kita adalah
          favoritku. Hari ini, aku merayakan hari yang sangat special ini,
          setiap momen, setiap kenangan, setiap mimpi yang kita bagi bersama.
        </p>
      </div>

      <div
        ref={indicatorRef}
        className="absolute bottom-10"
        style={{ opacity: 0 }}
      >
        <ScrollIndicator targetId="story" />
      </div>
    </section>
  );
}

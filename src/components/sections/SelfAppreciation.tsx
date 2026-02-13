"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Heart, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function SelfAppreciation() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "top 30%",
            scrub: 1,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-6 py-24"
      style={{
        background:
          "linear-gradient(180deg, #fff5f7 0%, #fdf2f8 30%, #fce7f3 60%, #fbb6ce33 100%)",
      }}
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-valentine-pink/15 blur-3xl" />

      <div
        ref={contentRef}
        className="relative z-10 flex max-w-xl flex-col items-center gap-6 text-center"
        style={{ opacity: 0 }}
      >
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-valentine-gold" />
          <span className="text-sm uppercase tracking-[0.3em] text-valentine-deep/40">
            Untuk Wanita Yang Paling Aku Cintai
          </span>
          <Sparkles className="h-5 w-5 text-valentine-gold" />
        </div>

        <h2 className="font-valentine text-4xl text-valentine-rose sm:text-5xl md:text-6xl">
          Dear Sayang
        </h2>

        <div className="my-2 h-px w-24 bg-gradient-to-r from-transparent via-valentine-pink to-transparent" />

        <div className="space-y-4 text-base leading-relaxed text-valentine-deep/60 sm:text-lg">
          <p>
            Bersamamu, aku menemukan makna dari hal-hal sederhana tentang hadir,
            tentang merasa cukup, dan tentang bahagia tanpa harus berlebihan.
          </p>
          <p>
            Aku memilih kamu. Bukan hanya karena rasa, tapi karena aku ingin.
            Dan pilihan itu ingin terus aku ulang setiap hari.
          </p>
          <p>
            Aku juga berkomitmen untuk tetap ada, bukan hanya saat semuanya
            mudah, tapi juga ketika keadaan menguji kita.
          </p>
          <p>
            Mungkin perjalanan kita belum panjang, tapi setiap langkahnya
            berarti. Dari awal yang canggung sampai rasa yang makin tumbuh,
            semuanya jadi bagian dari cerita kita.
          </p>
          <p>
            Dan untuk ke depan, tujuanku sederhana, kita tetap berjalan
            berdampingan, tumbuh bersama, dan membangun sesuatu yang nyata.
          </p>
          <p>
            Aku ga bisa menjanjikan dunia yang selalu sempurna, tapi aku
            berjanji akan terus berusaha, terus memilih, dan terus menjaga apa
            yang sedang kita bangun.
          </p>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Heart className="h-5 w-5 fill-valentine-pink text-valentine-pink" />
          <span className="font-valentine text-2xl text-valentine-rose">
            With love, from me to you
          </span>
          <Heart className="h-5 w-5 fill-valentine-pink text-valentine-pink" />
        </div>

        <div className="mt-8 h-px w-16 bg-valentine-pink/30" />

        <p className="text-sm text-valentine-deep/30">
          Happy Valentine&apos;s Day 14 February 2026 💖
        </p>
      </div>
    </section>
  );
}

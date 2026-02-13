"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent } from "@/components/ui/card";
import { Heart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function EnvelopeLetter() {
  const sectionRef = useRef<HTMLElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      // Fade in the envelope on scroll
      gsap.fromTo(
        envelopeRef.current,
        { opacity: 0, y: 80, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "top 30%",
            scrub: 1,
          },
        },
      );

      const tl = gsap.timeline({ paused: true });

      tl.to(flapRef.current, {
        rotateX: 180,
        duration: 0.6,
        ease: "power2.inOut",
      })
        .to(
          letterRef.current,
          {
            y: -180,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.2",
        )
        .to(
          envelopeRef.current,
          {
            scale: 1.02,
            duration: 0.3,
          },
          "-=0.6",
        );

      tlRef.current = tl;
    },
    { scope: sectionRef },
  );

  const toggleEnvelope = () => {
    if (!tlRef.current) return;
    if (isOpen) {
      tlRef.current.reverse();
    } else {
      tlRef.current.play();
    }
    setIsOpen(!isOpen);
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24"
      style={{
        background:
          "radial-gradient(ellipse at center, #fdf2f8 0%, #fff1f2 40%, #fff5f7 100%)",
      }}
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute left-1/3 top-1/4 h-72 w-72 rounded-full bg-valentine-pink/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/3 right-1/3 h-64 w-64 rounded-full bg-valentine-gold/10 blur-3xl" />

      <h2 className="mb-4 font-valentine text-4xl text-valentine-rose sm:text-5xl md:text-6xl">
        A Letter For You
      </h2>
      <p className="mb-12 text-center text-valentine-deep/50 sm:text-lg">
        Pencet suratnya sayangg 💌
      </p>

      <div
        ref={envelopeRef}
        className="perspective-800 relative cursor-pointer"
        onClick={toggleEnvelope}
        style={{ opacity: 0 }}
      >
        {/* Letter (behind envelope) */}
        <div
          ref={letterRef}
          className="absolute left-1/2 top-0 z-30 w-[280px] -translate-x-1/2 sm:w-[360px]"
          style={{ opacity: 0 }}
        >
          <Card className="letter-glow border-valentine-pink/20 bg-white/95 backdrop-blur-sm max-h-[500px] overflow-y-auto">
            <CardContent className="flex flex-col gap-4 p-6 sm:p-8">
              <Heart className="mx-auto h-8 w-8 text-valentine-rose" />
              <h3 className="font-valentine text-center text-2xl text-valentine-rose sm:text-3xl">
                Happy Valentine’s Day, sayang 🤍
              </h3>
              <div className="space-y-3 text-sm leading-relaxed text-valentine-deep/70 sm:text-base">
                <p>
                  Terimakasih udah selalu hadir di hidup aku, udah sabar, udah
                  mau bertahan, dan udah memilih untuk tetap ada sampai
                  sekarang.
                </p>
                <p>
                  Maaf kalau selama ini aku masih sering kurang peka, masih
                  banyak salah, atau belum selalu jadi yang terbaik buat kamu.
                  Aku masih terus belajar, dan aku mau belajar itu bareng kamu.
                  Aku juga minta maaf kalo selama ini aku masii jadi cowo yang
                  membosankan, mungkin temen temen kamu diluar sana, ntah itu di
                  pkl atau di sekola itu masii lebih asyikk dibandingkan kalo
                  sama aku, dan mungkin juga aku masii kurang bisa sefrekuensi
                  sama kamu, jujur aku juga iri sama temen kamu yg kamu bilang
                  sefrekuensi, asyik dll, aku sebagai pasangan kamu malah kurang
                  dari temen temen kamu, aku mintaa maaf banget buat hal itu,
                  tapi yang perlu kamu inget, aku akan terus menemani kamu dalam
                  kondisi apapun bahkan dikala kondisi kamu lagi rendah serendah
                  rendahnya, tangan aku siap menjadi yang pertama agar kamu bisa
                  bangkit
                </p>
                <p>
                  Terimakasih sayang untuk semua hal kecil yang mungkin kamu
                  anggap biasa, tapi buat aku berarti banget. Semoga kita bisa
                  terus tumbuh, terus saling jaga, dan tetap saling memilih
                  setiap hari.
                </p>
                <p className="font-valentine text-lg text-valentine-rose sm:text-xl">
                  Aku sayang kamu, hari ini, besok, dan seterusnya. 🤍
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Envelope body */}
        <div className="envelope-shadow relative z-10 h-[200px] w-[300px] overflow-hidden rounded-b-lg bg-gradient-to-b from-[#f9c4d2] to-[#f4a0b5] sm:h-[240px] sm:w-[380px]">
          {/* Envelope bottom flap (decorative V shape) */}
          <div className="absolute inset-0">
            <svg
              viewBox="0 0 380 240"
              className="h-full w-full"
              preserveAspectRatio="none"
            >
              <polygon
                points="0,0 190,130 380,0 380,240 0,240"
                fill="#f4a0b5"
              />
              <polygon
                points="0,0 190,130 380,0"
                fill="#e88ba0"
                opacity="0.6"
              />
            </svg>
          </div>

          {/* Heart seal */}
          <div className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2">
            <div className="animate-pulse-glow flex h-12 w-12 items-center justify-center rounded-full bg-valentine-rose shadow-lg sm:h-14 sm:w-14">
              <Heart className="h-6 w-6 fill-white text-white sm:h-7 sm:w-7" />
            </div>
          </div>
        </div>

        {/* Envelope flap (top triangle) */}
        <div
          ref={flapRef}
          className="preserve-3d absolute left-0 top-0 z-20 w-full origin-top"
        >
          <svg
            viewBox="0 0 380 120"
            className="w-[300px] sm:w-[380px]"
            preserveAspectRatio="none"
          >
            <polygon points="0,0 190,120 380,0" fill="#fbb6ce" />
            <polygon points="0,0 190,120 380,0" fill="url(#flapGradient)" />
            <defs>
              <linearGradient
                id="flapGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fce7f3" />
                <stop offset="100%" stopColor="#fbb6ce" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <p className="mt-8 text-sm text-valentine-deep/40">
        {isOpen ? "Tutup suratnya" : "Pencet suratnya"}
      </p>
    </section>
  );
}

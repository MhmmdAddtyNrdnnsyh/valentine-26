"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StoryPage {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  image: string;
  accent: string;
  decorEmoji: string;
}

const storyPages: StoryPage[] = [
  {
    id: "first-memory",
    title: "Awal dari semuanya",
    subtitle: "Dimana segala sesuatu dimulai",
    body: "Aku masih ingat banget foto ini. Di situ, untuk pertama kalinya percakapan kita benar-benar dimulai lewat tatapan mata. Momen yang lama cuma jadi bayangan di kepala, akhirnya bisa aku rasakan sendiri ngobrol langsung sama kamu. Walaupun masih canggung, justru di situlah cerita kita pelan-pelan dimulai.",
    image: "/story/first-time.jpg",
    accent: "#fce7f3",
    decorEmoji: "🌸",
  },
  {
    id: "favorite-moment",
    title: "Bertemu denganmu",
    subtitle: "Hal kecil yang paling indah",
    body: "Saat itu aku mulai beraniin diri buat datang ke rumah kamu. Awalnya aku berpikir itu bakal jadi hal yang paling menakutkan. Tapi ternyata aku salah. Justru bertemu denganmu hari itu jadi salah satu hal yang bikin aku bahagia banget.",
    image: "/story/meet-you.jpg",
    accent: "#ffe4e6",
    decorEmoji: "💫",
  },
  {
    id: "what-i-admire",
    title: "Pertama kalinya kita jalan-jalan",
    subtitle: "Walaupun hal simple tapi sangat berkesan bagi aku",
    body: "Inget ga sama foto itu?, yess betul pertama kalinya kita jalan-jalan, aku masih ingat betul betul momen itu. Seru banget yaa sayang, kita dan senja sore kala itu adalah momen yang paling indah",
    image: "/story/first-date.jpg",
    accent: "#fdf2f8",
    decorEmoji: "✨",
  },
  {
    id: "thank-you",
    title: "Terima kasih",
    subtitle: "Terima kasih untuk semua yang kamu berikan",
    body: "Terima kasih ya, sudah hadir dan membawa banyak hal baik dalam hidupku. Terima kasih atas waktu, perhatian, dan semua hal kecil yang mungkin kamu anggap biasa, tapi buat aku itu sesuatu hal yang sangat berarti.",
    image: "/story/fotbar.jpeg",
    accent: "#fff1f2",
    decorEmoji: "💝",
  },
  {
    id: "our-future",
    title: "Tujuan kita selamanya",
    subtitle: "",
    body: "Aku memilihmu bukan sekadar untuk menemani hari-hariku, tapi sebagai arah hidup yang ingin terus kuusahakan. Aku ingin kita tetap bersama, melewati waktu, sampai takdir sendiri yang menentukan akhir cerita kita.",
    image: "/story/tujuan.jpeg",
    accent: "#fef7f0",
    decorEmoji: "🌹",
  },
];

function StorySlide({ page, index }: { page: StoryPage; index: number }) {
  const isReversed = index % 2 !== 0;

  return (
    <div
      className="story-slide relative flex h-screen w-screen flex-none items-center overflow-hidden"
      style={{ backgroundColor: page.accent }}
    >
      {/* Background decorative emoji */}
      <div
        className="pointer-events-none absolute text-7xl opacity-[0.07] sm:text-9xl"
        style={{
          top: "8%",
          [isReversed ? "left" : "right"]: "6%",
        }}
      >
        {page.decorEmoji}
      </div>
      <div className="pointer-events-none absolute bottom-[12%] left-[8%] text-5xl opacity-[0.04]">
        {page.decorEmoji}
      </div>
      <div className="pointer-events-none absolute right-[12%] top-[60%] text-4xl opacity-[0.05]">
        {page.decorEmoji}
      </div>

      {/* Content */}
      <div
        className={`mx-auto flex h-full max-w-[100rem] flex-col items-center justify-center gap-8 px-8 sm:gap-12 lg:flex-row lg:gap-20 lg:px-24 xl:px-32 2xl:px-40 ${
          isReversed ? "lg:flex-row-reverse" : ""
        }`}
      >
        {/* Image */}
        <div
          className={`slide-image relative w-full max-w-md lg:w-[58%] lg:max-w-none ${isReversed ? "lg:ml-8 xl:ml-16" : "lg:mr-8 xl:mr-16"}`}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl sm:rounded-3xl">
            <Image
              src={page.image}
              alt={page.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </div>
          {/* Frame accent */}
          <div
            className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-2xl sm:-bottom-4 sm:-right-4 sm:rounded-3xl"
            style={{ backgroundColor: `${page.accent}cc` }}
          />
        </div>

        {/* Text */}
        <div
          className={`slide-text flex w-full flex-col gap-5 sm:gap-7 lg:w-[38%] ${
            isReversed ? "lg:text-right lg:mr-4 xl:mr-8" : "lg:ml-4 xl:ml-8"
          }`}
        >
          <span className="font-valentine text-xl text-valentine-pink sm:text-2xl md:text-3xl">
            {page.subtitle}
          </span>
          <h2 className="font-valentine text-4xl text-valentine-rose sm:text-5xl md:text-6xl lg:text-7xl">
            {page.title}
          </h2>
          <p className="text-base leading-relaxed text-valentine-deep/70 sm:text-lg">
            {page.body}
          </p>
          <div className="mt-2 text-3xl sm:text-4xl">{page.decorEmoji}</div>
        </div>
      </div>
    </div>
  );
}

export default function ParallaxStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const slides = gsap.utils.toArray<HTMLElement>(".story-slide");
    const totalSlides = slides.length;

    // Main horizontal scroll animation
    const scrollTween = gsap.to(track, {
      xPercent: (-100 * (totalSlides - 1)) / totalSlides,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        invalidateOnRefresh: true,
      },
    });

    // Per-slide entrance animations
    slides.forEach((slide, i) => {
      const image = slide.querySelector(".slide-image");
      const text = slide.querySelector(".slide-text");
      const isReversed = i % 2 !== 0;

      if (image) {
        gsap.fromTo(
          image,
          { opacity: 0, scale: 0.85, y: 40 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: slide,
              containerAnimation: scrollTween,
              start: "left 80%",
              end: "left 30%",
              scrub: 1,
            },
          },
        );
      }

      if (text) {
        gsap.fromTo(
          text,
          { opacity: 0, x: isReversed ? -60 : 60 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: slide,
              containerAnimation: scrollTween,
              start: "left 70%",
              end: "left 25%",
              scrub: 1,
            },
          },
        );
      }
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      scrollTween.kill();
    };
  }, []);

  return (
    <section id="story" ref={sectionRef} className="relative overflow-hidden">
      {/* Progress dots */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {storyPages.map((page) => (
          <div
            key={page.id}
            className="h-2 w-2 rounded-full bg-valentine-rose/30"
          />
        ))}
      </div>

      {/* Horizontal track */}
      <div
        ref={trackRef}
        className="flex"
        style={{ width: `${storyPages.length * 100}vw` }}
      >
        {storyPages.map((page, i) => (
          <StorySlide key={page.id} page={page} index={i} />
        ))}
      </div>
    </section>
  );
}

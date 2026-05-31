"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import CardsSection from "../card/CardsSection";

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { duration: 1, ease: "power3.out" },
      });

      tl.from('[data-animate="hero-title"]', { y: 100, opacity: 0 }).from(
        '[data-animate="hero-subtitle"]',
        { y: 100, opacity: 0 },
        "-=0.5",
      );
    },
    { scope: containerRef },
  );
  return (
    <section
      ref={containerRef}
      className="flex min-h-screen flex-col items-center justify-center space-y-3"
    >
      <h1
        data-animate="hero-title"
        className="text-6xl font-bold tracking-tight"
      >
        Atelier
      </h1>
      <p data-animate="hero-subtitle" className="text-neutral-400">
        A Next.js + GSAP Boilerplate for Animated Web Experiences
      </p>

      <CardsSection />
    </section>
  );
};

export default Hero;

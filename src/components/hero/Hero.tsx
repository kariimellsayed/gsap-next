"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { useMagnetic } from "@/hooks/useMagnetic";
import AtelierLogo from "../atelier-logo/AtelierLogo";

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useMagnetic<HTMLButtonElement>({ strength: 0.4 });

  useGSAP(
    () => {
      const titleSplit = new SplitText('[data-animate="hero-title"]', {
        type: "chars",
      });
      const subtitleSplit = new SplitText('[data-animate="hero-subtitle"]', {
        type: "words",
      });

      const tl = gsap.timeline({
        defaults: { duration: 0.8, ease: "power3.out" },
      });

      tl.from(titleSplit.chars, {
        y: 100,
        opacity: 0,
        stagger: 0.04,
      }).from(
        subtitleSplit.words,
        {
          y: 30,
          opacity: 0,
          stagger: 0.06,
        },
        "-=0.3",
      );

      return () => {
        titleSplit.revert();
        subtitleSplit.revert();
      };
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

      <button
        ref={buttonRef}
        className="rounded-full bg-neutral-100 px-8 py-3 text-sm font-medium uppercase tracking-wider text-neutral-900 transition-colors hover:bg-neutral-200"
      >
        Explore Work
      </button>

      <AtelierLogo />
    </section>
  );
};

export default Hero;

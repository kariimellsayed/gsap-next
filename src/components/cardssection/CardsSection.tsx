"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

const CARDS = [
  {
    id: "barcelona",
    title: "FC Barcelona",
    subtitle: "Més que un club",
  },
  {
    id: "real-madrid",
    title: "Real Madrid",
    subtitle: "Hala Madrid",
  },
  {
    id: "bayern",
    title: "Bayern München",
    subtitle: "Mia san mia",
  },
  {
    id: "liverpool",
    title: "Liverpool FC",
    subtitle: "You'll never walk alone",
  },
];

const CardsSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { duration: 0.9, ease: "power3.out" },
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });
      tl.from('[data-animate="card"]', {
        y: 60,
        opacity: 0,
        stagger: 0.1,
      });
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="mx-auto min-h-screen">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-6 py-24 md:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((card) => (
          <article
            key={card.id}
            data-animate="card"
            className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 transition-colors duration-300 hover:border-neutral-700 hover:bg-neutral-900"
          >
            <div className="relative z-10">
              <h3 className="mb-3 text-2xl font-semibold tracking-tight text-neutral-100">
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-400">
                {card.subtitle}
              </p>
            </div>
            <div className="absolute inset-0 bg-linear-to-br from-neutral-800/0 to-neutral-800/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </article>
        ))}
      </div>
    </section>
  );
};

export default CardsSection;

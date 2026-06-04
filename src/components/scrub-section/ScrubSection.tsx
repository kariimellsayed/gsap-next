"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

const ScrubSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.to('[data-animate="scrub-target"]', {
        rotation: 360,
        scale: 1.5,
        borderRadius: 100,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=1500",
          pin: true,
          scrub: 1,
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="flex min-h-screen items-center justify-center"
    >
      <div
        data-animate="scrub-target"
        className="h-40 w-40 rounded-2xl bg-neutral-200"
      />
    </section>
  );
};

export default ScrubSection;

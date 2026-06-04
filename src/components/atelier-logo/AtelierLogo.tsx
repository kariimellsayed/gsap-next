"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

const AtelierLogo = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('[data-animate="logo-stroke"]', {
        drawSVG: "0%",
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.2,
      });
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="flex items-center justify-center p-8">
      <svg
        width="150"
        height="150"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          data-animate="logo-stroke"
          d="M 20 80 L 50 15 L 80 80"
          stroke="#f5f5f5"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          data-animate="logo-stroke"
          d="M 32 58 L 68 58"
          stroke="#f5f5f5"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export default AtelierLogo;

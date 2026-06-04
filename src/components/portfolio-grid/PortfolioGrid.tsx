"use client";

import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, Flip } from "@/lib/gsap";

type Category = "all" | "branding" | "web" | "motion";

interface Project {
  id: string;
  title: string;
  category: Exclude<Category, "all">;
  color: string;
}

const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Aurora Studio",
    category: "branding",
    color: "bg-orange-500/20",
  },
  { id: "p2", title: "Meridian", category: "web", color: "bg-blue-500/20" },
  { id: "p3", title: "Pulse", category: "motion", color: "bg-pink-500/20" },
  { id: "p4", title: "Onyx", category: "branding", color: "bg-purple-500/20" },
  { id: "p5", title: "Drift", category: "web", color: "bg-green-500/20" },
  { id: "p6", title: "Flux", category: "motion", color: "bg-yellow-500/20" },
];

const FILTERS: Category[] = ["all", "branding", "web", "motion"];

const PortfolioGrid = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<Category>("all");

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useGSAP(
    () => {
      const state = Flip.getState('[data-animate="project"]');

      Flip.from(state, {
        duration: 0.7,
        ease: "power1.inOut",
        stagger: 0.05,
        absolute: true,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.4 },
          ),
        onLeave: (elements) =>
          gsap.to(elements, { opacity: 0, scale: 0.8, duration: 0.4 }),
      });
    },
    { scope: containerRef, dependencies: [activeFilter] },
  );

  return (
    <section
      ref={containerRef}
      className="mx-auto min-h-screen max-w-6xl px-6 py-24"
    >
      <div className="mb-12 flex flex-wrap gap-3">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-5 py-2 text-sm uppercase tracking-wider transition-colors ${
              activeFilter === filter
                ? "border-neutral-100 bg-neutral-100 text-neutral-900"
                : "border-neutral-800 text-neutral-400 hover:border-neutral-600"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            data-animate="project"
            data-flip-id={project.id}
            className={`aspect-square rounded-2xl ${project.color} flex items-end p-6`}
          >
            <div>
              <p className="mb-1 text-xs uppercase tracking-wider text-neutral-400">
                {project.category}
              </p>
              <h3 className="text-xl font-semibold tracking-tight">
                {project.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default PortfolioGrid;

import AddSection from "@/components/add-section/AddSection";
import CardsSection from "@/components/cardssection/CardsSection";
import Hero from "@/components/hero/Hero";
import ScrubSection from "@/components/scrub-section/ScrubSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <Hero />
      <CardsSection />
      <ScrubSection />
      <AddSection />
    </main>
  );
}

import Hero from "@/components/Hero";
import PillarsStrip from "@/components/PillarsStrip";
import GamesSection from "@/components/GamesSection";
import NewsTeaser from "@/components/NewsTeaser";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <PillarsStrip />
      <GamesSection />
      <NewsTeaser />
    </main>
  );
}

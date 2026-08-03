import GameCard from "./GameCard";
import SectionEyebrow from "./SectionEyebrow";
import { games } from "@/data/games";

export default function GamesSection() {
  return (
    <section id="games" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <div className="max-w-2xl">
          <SectionEyebrow>Our Games</SectionEyebrow>
          <h2 className="mt-4 font-display text-4xl tracking-widest text-foreground sm:text-5xl">
            Currently Building
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-10">
          {games.map((game) => (
            <GameCard key={game.title} {...game} />
          ))}
        </div>
      </div>
    </section>
  );
}

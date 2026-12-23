import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { games, getGame } from "@/data/games";

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) return {};
  return {
    title: `${game.title} | Project Ironside`,
    description: game.pitch,
    openGraph: {
      title: `${game.title} | Project Ironside`,
      description: game.pitch,
    },
  };
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = getGame(slug);

  if (!game) {
    notFound();
  }

  return (
    <main className="flex-1 pt-16">
      <div
        className="relative flex min-h-[45vh] items-end overflow-hidden border-b border-border"
        style={{ background: game.gradient }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(9,9,11,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(9,9,11,0.9) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 sm:px-10">
          <Link
            href="/#games"
            className="text-xs uppercase tracking-[0.2em] text-foreground-muted transition-colors hover:text-foreground"
          >
            ← All Games
          </Link>
          <span className="mt-6 block w-fit border border-accent px-3 py-1 text-xs uppercase tracking-[0.15em] text-accent">
            {game.status}
          </span>
          <h1 className="mt-4 font-display text-5xl tracking-widest text-foreground sm:text-7xl">
            {game.title}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {game.longDescription.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-5 max-w-2xl text-base leading-relaxed text-foreground-muted first:mt-0"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] text-accent-secondary">
              Concept Pillars
            </h2>
            <ul className="mt-5 space-y-3">
              {game.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="border-t border-border pt-3 text-sm leading-relaxed text-foreground-muted"
                >
                  {pillar}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 text-xs uppercase tracking-[0.3em] text-accent-secondary">
              Details
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {game.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-border px-3 py-1 text-xs uppercase tracking-wide text-foreground-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {game.features && (
          <div className="mt-16 border-t border-border pt-12">
            <h2 className="text-xs uppercase tracking-[0.3em] text-accent-secondary">
              Key Features
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {game.features.map((feature) => (
                <li
                  key={feature.text}
                  className="flex items-start justify-between gap-4 border-t border-border py-4"
                >
                  <span className="text-sm leading-relaxed text-foreground-muted">
                    {feature.text}
                  </span>
                  <span
                    className={`shrink-0 border px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] ${
                      feature.status === "Planned"
                        ? "border-border text-foreground-muted"
                        : "border-accent text-accent"
                    }`}
                  >
                    {feature.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {game.pressKit && (
          <div className="mt-16 border-t border-border pt-12">
            <h2 className="text-xs uppercase tracking-[0.3em] text-accent-secondary">
              Screenshots and Trailer
            </h2>
            <p className="mt-4 text-sm text-foreground-muted">
              Coming soon. Writing about the game?{" "}
              <Link
                href="/press"
                className="text-accent-secondary transition-colors hover:text-accent-secondary-hover"
              >
                Visit the press kit
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

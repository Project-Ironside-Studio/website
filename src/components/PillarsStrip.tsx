const pillars = [
  {
    title: "Quality First",
    description: "Every system is built properly the first time wherever practical.",
  },
  {
    title: "Respect the Player",
    description: "Players invest their time and money in us — we reward that investment.",
  },
  {
    title: "Finish What We Start",
    description: "A completed game is infinitely more valuable than an unfinished masterpiece.",
  },
  {
    title: "Continuous Improvement",
    description: "Every sprint leaves the project in a better state than before.",
  },
  {
    title: "Long-Term Thinking",
    description: "We're building a studio, not just a game — every decision serves what's next.",
  },
];

import Link from "next/link";

export default function PillarsStrip() {
  return (
    <section className="border-y border-border bg-background-elevated">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl tracking-widest text-foreground sm:text-4xl">
            Studio Philosophy
          </h2>
          <Link
            href="/studio"
            className="text-xs uppercase tracking-[0.2em] text-accent-secondary transition-colors hover:text-accent-secondary-hover"
          >
            More About Us →
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((pillar, index) => (
            <div key={pillar.title} className="border-t border-border pt-5">
              <span className="font-display text-sm text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-base font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

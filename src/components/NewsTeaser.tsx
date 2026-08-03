import Link from "next/link";
import SectionEyebrow from "./SectionEyebrow";
import { getSortedNewsPosts } from "@/data/news";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NewsTeaser() {
  const posts = getSortedNewsPosts().slice(0, 3);

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <SectionEyebrow>Beyond The Game</SectionEyebrow>
            <h2 className="mt-4 font-display text-4xl tracking-widest text-foreground sm:text-5xl">
              Latest Updates
            </h2>
          </div>
          <Link
            href="/news"
            className="text-xs uppercase tracking-[0.2em] text-accent-secondary transition-colors hover:text-accent-secondary-hover"
          >
            See All Posts →
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/news/${post.slug}`}
              className="group flex flex-col border-t border-border pt-5 transition-colors hover:border-accent-secondary"
            >
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.15em] text-accent-secondary">
                <span>{post.category}</span>
                <span className="text-foreground-muted">
                  {formatDate(post.date)}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl tracking-wide text-foreground transition-colors group-hover:text-accent-secondary">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

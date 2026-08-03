import Link from "next/link";
import type { Metadata } from "next";
import SectionEyebrow from "@/components/SectionEyebrow";
import { getSortedNewsPosts } from "@/data/news";

export const metadata: Metadata = {
  title: "News | Project Ironside",
  description: "Dev logs and studio updates from Project Ironside.",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NewsPage() {
  const posts = getSortedNewsPosts();

  return (
    <main className="flex-1 pt-16">
      <div className="border-b border-border bg-background-elevated">
        <div className="mx-auto max-w-4xl px-6 py-20 sm:px-10">
          <SectionEyebrow>Beyond The Game</SectionEyebrow>
          <h1 className="mt-4 font-display text-5xl tracking-widest text-foreground sm:text-6xl">
            News &amp; Dev Logs
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground-muted">
            Updates on The Landing Zone, Baron of Ashfall, and how Project
            Ironside builds games.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-16 sm:px-10">
        <div className="flex flex-col divide-y divide-border">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/news/${post.slug}`}
              className="group flex flex-col gap-2 py-8 first:pt-0"
            >
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-accent-secondary">
                <span>{post.category}</span>
                <span className="text-foreground-muted">
                  {formatDate(post.date)}
                </span>
              </div>
              <h2 className="font-display text-2xl tracking-wide text-foreground transition-colors group-hover:text-accent-secondary sm:text-3xl">
                {post.title}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-foreground-muted">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

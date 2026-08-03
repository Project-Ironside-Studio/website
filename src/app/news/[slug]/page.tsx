import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { newsPosts, getNewsPost } from "@/data/news";

export function generateStaticParams() {
  return newsPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Project Ironside`,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Project Ironside`,
      description: post.excerpt,
    },
  };
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function NewsPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getNewsPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="flex-1 pt-16">
      <div className="mx-auto max-w-3xl px-6 py-20 sm:px-10">
        <Link
          href="/news"
          className="text-xs uppercase tracking-[0.2em] text-foreground-muted transition-colors hover:text-foreground"
        >
          ← All News
        </Link>

        <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-accent-secondary">
          <span>{post.category}</span>
          <span className="text-foreground-muted">
            {formatDate(post.date)}
          </span>
        </div>
        <h1 className="mt-4 font-display text-4xl tracking-widest text-foreground sm:text-5xl">
          {post.title}
        </h1>

        <div className="mt-10 border-t border-border pt-10">
          {post.body.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-5 text-base leading-relaxed text-foreground-muted first:mt-0"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </main>
  );
}

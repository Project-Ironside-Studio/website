"use client";

import { useRef } from "react";
import Link from "next/link";

type GameCardProps = {
  slug: string;
  title: string;
  genreLabel: string;
  status: "In Development";
  pitch: string;
  tags: string[];
  gradient: string;
  videoUrl?: string;
};

function CornerOrnament({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const positionClasses = {
    tl: "left-4 top-4",
    tr: "right-4 top-4",
    bl: "left-4 bottom-4",
    br: "right-4 bottom-4",
  } as const;

  return (
    <span
      className={`pointer-events-none absolute h-2.5 w-2.5 rotate-45 border border-accent-secondary/70 transition-all duration-300 group-hover:scale-125 group-hover:border-accent-secondary ${positionClasses[position]}`}
    />
  );
}

export default function GameCard({
  slug,
  title,
  genreLabel,
  status,
  pitch,
  gradient,
  videoUrl,
}: GameCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <Link
      href={`/games/${slug}`}
      onMouseEnter={() => videoRef.current?.play()}
      onMouseLeave={() => {
        const video = videoRef.current;
        if (!video) return;
        video.pause();
        video.currentTime = 0;
      }}
      className="group relative flex min-h-[420px] w-full overflow-hidden border border-border transition-colors duration-300 hover:border-accent-secondary/50 sm:aspect-[21/9] sm:min-h-0"
    >
      <div className="absolute inset-0" style={{ background: gradient }} />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(9,9,11,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(9,9,11,0.9) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {videoUrl && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent" />

      <CornerOrnament position="tl" />
      <CornerOrnament position="tr" />
      <CornerOrnament position="bl" />
      <CornerOrnament position="br" />

      <span className="absolute right-8 top-8 border border-accent bg-background/70 px-3 py-1 text-xs uppercase tracking-[0.15em] text-accent backdrop-blur-sm">
        {status}
      </span>

      <div className="relative z-10 flex max-w-xl flex-col justify-end p-8 sm:p-10">
        <span className="text-xs uppercase tracking-[0.35em] text-accent-secondary">
          {genreLabel}
        </span>
        <h3 className="mt-2 font-display text-4xl tracking-widest text-foreground sm:text-5xl">
          {title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
          {pitch}
        </p>
        <span className="mt-6 inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-accent-secondary transition-all duration-300 group-hover:gap-4">
          <span className="h-1.5 w-1.5 rotate-45 border border-accent-secondary" />
          Explore
          <svg
            width="14"
            height="14"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 10h12M11 5l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Link>
  );
}

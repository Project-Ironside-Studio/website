type SectionEyebrowProps = {
  children: string;
  align?: "center" | "left";
};

export default function SectionEyebrow({
  children,
  align = "left",
}: SectionEyebrowProps) {
  if (align === "center") {
    return (
      <div className="flex items-center justify-center gap-4">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-accent-secondary/60 sm:w-16" />
        <span className="h-1.5 w-1.5 rotate-45 border border-accent-secondary" />
        <span className="whitespace-nowrap text-xs uppercase tracking-[0.4em] text-accent-secondary">
          {children}
        </span>
        <span className="h-1.5 w-1.5 rotate-45 border border-accent-secondary" />
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-accent-secondary/60 sm:w-16" />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <span className="h-1.5 w-1.5 shrink-0 rotate-45 border border-accent-secondary" />
      <span className="whitespace-nowrap text-xs uppercase tracking-[0.4em] text-accent-secondary">
        {children}
      </span>
      <span className="h-px flex-1 bg-gradient-to-r from-accent-secondary/60 to-transparent" />
    </div>
  );
}

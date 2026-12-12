import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <div
          className={
            center
              ? "inline-flex items-center gap-2 rounded-md border border-[#A3E635]/30 bg-[#0C1F15] px-3 py-1 text-xs font-display font-bold uppercase tracking-[0.2em] text-[#A3E635]"
              : "inline-flex items-center gap-2 rounded-md border border-[#A3E635]/30 bg-[#0C1F15] px-3 py-1 text-xs font-display font-bold uppercase tracking-[0.2em] text-[#A3E635]"
          }
        >
          <span className="size-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
          {eyebrow}
        </div>
      )}
      <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F2FBF5] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-[#9BB8A8] sm:text-lg leading-relaxed">{description}</p>
      )}
    </div>
  );
}

import Image from "next/image";

const CORNER_CELLS = [
  { col: 0, row: 0, border: "border" },
  { col: 1, row: 0, border: "border" },
  { col: 0, row: 1, border: "border" },
  { col: 1, row: 1, border: "border" },
  { col: 2, row: 0, border: "border" },
  { col: 3, row: 0, border: "border" },
  { col: 0, row: 2, border: "border" },
  { col: 0, row: 3, border: "border" },
  { col: 2, row: 2, border: "border-l border-t" },
] as const;

function CornerGridPattern({
  className = "",
  delayOffset = 0,
}: {
  className?: string;
  delayOffset?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute h-[397px] w-[398px] overflow-hidden opacity-20 ${className}`}
    >
      {CORNER_CELLS.map((cell, idx) => (
        <div
          key={idx}
          className={`follow-grid-cell absolute size-[100px] border-brand-green ${cell.border}`}
          style={{
            left: `${cell.col * 100}px`,
            top: `${cell.row * 100}px`,
            animationDelay: `${delayOffset + idx * 430}ms`,
          }}
        />
      ))}
    </div>
  );
}

export function FollowAlongSection() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-surface-light px-6 py-16 text-ink md:px-12 md:py-20">
      {/* Corner Grid Accents (Top-Right & Bottom-Left) */}
      <CornerGridPattern
        className="right-0 top-0 -scale-y-100 rotate-180"
        delayOffset={700}
      />
      <CornerGridPattern className="bottom-0 left-0 -scale-y-100" />

      {/* Centered Tilted Square Outline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="follow-center-outline size-[300px] rotate-[5deg] border border-brand-green opacity-30 sm:size-[420px] lg:size-[520px]" />
      </div>

      {/* Centered Content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-8 px-4 py-6 text-center lg:gap-10">
        <div className="flex flex-col items-center gap-5">
          <h2 className="font-display-editorial text-3xl font-light leading-[1.12] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[48px]">
            <span className="block italic text-brand-green">
              The story continues.
            </span>
            <span className="block">Follow along.</span>
          </h2>

          <p className="max-w-[620px] font-sans text-base font-normal leading-[1.7] text-ink/70 sm:text-[17px] lg:text-[18px]">
            Initiatives, events, projects, and everything in between.
            <br className="hidden sm:inline" /> It all lives on our channels.
            Pull up a chair and stay in the story.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-ink/10 px-4 py-2.5 font-sans text-sm font-medium tracking-[0.2px] text-ink/70 transition-colors hover:border-brand-green hover:text-brand-green"
          >
            <Image
              src="/images/icon-instagram.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
            />
            Instagram
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-ink/10 px-4 py-2.5 font-sans text-sm font-medium tracking-[0.2px] text-ink/70 transition-colors hover:border-brand-green hover:text-brand-green"
          >
            <Image
              src="/images/icon-linkedin.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
            />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

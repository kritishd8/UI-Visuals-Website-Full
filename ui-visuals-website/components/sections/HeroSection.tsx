import Image from "next/image";
import Link from "next/link";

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

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-surface-light px-6 pt-[var(--nav-height)] pb-12">
      {/* Subtle Background Photo + Multi-directional White Fade */}
      <div
        aria-hidden="true"
        data-scroll-parallax
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-10"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(0deg, rgb(255, 255, 255) 6.3%, rgba(255, 255, 255, 0) 20.7%), linear-gradient(180deg, rgb(255, 255, 255) 9.2%, rgba(255, 255, 255, 0) 20.8%), linear-gradient(-50.7deg, rgb(255, 255, 255) 15.8%, rgba(255, 255, 255, 0) 31.9%), linear-gradient(135.6deg, rgb(255, 255, 255) 17.9%, rgba(255, 255, 255, 0) 35.8%)",
          }}
        />
      </div>

      {/* Corner Green Grid Accents */}
      <CornerGridPattern
        className="left-0 top-0 z-10 xl:z-[60]"
        delayOffset={700}
      />
      <CornerGridPattern className="bottom-0 right-0 rotate-180" />

      {/* Centered Tilted Square Outline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="follow-center-outline size-[300px] rotate-[5deg] border border-brand-green opacity-30 sm:size-[420px] lg:size-[480px] xl:size-[480px]" />
      </div>

      {/* Main Hero Copy */}
      <div
        data-motion-hero
        className="relative z-10 mx-auto flex max-w-[1500px] translate-y-2 flex-col items-center text-center lg:translate-y-12"
      >
        <h1 className="font-display-hero text-[clamp(38px,6.25vw,160px)] font-light leading-[1.02] tracking-[-0.03em] text-ink">
          <span className="block sm:whitespace-nowrap">“Leading Through</span>
          <span className="block italic">
            <span className="text-brand-green">Visuals.</span>
            <span className="text-ink">”</span>
          </span>
        </h1>

        <p className="mt-8 max-w-2xl font-sans text-sm font-light leading-[1.5] text-ink sm:mt-10 sm:text-base lg:mt-16 lg:text-[17px]">
          A creative community where visuals aren’t just practised
          <br className="hidden sm:inline" /> they’re lived, challenged, and shared.
        </p>

        {/* Scroll Indicator */}
        <Link
          href="#story"
          aria-label="Scroll to our story"
          className="group relative z-10 mt-10 flex flex-col items-center gap-2.5 sm:mt-12"
        >
          <span className="font-sans text-[11px] font-medium uppercase tracking-[1px] text-ink/70 transition-colors group-hover:text-brand-green">
            Scroll
          </span>
          <span
            aria-hidden="true"
            className="h-10 w-px bg-gradient-to-b from-brand-green to-brand-green-soft opacity-70 transition-opacity group-hover:opacity-100"
          />
        </Link>
      </div>
    </section>
  );
}

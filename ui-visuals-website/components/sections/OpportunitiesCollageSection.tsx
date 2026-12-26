import Image from "next/image";

interface CollageTileProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}

function CollageTile({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 50vw, 25vw",
}: CollageTileProps) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rotate-[5deg] border border-ink/20"
      />
      <div className="relative h-full w-full overflow-hidden bg-[#ebebeb]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>
    </div>
  );
}

export function OpportunitiesCollageSection() {
  return (
    <section className="w-full overflow-hidden bg-surface-light py-12 text-ink md:py-14">
      <div className="mx-auto max-w-[var(--container-canvas)] px-6 md:px-16">
        <h2 className="py-6 text-center font-display-editorial text-3xl font-light leading-[1.15] tracking-[-0.03em] text-ink sm:text-4xl lg:py-10 lg:text-[40px]">
          We stopped waiting for opportunities
          <br className="hidden sm:inline" /> and started{" "}
          <span className="italic text-brand-green">creating them.</span>
        </h2>
      </div>

      {/* Desktop 5-Column Staggered Collage */}
      <div className="mx-auto hidden max-w-[1920px] items-center justify-center gap-8 px-4 lg:flex xl:gap-12">
        {/* Outer Left */}
        <div className="-ml-28 mt-28 shrink-0">
          <CollageTile
            src="/images/collage-left-outer.png"
            alt="Pottery and hands-on craft workshop"
            className="size-[220px] xl:size-[260px]"
            sizes="260px"
          />
        </div>

        {/* Inner Left Stack */}
        <div className="mt-8 flex shrink-0 flex-col gap-10 xl:gap-[52px]">
          <CollageTile
            src="/images/collage-left-top.png"
            alt="Design award presentation"
            className="h-[180px] w-[200px] xl:h-[220px] xl:w-[240px]"
            sizes="240px"
          />
          <CollageTile
            src="/images/collage-left-bottom.png"
            alt="Community gathering and live session"
            className="h-[180px] w-[200px] xl:h-[220px] xl:w-[240px]"
            sizes="240px"
          />
        </div>

        {/* Center Feature Portrait */}
        <div className="mt-16 shrink-0">
          <CollageTile
            src="/images/collage-center.png"
            alt="UI Visuals team at CodeBrisk"
            className="h-[360px] w-[300px] xl:h-[420px] xl:w-[350px]"
            sizes="350px"
          />
        </div>

        {/* Inner Right Stack */}
        <div className="-mt-4 flex shrink-0 flex-col gap-10 xl:gap-[52px]">
          <CollageTile
            src="/images/collage-right-top.png"
            alt="Community outreach group photo"
            className="h-[145px] w-[200px] xl:h-[170px] xl:w-[240px]"
            sizes="240px"
          />
          <CollageTile
            src="/images/collage-right-bottom.png"
            alt="Students showcasing collaborative artwork"
            className="h-[230px] w-[200px] xl:h-[270px] xl:w-[240px]"
            sizes="240px"
          />
        </div>

        {/* Outer Right */}
        <div className="-mr-28 mt-12 shrink-0">
          <CollageTile
            src="/images/collage-right-outer.png"
            alt="Children holding handmade craft frames"
            className="size-[260px] xl:size-[320px]"
            sizes="320px"
          />
        </div>
      </div>

      {/* Mobile / Tablet Responsive Grid */}
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 px-6 pt-4 sm:grid-cols-3 lg:hidden">
        <CollageTile
          src="/images/collage-center.png"
          alt="UI Visuals team at CodeBrisk"
          className="col-span-2 aspect-[450/550] sm:col-span-1"
        />
        <CollageTile
          src="/images/collage-left-top.png"
          alt="Design award presentation"
          className="aspect-square"
        />
        <CollageTile
          src="/images/collage-left-bottom.png"
          alt="Community gathering and live session"
          className="aspect-square"
        />
        <CollageTile
          src="/images/collage-right-top.png"
          alt="Community outreach group photo"
          className="aspect-square"
        />
        <CollageTile
          src="/images/collage-right-bottom.png"
          alt="Students showcasing collaborative artwork"
          className="aspect-square"
        />
        <CollageTile
          src="/images/collage-right-outer.png"
          alt="Children holding handmade craft frames"
          className="aspect-square"
        />
      </div>
    </section>
  );
}

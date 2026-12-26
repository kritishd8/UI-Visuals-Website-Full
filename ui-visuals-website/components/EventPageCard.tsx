import Image from "next/image";
import Link from "next/link";

export interface EventPageCardProps {
  /** Event name, e.g. "360mm Stories" */
  name: string;
  /** Parent initiative + edition tag, e.g. "DesignXplore · Herald DevFest 2024" */
  meta: string;
  /** Short description of the event */
  excerpt: string;
  /** Optional cover image src (falls back to light-green placeholder) */
  imageSrc?: string;
  imageAlt?: string;
  /** Optional href to link the whole card */
  href?: string;
}

export function EventPageCard({
  name,
  meta,
  excerpt,
  imageSrc,
  imageAlt = "",
  href,
}: EventPageCardProps) {
  const inner = (
    <>
      {/* Media */}
      <div className="relative h-[180px] w-full shrink-0 overflow-hidden bg-[#eff8e7]">
        {imageSrc && (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col gap-3 text-ink">
        <h3
          className="font-display-editorial text-xl font-normal leading-normal text-ink"
          style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        >
          {name}
        </h3>
        <p className="font-sans text-xs font-medium leading-normal text-brand-green">
          {meta}
        </p>
        <p className="font-sans text-sm font-normal leading-[1.65] tracking-[0.1px] text-ink/70">
          {excerpt}
        </p>
      </div>
    </>
  );

  const className =
    "flex flex-col gap-5 border border-ink/10 bg-surface-light p-5 transition-shadow hover:shadow-md";

  if (href) {
    return (
      <Link href={href} className={className}>
        {inner}
      </Link>
    );
  }

  return <article className={className}>{inner}</article>;
}

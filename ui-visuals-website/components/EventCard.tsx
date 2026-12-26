import Image from "next/image";

interface EventCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export function EventCard({
  title,
  description,
  imageSrc,
  imageAlt,
}: EventCardProps) {
  return (
    <article className="flex h-full flex-col gap-5 border border-ink/10 bg-surface-light p-5">
      <div className="relative h-[180px] w-full shrink-0 overflow-hidden bg-[#ebebeb]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col gap-2 text-ink">
        <h3 className="font-display-editorial text-xl font-normal leading-[1.25] sm:text-2xl">
          {title}
        </h3>
        <p className="font-sans text-[13px] font-normal leading-[1.6] tracking-[0.01em] text-ink/70">
          {description}
        </p>
      </div>
    </article>
  );
}

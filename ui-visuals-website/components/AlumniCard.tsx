import Image from "next/image";

export interface AlumniCardProps {
  name: string;
  role: string;
  imageSrc?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  className?: string;
}

export function AlumniCard({
  name,
  role,
  imageSrc,
  instagramUrl = "https://instagram.com",
  linkedinUrl = "https://linkedin.com",
  className = "",
}: AlumniCardProps) {
  return (
    <article
      className={`flex h-[360px] flex-col gap-5 border border-white/[0.08] bg-white/[0.02] p-5 ${className}`}
    >
      <div className="relative flex-1 w-[240px] max-w-full overflow-hidden bg-[rgba(100,255,0,0.4)]">
        {imageSrc && (
          <Image
            src={imageSrc}
            alt={name}
            fill
            sizes="240px"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex flex-col gap-2 text-ink-inverse">
        <h2 className="font-sans text-[18px] font-medium leading-normal tracking-[-0.3px]">
          {name}
        </h2>
        <p className="font-sans text-[14px] font-normal leading-normal tracking-[-0.1px] text-ink-inverse/70">
          {role}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-white/[0.08] px-4 py-2.5 font-sans text-sm font-medium leading-none tracking-[0.2px] text-ink-inverse/70 transition-colors hover:border-brand-green hover:text-ink-inverse"
        >
          <Image
            src="/images/icon-instagram.svg"
            alt=""
            width={16}
            height={16}
            aria-hidden="true"
            className="brightness-0 invert"
          />
          Instagram
        </a>

        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-white/[0.08] px-4 py-2.5 font-sans text-sm font-medium leading-none tracking-[0.2px] text-ink-inverse/70 transition-colors hover:border-brand-green hover:text-ink-inverse"
        >
          <Image
            src="/images/icon-linkedin.svg"
            alt=""
            width={16}
            height={16}
            aria-hidden="true"
            className="brightness-0 invert"
          />
          LinkedIn
        </a>
      </div>
    </article>
  );
}

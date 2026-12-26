"use client";

import Image from "next/image";
import { useRef } from "react";
import { FramedPhoto } from "@/components/FramedPhoto";

interface Alum {
  tenure: string;
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
  links: { label: string; href: string }[];
}

const ALUMNI: Alum[] = [
  {
    tenure: "Led UI Visuals · 2025 – 2026",
    name: "Kritish Dhakal",
    role: "Graphics Designer · BigBrackets",
    bio: "Kritish served as a steering leader of UI Visuals from 2025 to 2026, helping shape the community’s direction and strengthen its creative vision. He also served as a community advisor from 2026 to 2027. Today, he is a graphic designer at BigBrackets.",
    imageSrc: "/images/alum-kritish.png",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Behance", href: "https://behance.net" },
    ],
  },
  {
    tenure: "UI Visuals member since 2024 · Designer since 2025",
    name: "Aryamaditya Mathema",
    role: "Graphic Designer · UI Visuals",
    bio: "Aryamaditya joined UI Visuals in 2024 and has worked as a Graphic Designer since 2025. His work focuses on graphic design and UI/UX.",
    imageSrc: "/images/alum-second.png",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/search/results/people/?keywords=Aryamaditya%20Mathema",
      },
    ],
  },
];

export function AlumniSection() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollAlumni = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    carousel.scrollBy({
      left: direction * carousel.clientWidth * 0.6,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="alumni"
      className="flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-surface-dark px-6 py-12 text-ink-inverse md:px-12 md:py-14"
    >
      <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-8 lg:gap-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 pt-4 md:flex-row md:items-end lg:px-8 lg:pt-8">
          <h2 className="font-display-editorial text-3xl font-light leading-[1.2] text-ink-inverse sm:text-4xl lg:text-[40px]">
            They built this community.
            <br />
            Now they&apos;re{" "}
            <span className="italic text-brand-green">
              building the industry.
            </span>
          </h2>
          <div className="flex shrink-0 gap-3" aria-label="Alumni carousel controls">
            <button
              type="button"
              onClick={() => scrollAlumni(-1)}
              aria-label="Previous alumnus"
              className="grid size-11 place-items-center border border-white/20 text-xl text-white/70 transition-colors hover:border-brand-green hover:text-white"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollAlumni(1)}
              aria-label="Next alumnus"
              className="grid size-11 place-items-center border border-white/20 text-xl text-white/70 transition-colors hover:border-brand-green hover:text-white"
            >
              →
            </button>
          </div>
        </div>

        {/* Alumni Spotlight Cards */}
        <div
          ref={carouselRef}
          onWheel={(event) => {
            if (!event.shiftKey) return;
            event.preventDefault();
            event.currentTarget.scrollLeft += event.deltaY;
          }}
          className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto py-4 xl:gap-8"
        >
          {ALUMNI.map((alum, idx) => (
            <article
              key={`${alum.name}-${idx}`}
              className="flex min-w-0 flex-[0_0_86%] snap-start flex-col items-start gap-6 border border-white/10 bg-white/[0.02] p-5 sm:p-7 lg:flex-row lg:items-stretch lg:gap-8 lg:flex-[0_0_60%]"
            >
              <FramedPhoto
                src={alum.imageSrc}
                alt={alum.name}
                aspectClassName="aspect-square lg:h-full lg:aspect-auto"
                containerClassName="max-w-[320px] shrink-0 self-stretch lg:w-[320px]"
                tiltClassName="rotate-[5deg]"
                sizes="(max-width: 1024px) 100vw, 368px"
              />

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 leading-[1.3]">
                  <h3 className="font-display-editorial text-2xl font-extralight text-ink-inverse sm:text-[30px]">
                    {alum.name}
                  </h3>
                  <p className="font-sans text-sm font-medium tracking-[-0.2px] text-brand-green sm:text-[15px]">
                    {alum.role}
                  </p>
                  <p className="font-sans text-xs font-semibold tracking-[-0.24px] text-white/35">
                    {alum.tenure}
                  </p>
                </div>

                <p className="font-sans text-sm font-normal leading-[1.65] tracking-[0.1px] text-white/45 sm:text-[15px]">
                  {alum.bio}
                </p>

                <div className="flex items-center gap-3">
                  {alum.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      title={link.label}
                      className="group grid size-8 place-items-center text-white/60 transition-colors hover:text-white"
                    >
                      {link.label === "Behance" ? (
                        <span aria-hidden="true" className="font-sans text-[14px] font-bold tracking-[-0.1em] text-white/60 transition-colors group-hover:text-white">
                          Bē
                        </span>
                      ) : (
                        <Image
                          src={`/images/icon-${link.label.toLowerCase()}.svg`}
                          alt=""
                          aria-hidden="true"
                          width={18}
                          height={18}
                          className="brightness-0 invert opacity-60 group-hover:opacity-100"
                        />
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

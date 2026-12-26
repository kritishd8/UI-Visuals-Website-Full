"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

interface FramedPhotoProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  containerClassName?: string;
  tiltClassName?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
}

export function FramedPhoto({
  src,
  alt,
  aspectClassName = "aspect-square",
  containerClassName = "",
  tiltClassName = "rotate-[5deg]",
  imageClassName = "object-cover",
  sizes = "(max-width: 1024px) 100vw, 45vw",
  priority = false,
}: FramedPhotoProps) {
  const stackRef = useRef<HTMLDivElement>(null);
  const rotationMatch = tiltClassName.match(/(-?)rotate-\[(-?[\d.]+)deg\]/);
  const rotation = rotationMatch
    ? Number(rotationMatch[2]) * (rotationMatch[1] ? -1 : 1)
    : 0;
  const frameShapeClassName = tiltClassName
    .replace(/-?rotate-\[-?[\d.]+deg\]/, "")
    .trim();

  useEffect(() => {
    const stack = stackRef.current;
    const photo = stack?.querySelector<HTMLElement>("[data-photo-image]");
    const accent = stack?.querySelector<HTMLElement>("[data-photo-accent]");
    if (!stack || !photo || !accent) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    let photoAnimation: Animation | undefined;
    let accentAnimation: Animation | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();

        photoAnimation = photo.animate(
          [
            { transform: "translateY(7px) rotate(2.5deg) scale(0.975)" },
            { transform: "translateY(0) rotate(0deg) scale(1)" },
          ],
          {
            duration: 1050,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "both",
          },
        );
        accentAnimation = accent.animate(
          [
            { rotate: "0deg", translate: "0px 7px", scale: "0.975" },
            {
              rotate: `${rotation}deg`,
              translate: "0px 0px",
              scale: "1",
            },
          ],
          {
            duration: 1050,
            delay: 60,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "both",
          },
        );
      },
      { threshold: 0.16, rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(stack);

    return () => {
      observer.disconnect();
      photoAnimation?.cancel();
      accentAnimation?.cancel();
    };
  }, [rotation]);

  return (
    <div
      ref={stackRef}
      data-scroll-parallax
      data-photo-stack
      className={`relative w-full p-4 sm:p-6 ${containerClassName}`}
    >
      {/* Tilted green accent frame behind photo */}
      <div
        data-photo-accent
        data-photo-rotation={rotation}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-4 sm:inset-6 border border-brand-green/80 ${frameShapeClassName}`}
      />

      {/* Main bordered photo container */}
      <div
        data-photo-image
        className={`relative w-full overflow-hidden border border-brand-green bg-[#ebebeb] ${aspectClassName}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={imageClassName}
        />
      </div>
    </div>
  );
}

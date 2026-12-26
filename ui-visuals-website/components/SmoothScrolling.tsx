"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import Snap from "lenis/snap";

export function SmoothScrolling() {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.085,
      smoothWheel: true,
    });
    const handleProgrammaticScroll = (event: Event) => {
      const { top } = (event as CustomEvent<{ top: number }>).detail;
      lenis.scrollTo(top, {
        duration: 0.9,
        easing: (progress) =>
          progress < 0.5
            ? 4 * progress ** 3
            : 1 - Math.pow(-2 * progress + 2, 3) / 2,
      });
    };
    window.addEventListener("ui-visuals:scroll-to", handleProgrammaticScroll);
    const snap = new Snap(lenis, {
      type: "proximity",
      distanceThreshold: "18%",
      debounce: 260,
      duration: 1.25,
      easing: (progress) =>
        progress < 0.5
          ? 4 * progress ** 3
          : 1 - Math.pow(-2 * progress + 2, 3) / 2,
    });

    snap.addElements(
      Array.from(document.querySelectorAll<HTMLElement>("main > section")),
      { align: "start" },
    );

    return () => {
      window.removeEventListener("ui-visuals:scroll-to", handleProgrammaticScroll);
      snap.destroy();
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}

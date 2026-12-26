"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL_SELECTOR =
  "h1, h2, h3, p, blockquote, article, button, a, img, [data-scroll-parallax]";
const ROW_TOLERANCE = 72;
const REVEAL_STEP = 0.07;

interface RevealGroup {
  section: Element;
  top: number;
  elements: HTMLElement[];
  revealed: boolean;
}

export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const main = document.querySelector("main");
    if (!main) return;

    const observed = new WeakSet<Element>();
    const groups: RevealGroup[] = [];
    const groupForElement = new WeakMap<Element, RevealGroup>();
    const animations = new Map<Element, Animation>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const group = groupForElement.get(entry.target);
          if (!group || group.revealed) return;

          group.revealed = true;
          group.elements.forEach((element) => {
            observer.unobserve(element);
            animations.get(element)?.play();
          });
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -4% 0px" },
    );

    const observeUnseen = () => {
      const candidates = Array.from(
        main.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
      ).filter((element) => {
        if (
          observed.has(element) ||
          element.closest("[data-motion-hero]") ||
          element.closest("[aria-label='Steering members']") ||
          (element.closest("article") && element.tagName !== "ARTICLE") ||
          (element.tagName === "IMG" &&
            (element.closest("article") || element.closest("[data-scroll-parallax]")))
        ) {
          return false;
        }

        return true;
      });

      candidates.forEach((element) => {
        observed.add(element);
        const section = element.closest("section") ?? main;
        const top = element.getBoundingClientRect().top;
        let group = groups.find(
          (candidate) =>
            !candidate.revealed &&
            candidate.section === section &&
            candidate.elements.length < 5 &&
            Math.abs(candidate.top - top) <= ROW_TOLERANCE,
        );

        if (!group) {
          group = { section, top, elements: [], revealed: false };
          groups.push(group);
        }

        group.elements.push(element);
        groupForElement.set(element, group);
        const delay = (group.elements.length - 1) * REVEAL_STEP;

        // Paused WAAPI effects hold the hidden frame without mutating the
        // server-rendered style attribute that React hydrates.
        const animation = element.animate(
          [
            { opacity: 0, transform: "translateY(18px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 780,
            delay: delay * 1000,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "both",
          },
        );
        animation.pause();
        animations.set(element, animation);

        observer.observe(element);
      });
    };

    observeUnseen();
    const mutations = new MutationObserver(observeUnseen);
    mutations.observe(main, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}

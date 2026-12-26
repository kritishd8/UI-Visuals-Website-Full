"use client";

import { useEffect, useRef, useState } from "react";
import { FramedPhoto } from "@/components/FramedPhoto";

interface MilestoneItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const MILESTONES: MilestoneItem[] = [
  {
    id: "community-of-the-year-2023",
    title: "— Community of the Year, 2023",
    description:
      "Recognised as the standout student community at Herald College Kathmandu, a testament to years of consistent creative work and genuine, lasting impact on campus life.",
    imageSrc: "/images/milestone-2023.png",
    imageAlt:
      "UI Visuals receiving Community of the Year 2023 at Herald DevFest",
  },
  {
    id: "unofficial-world-record-2022",
    title: "— Unofficial World Record, 2022",
    description:
      "Set an unofficial world record by hosting a creative hackathon at high altitude, proving that constraints and ambition can turn a bold student idea into an unforgettable milestone.",
    imageSrc: "/images/hero-bg.png",
    imageAlt:
      "UI Visuals members at the 2022 high-altitude hackathon milestone",
  },
  {
    id: "winning-idea-2021",
    title: "— Winning Idea, 2021",
    description:
      "Awarded Winning Idea for pitching a fresh, design-led community initiative — laying the groundwork for the workshops, competitions, and festivals UI Visuals became known for.",
    imageSrc: "/images/collage-center.png",
    imageAlt: "UI Visuals community members celebrating the 2021 Winning Idea",
  },
];

export function MilestonesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const pendingClickIndexRef = useRef<number | null>(null);
  const activeMilestone = MILESTONES[activeIndex];

  const selectMilestone = (index: number) => {
    setActiveIndex(index);

    if (!window.matchMedia("(min-width: 1024px)").matches) {
      return;
    }

    const track = scrollTrackRef.current;
    if (!track) return;

    const trackStart = track.getBoundingClientRect().top + window.scrollY;
    const target = trackStart + index * window.innerHeight;
    if (Math.abs(target - window.scrollY) < 4) {
      pendingClickIndexRef.current = null;
      return;
    }
    pendingClickIndexRef.current = index;
    window.dispatchEvent(
      new CustomEvent("ui-visuals:scroll-to", {
        detail: { top: target },
      }),
    );
  };

  useEffect(() => {
    const updateActiveMilestone = () => {
      if (!window.matchMedia("(min-width: 1024px)").matches) return;

      const track = scrollTrackRef.current;
      if (!track) return;

      const trackTop = track.getBoundingClientRect().top;
      const stepsFromStart = Math.max(
        0,
        Math.floor(-trackTop / window.innerHeight),
      );
      const nextIndex = Math.min(MILESTONES.length - 1, stepsFromStart);

      if (pendingClickIndexRef.current !== null) {
        if (pendingClickIndexRef.current === nextIndex) {
          pendingClickIndexRef.current = null;
        } else {
          return;
        }
      }

      setActiveIndex((currentIndex) =>
        currentIndex === nextIndex ? currentIndex : nextIndex,
      );
    };
    const resumeScrollDrivenSelection = () => {
      pendingClickIndexRef.current = null;
    };

    updateActiveMilestone();
    window.addEventListener("wheel", resumeScrollDrivenSelection, {
      passive: true,
    });
    window.addEventListener("touchstart", resumeScrollDrivenSelection, {
      passive: true,
    });
    window.addEventListener("scroll", updateActiveMilestone, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveMilestone);

    return () => {
      window.removeEventListener("wheel", resumeScrollDrivenSelection);
      window.removeEventListener("touchstart", resumeScrollDrivenSelection);
      window.removeEventListener("scroll", updateActiveMilestone);
      window.removeEventListener("resize", updateActiveMilestone);
    };
  }, []);

  return (
    <div ref={scrollTrackRef} className="relative lg:h-[400svh]">
      <section
        id="milestones"
        className="relative w-full bg-surface-light px-6 py-12 text-ink md:px-12 md:py-14 lg:sticky lg:top-0 lg:flex lg:h-svh lg:min-h-[680px] lg:flex-col lg:justify-center lg:overflow-hidden"
      >
        <div className="mx-auto flex w-full max-w-[var(--container-canvas)] flex-col gap-8 lg:gap-10">
        {/* Top-Right Editorial Callout */}
        <div className="ml-auto max-w-2xl pt-4 lg:pr-8 lg:pt-8">
          <h2 className="text-right font-display-editorial text-xl font-light leading-[1.3] text-ink sm:text-2xl lg:text-[32px] xl:text-[clamp(38px,2.2vw,48px)]">
            Initiatives like these and many more over the years, didn&apos;t go
            unnoticed. They earned us recognition that felt less like a prize
            and{" "}
            <span className="italic text-brand-green">more like a mirror.</span>
          </h2>
        </div>

        {/* Interactive Milestones List + Framed Photo */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col gap-7 px-0 py-4 lg:col-span-6 lg:gap-9 lg:py-8 lg:pl-8">
              {MILESTONES.map((milestone, index) => {
                const isActive = index === activeIndex;

                return (
                  <div key={milestone.id} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => selectMilestone(index)}
                      className={`cursor-pointer text-left font-sans transition-all duration-300 ${
                        isActive
                          ? "whitespace-nowrap text-xl font-medium leading-[1.25] text-ink sm:text-2xl xl:text-[clamp(36px,2.2vw,46px)]"
                          : "text-base font-normal leading-[1.5] text-ink/30 hover:text-ink/60 sm:text-lg xl:text-[18px]"
                      }`}
                    >
                      {milestone.title}
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isActive
                          ? "mt-6 grid-rows-[1fr] opacity-100"
                          : "mt-0 grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pl-5 font-sans text-sm font-normal leading-[1.7] text-ink/70 sm:pl-7 sm:text-base xl:text-[16px]">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="px-0 py-4 lg:col-span-6 lg:py-8">
              <FramedPhoto
                key={activeMilestone.id}
                src={activeMilestone.imageSrc}
                alt={activeMilestone.imageAlt}
                aspectClassName="aspect-[835/480]"
                tiltClassName="rotate-[5deg]"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

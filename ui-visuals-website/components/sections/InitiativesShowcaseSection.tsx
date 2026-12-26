import Image from "next/image";
import { EventCard } from "@/components/EventCard";

const DESIGNXPLORE_EVENTS = [
  {
    title: "360mm Stories",
    imageSrc: "/images/event-360mm.png",
    imageAlt: "Students presenting at 360mm Stories challenge",
    description:
      "The 360MM Stories challenge took students on a journey of discovery and visual storytelling. Participating teams from different colleges were assigned the same location with the task of uncovering hidden spots and showcasing them through a series of 5–7 photos and a 2–3 minute video. The aim was to explore unseen perspectives and share their narrative in a compelling visual format. This challenge encouraged collaboration, urban exploration, and a deep dive into the art of photography and videography.",
  },
  {
    title: "PixelPurse",
    imageSrc: "/images/event-pixelpurse.png",
    imageAlt: "PixelPurse UI/UX design challenge presentation",
    description:
      "PixelPurse was a UI/UX design challenge focused on financial empowerment through technology. Teams were asked to prototype an application that could help users manage income and expenses in engaging and educational ways. The goal was to create functional and visually appealing digital tools that addressed community financial challenges. The event combined creativity with practical impact, giving participants a taste of real-world design problem-solving.",
  },
  {
    title: "NewBasic",
    imageSrc: "/images/event-newbasic.png",
    imageAlt: "NewBasic product design showcase",
    description:
      "NewBasic allowed participants to let their imagination run wild by designing a product of their choice. The submissions ranged from modified everyday items to entirely new inventions, presented either as digital prototypes or physical products. The core criteria for judging were creativity, sustainability, and uniqueness. This sub-event was a playground for innovation and a spotlight for visionary ideas that could impact daily lives.",
  },
] as const;

export function InitiativesShowcaseSection() {
  return (
    <section
      id="initiatives"
      className="w-full bg-surface-light px-6 py-12 text-ink md:px-12 md:py-14"
    >
      <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-8 lg:gap-10">
        {/* Top-Left Editorial Callout */}
        <div className="max-w-3xl pt-4 lg:px-8 lg:pt-8">
          <h2 className="font-display-editorial text-2xl font-light leading-[1.3] text-ink sm:text-3xl lg:text-[28px]">
            Winning Community of the Year
            <br />
            didn&apos;t just feel good.
            <br />
            <span className="italic text-brand-green">We put it to work.</span>
          </h2>
        </div>

        {/* Right-Aligned Intro Copy */}
        <div className="flex w-full justify-end lg:px-8">
          <p className="max-w-[560px] text-right font-sans text-sm font-normal leading-[1.65] text-ink/70 sm:text-[15px] lg:text-[15px]">
            Winning Community of the Year came with prize money. The community
            put it toward something worthy of it.{" "}
            <span className="italic text-brand-green">DesignXplore</span>, a
            week-long creative competition organised as part of Herald DevFest
            2024, and itself the Winning Idea of DevFest 2023.
          </p>
        </div>

        {/* 3-Column Event Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {DESIGNXPLORE_EVENTS.map((event) => (
            <EventCard
              key={event.title}
              title={event.title}
              description={event.description}
              imageSrc={event.imageSrc}
              imageAlt={event.imageAlt}
            />
          ))}
        </div>

        {/* Bottom Featured Banner Card: कलाक्रम */}
        <article className="grid grid-cols-1 items-center gap-6 border border-ink/10 bg-surface-light p-5 sm:p-6 lg:grid-cols-2 lg:gap-10">
          <div className="relative h-[240px] w-full overflow-hidden bg-[#ebebeb] sm:h-[300px] lg:h-[340px]">
            <Image
              src="/images/event-kalakram.png"
              alt="कलाक्रम closing ceremony with live musical performance"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-4 text-ink">
            <h3 className="font-display-editorial text-xl font-normal leading-[1.25] sm:text-2xl">
              कलाक्रम
            </h3>
            <p className="max-w-[554px] font-sans text-[13px] font-normal leading-[1.6] tracking-[0.01em] text-ink/70">
              The closing ceremony, कलाक्रम, was a vibrant conclusion to the
              DesignXplore journey. Featuring live musical performances by the
              band “Kutumba” and filled with celebration, it welcomed all
              participants, college representatives, and the academic
              community. Winners of each sub-event were honored with medals and
              certificates, while the grand winning college team received a
              framed certificate, a trophy, and a cash prize. The atmosphere was
              electric with excitement and recognition for the creative
              achievements of all participants.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

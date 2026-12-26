"use client";

import Link from "next/link";
import { useState } from "react";
import { EventPageCard } from "@/components/EventPageCard";
import type { EventCategory, EventItem } from "@/lib/api";

const FILTER_PILLS: ("All events" | EventCategory)[] = [
  "All events",
  "Competitions",
  "Workshops",
  "Ceremonies",
];

interface EventsDirectoryProps {
  featuredEvent: EventItem | null;
  events: EventItem[];
}

export function EventsDirectory({
  featuredEvent,
  events,
}: EventsDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<
    "All events" | EventCategory
  >("All events");

  const visibleEvents =
    activeFilter === "All events"
      ? events
      : events.filter((event) => event.category === activeFilter);

  return (
    <>
      {/* Filter Pills */}
      <section className="w-full border-b border-ink/10 bg-surface-light px-6 py-8 md:px-16">
        <div
          role="tablist"
          aria-label="Filter events by category"
          className="mx-auto flex max-w-[var(--container-canvas)] flex-wrap gap-2"
        >
          {FILTER_PILLS.map((pill) => {
            const isActive = activeFilter === pill;
            return (
              <button
                key={pill}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(pill)}
                className={`cursor-pointer rounded-full border px-[18px] py-[9px] font-sans text-[14px] font-medium tracking-[0.28px] transition-colors ${
                  isActive
                    ? "border-transparent bg-ink text-white"
                    : "border-ink/10 bg-surface-light text-ink/70 hover:border-brand-green hover:text-brand-green"
                }`}
              >
                {pill}
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Event Banner */}
      {featuredEvent && (
        <Link
          href={`/events/${featuredEvent.id}`}
          className="block w-full bg-surface-dark px-6 py-14 transition-opacity hover:opacity-95 md:px-16"
        >
          <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-4">
            <p className="font-sans text-[13px] font-medium tracking-[1.04px] text-brand-green">
              {featuredEvent.meta}
            </p>
            <h2
              className="font-display-editorial text-[32px] font-light leading-normal text-ink-inverse"
              style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
            >
              {featuredEvent.name}
            </h2>
            <p className="max-w-[560px] font-sans text-[16px] font-normal leading-[1.7] text-ink-inverse/65">
              {featuredEvent.excerpt}
            </p>
          </div>
        </Link>
      )}

      {/* Events Grid */}
      <section className="w-full bg-surface-light px-6 pb-8 pt-16 md:px-16">
        <div className="mx-auto max-w-[var(--container-canvas)]">
          {visibleEvents.length === 0 ? (
            <p className="font-sans text-[16px] text-ink/60">
              No events found in this category yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {visibleEvents.map((event) => (
                <EventPageCard
                  key={event.id}
                  name={event.name}
                  meta={event.meta}
                  excerpt={event.excerpt}
                  imageSrc={event.imageSrc}
                  imageAlt={event.name}
                  href={`/events/${event.id}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

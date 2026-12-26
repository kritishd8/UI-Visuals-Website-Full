import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EventsDirectory } from "@/components/events/EventsDirectory";
import { fetchEvents } from "@/lib/data";

export const metadata: Metadata = {
  title: "Events — UI Visuals",
  description:
    "Hackathons, competitions, ceremonies and everything DesignXplore has grown into. Every event UI Visuals has run, in one place.",
};

async function EventsList() {
  const allEvents = await fetchEvents();
  const featuredEvent = allEvents.find((event) => event.isFeatured) ?? null;
  const directoryEvents = allEvents.filter((event) => !event.isFeatured);

  return (
    <EventsDirectory featuredEvent={featuredEvent} events={directoryEvents} />
  );
}

function EventsListFallback() {
  return (
    <section className="w-full bg-surface-light px-6 py-16 md:px-16">
      <div className="mx-auto grid max-w-[var(--container-canvas)] grid-cols-1 gap-8 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-[420px] animate-pulse border border-ink/10 bg-surface-light p-8"
          >
            <div className="h-[240px] w-full bg-[#eff8e7]" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function EventsPage() {
  return (
    <div className="w-full bg-surface-light">
      {/* Hero */}
      <section className="w-full border-b border-ink/10 bg-surface-light px-6 pb-12 pt-[calc(var(--nav-height)+2.5rem)] md:px-12">
        <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="font-sans text-[14px] font-normal tracking-[0.28px] text-ink/50"
          >
            <Link href="/" className="transition-colors hover:text-brand-green">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link
              href="/#initiatives"
              className="transition-colors hover:text-brand-green"
            >
              Initiatives
            </Link>
            <span className="mx-2">/</span>
            <span>Events</span>
          </nav>

          {/* Hero row */}
          <div className="flex flex-col items-end gap-8 overflow-hidden lg:flex-row">
            {/* Headline */}
            <div className="min-w-0 flex-1">
              <h1
                className="font-display-editorial text-3xl font-light leading-[1.2] text-ink sm:text-4xl lg:text-[40px]"
                style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
              >
                Where the community
                <br />
                <span className="italic text-brand-green">
                  shows up and shows off.
                </span>
              </h1>
            </div>

            {/* Subtext */}
            <p className="w-full shrink-0 font-sans text-[15px] font-normal leading-[1.7] tracking-[0.1px] text-ink/70 lg:w-[400px]">
              Hackathons, competitions, ceremonies and everything DesignXplore
              has grown into. Every event UI Visuals has run, in one place.
            </p>
          </div>
        </div>
      </section>

      <Suspense fallback={<EventsListFallback />}>
        <EventsList />
      </Suspense>
    </div>
  );
}

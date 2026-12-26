import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { fetchEventById, fetchEvents } from "@/lib/data";

export async function generateStaticParams() {
  const events = await fetchEvents();
  return events.map((event) => ({ id: event.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/events/[id]">): Promise<Metadata> {
  const { id } = await params;
  const event = await fetchEventById(id);

  if (!event) {
    return {
      title: "Event Not Found — UI Visuals",
    };
  }

  return {
    title: `${event.name} — UI Visuals`,
    description: event.excerpt,
  };
}

async function EventDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await fetchEventById(id);

  if (!event) {
    notFound();
  }

  return (
    <article className="w-full bg-surface-light text-ink">
      {/* Event Header */}
      <header className="w-full bg-surface-light px-6 pt-[calc(var(--nav-height)+2.5rem)] pb-10 md:px-12">
        <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-6">
          <nav
            aria-label="Breadcrumb"
            className="font-sans text-[14px] font-normal tracking-[0.28px] text-ink/50"
          >
            <Link href="/" className="transition-colors hover:text-brand-green">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link
              href="/events"
              className="transition-colors hover:text-brand-green"
            >
              Events
            </Link>
            <span className="mx-2">/</span>
            <span>{event.breadcrumbLabel}</span>
          </nav>

          <h1 className="font-display-editorial text-3xl font-light leading-[1.2] tracking-[-0.01em] text-ink sm:text-4xl lg:text-[40px]">
            {event.titlePrefix}
            {event.titleHighlight && (
              <>
                <br />
                <span className="italic text-brand-green">
                  {event.titleHighlight}
                </span>
              </>
            )}
          </h1>

          <div className="flex flex-wrap items-center gap-4 font-sans text-[15px] font-normal text-ink/50">
            {event.metaItems.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-4">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="size-[3px] rounded-full bg-ink/40"
                  />
                )}
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Hero Media */}
      <div className="w-full px-6 py-6 md:px-12">
        <div className="relative mx-auto h-[260px] w-full max-w-[760px] overflow-hidden bg-brand-green-soft sm:h-[360px] lg:h-[440px]">
          {event.imageSrc && (
            <Image
              src={event.imageSrc}
              alt={event.name}
              fill
              sizes="(max-width: 768px) 100vw, 760px"
              className="object-cover"
            />
          )}
        </div>
      </div>

      {/* Stats Strip */}
      <section
        aria-label="Event summary"
        className="w-full border-b border-ink/10 bg-surface-light px-6 md:px-12"
      >
        <div className="mx-auto grid max-w-[760px] grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center">
          {event.stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-1.5 py-6 sm:py-8 ${
                index === 0
                  ? "pr-6 sm:pr-8"
                  : "border-ink/10 pl-6 sm:border-l sm:px-8"
              } ${index >= 2 ? "border-t border-ink/10 sm:border-t-0" : ""} ${
                index === 2 ? "pl-0 sm:pl-8" : ""
              }`}
            >
              <span className="font-sans text-[12px] font-semibold tracking-[0.72px] text-ink/40 uppercase">
                {stat.label}
              </span>
              <span className="font-display-editorial text-xl font-light leading-normal text-ink">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Overview & Sub-events Reading Column */}
      <div className="w-full px-6 pt-12 pb-8 md:px-12">
        <div className="mx-auto flex max-w-[760px] flex-col gap-6">
          <h2 className="font-display-editorial text-xl font-light leading-[1.3] text-ink sm:text-2xl">
            Overview
          </h2>
          <p className="font-sans text-[15px] font-normal leading-[1.75] tracking-[-0.1px] text-ink/80">
            {event.overview}
          </p>

          <h2 className="pt-2 font-display-editorial text-xl font-light leading-[1.3] text-ink sm:text-2xl">
            {event.highlightsHeading}
          </h2>

          <ol className="flex w-full flex-col gap-7">
            {event.highlights.map((item) => (
              <li key={item.number} className="flex items-start gap-5">
                <span className="w-5 shrink-0 py-0.5 font-sans text-[15px] font-semibold text-brand-green">
                  {item.number}
                </span>
                <div className="flex flex-1 flex-col gap-1.5">
                  <p
                    className={
                      item.editorialTitle
                        ? "font-display-editorial text-lg font-normal leading-normal text-ink"
                        : "font-sans text-base font-medium leading-normal text-ink"
                    }
                  >
                    {item.title}
                  </p>
                  <p className="font-sans text-[15px] font-normal leading-[1.65] text-ink/70">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Article Footer: Tags & Back Link */}
      <footer className="w-full border-t border-ink/10 px-6 pt-8 pb-16 md:px-16">
        <div className="mx-auto flex max-w-[760px] flex-col items-start justify-between gap-6 pt-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {event.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-ink/10 px-[14px] py-[7px] font-sans text-[13px] font-medium tracking-[0.26px] text-ink/70"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            href="/events"
            className="inline-flex items-center justify-center border-[1.6px] border-white/10 bg-brand-green px-[25.6px] py-[12.8px] font-sans text-[15px] font-medium tracking-[0.3px] text-ink-inverse transition-opacity hover:opacity-90"
          >
            ← Back to all events
          </Link>
        </div>
      </footer>
    </article>
  );
}

export default function EventDetailPage({
  params,
}: PageProps<"/events/[id]">) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-surface-light px-6 pt-[calc(var(--nav-height)+4rem)] pb-16 md:px-16" />
      }
    >
      <EventDetailContent params={params} />
    </Suspense>
  );
}

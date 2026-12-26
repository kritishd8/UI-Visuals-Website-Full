import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AlumniCard } from "@/components/AlumniCard";
import { fetchAlumni } from "@/lib/data";

export const metadata: Metadata = {
  title: "Alumni — UI Visuals",
  description:
    "Every graduate of UI Visuals, wherever they've landed. Reach out on LinkedIn or Instagram if you'd like to connect.",
};

async function AlumniGrid() {
  const alumni = await fetchAlumni();

  return (
    <div className="mx-auto grid max-w-[var(--container-canvas)] grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
      {alumni.map((alum) => (
        <AlumniCard
          key={alum._id ?? alum.id}
          name={alum.name}
          role={alum.role}
          imageSrc={alum.imageSrc}
          instagramUrl={alum.instagramUrl}
          linkedinUrl={alum.linkedinUrl}
        />
      ))}
    </div>
  );
}

function AlumniGridFallback() {
  return (
    <div className="mx-auto grid max-w-[var(--container-canvas)] grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-[443px] animate-pulse border border-white/[0.08] bg-white/[0.02] p-6"
        />
      ))}
    </div>
  );
}

export default function AlumniPage() {
  return (
    <div className="w-full bg-surface-dark text-ink-inverse">
      {/* Alumni Hero */}
      <section className="w-full bg-surface-dark px-6 pt-[calc(var(--nav-height)+2.5rem)] pb-12 md:px-12">
        <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-6">
          <nav
            aria-label="Breadcrumb"
            className="font-sans text-[14px] font-normal tracking-[0.28px] text-white/50"
          >
            <Link href="/" className="transition-colors hover:text-brand-green">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link
              href="/#people"
              className="transition-colors hover:text-brand-green"
            >
              People
            </Link>
            <span className="mx-2">/</span>
            <span>Alumni</span>
          </nav>

          <h1 className="font-display-editorial text-3xl font-light leading-[1.2] text-ink-inverse sm:text-4xl lg:text-[40px]">
            They built this community.
            <br />
            Now they&apos;re{" "}
            <span className="italic text-brand-green">
              building the industry.
            </span>
          </h1>

          <p className="max-w-[560px] font-sans text-[15px] font-normal leading-[1.7] text-white/60">
            Every graduate of UI Visuals, wherever they&apos;ve landed. Reach
            out on LinkedIn or Instagram if you&apos;d like to connect.
          </p>
        </div>
      </section>

      {/* Alumni 3-Column Grid */}
      <section className="w-full bg-surface-dark px-6 py-12 md:px-12">
        <Suspense fallback={<AlumniGridFallback />}>
          <AlumniGrid />
        </Suspense>
      </section>
    </div>
  );
}

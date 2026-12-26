import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BlogsDirectory } from "@/components/blogs/BlogsDirectory";
import { fetchBlogs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog — UI Visuals",
  description:
    "Initiatives, events, projects and everything in between — the honest, unpolished record of what UI Visuals has been up to.",
};

async function BlogsList() {
  const posts = await fetchBlogs();
  return <BlogsDirectory posts={posts} />;
}

function BlogsListFallback() {
  return (
    <section className="w-full bg-surface-light px-6 py-16 md:px-16">
      <div className="mx-auto grid max-w-[var(--container-canvas)] grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-[380px] animate-pulse border border-ink/10 bg-surface-light p-5"
          >
            <div className="h-[160px] w-full bg-brand-green-soft" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function BlogsPage() {
  return (
    <div className="w-full bg-surface-light text-ink">
      {/* Blog Hero */}
      <section className="w-full border-b border-ink/10 bg-surface-light px-6 pt-[calc(var(--nav-height)+2.5rem)] pb-12 md:px-12">
        <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-8">
          <nav
            aria-label="Breadcrumb"
            className="font-sans text-[14px] font-normal tracking-[0.28px] text-ink/50"
          >
            <Link href="/" className="transition-colors hover:text-brand-green">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>Blog</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-10">
            <h1 className="font-display-editorial text-3xl font-light leading-[1.2] tracking-[-0.01em] text-ink sm:text-4xl lg:text-[40px]">
              Stories, written
              <br />
              <span className="italic text-brand-green">as we build them.</span>
            </h1>

            <p className="max-w-[420px] font-sans text-[15px] font-normal leading-[1.7] tracking-[-0.1px] text-ink/70">
              Initiatives, events, projects and everything in between the
              honest, unpolished record of what UI Visuals has been up to. New
              posts roughly every two weeks.
            </p>
          </div>
        </div>
      </section>

      <Suspense fallback={<BlogsListFallback />}>
        <BlogsList />
      </Suspense>
    </div>
  );
}

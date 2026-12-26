import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { BlogBlock } from "@/lib/api";
import { fetchBlogById, fetchBlogs } from "@/lib/data";

export async function generateStaticParams() {
  const posts = await fetchBlogs();
  return posts.map((post) => ({ id: post.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[id]">): Promise<Metadata> {
  const { id } = await params;
  const post = await fetchBlogById(id);

  if (!post) {
    return {
      title: "Post Not Found — UI Visuals",
    };
  }

  return {
    title: `${post.cardTitle} — UI Visuals`,
    description: post.excerpt,
  };
}

function renderArticleBlock(block: BlogBlock, index: number) {
  switch (block.type) {
    case "heading":
      return (
        <h2
          key={index}
          className="font-display-editorial text-xl font-light leading-[1.3] text-ink sm:text-2xl"
        >
          {block.text}
        </h2>
      );
    case "quote":
      return (
        <blockquote
          key={index}
          className="border-l-2 border-brand-green py-1 pl-5 font-display-editorial text-lg font-light italic leading-[1.4] text-ink/85 sm:text-xl"
        >
          {block.text}
        </blockquote>
      );
    case "numberedList":
      return (
        <ol key={index} className="flex w-full flex-col gap-4">
          {block.items.map((item) => (
            <li key={item.number} className="flex items-start gap-5">
              <span className="w-5 shrink-0 py-0.5 font-sans text-[15px] font-semibold text-brand-green">
                {item.number}
              </span>
              <div className="flex flex-1 flex-col gap-1">
        <p className="font-sans text-[15px] font-medium text-ink">
                  {item.title}
                </p>
                <p className="font-sans text-[15px] font-normal leading-[1.6] text-ink/70">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "paragraph":
    default:
      return (
        <p
          key={index}
          className="font-sans text-[15px] font-normal leading-[1.75] tracking-[-0.1px] text-ink/80"
        >
          {block.text}
        </p>
      );
  }
}

async function BlogDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await fetchBlogById(id);

  if (!post) {
    notFound();
  }

  return (
    <article className="w-full bg-surface-light text-ink">
      {/* Article Header */}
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
              href="/blogs"
              className="transition-colors hover:text-brand-green"
            >
              Blog
            </Link>
            <span className="mx-2">/</span>
            <span>{post.breadcrumbLabel}</span>
          </nav>

          <h1 className="font-display-editorial text-3xl font-light leading-[1.2] tracking-[-0.01em] text-ink sm:text-4xl lg:text-[40px]">
            {post.titlePrefix}
            {post.titleHighlight && (
              <>
                <br />
                <span className="italic text-brand-green">
                  {post.titleHighlight}
                </span>
              </>
            )}
          </h1>

          <div className="flex flex-wrap items-center gap-4 font-sans text-[15px] font-normal text-ink/50">
            <time>{post.date}</time>
            <span
              aria-hidden="true"
              className="size-[3px] rounded-full bg-ink/40"
            />
            <span>{post.readTime}</span>
            <span
              aria-hidden="true"
              className="size-[3px] rounded-full bg-ink/40"
            />
            <span>{post.author}</span>
          </div>
        </div>
      </header>

      {/* Hero Media */}
      <div className="w-full px-6 py-6 md:px-12">
        <div className="relative mx-auto h-[260px] w-full max-w-[760px] overflow-hidden bg-brand-green-soft sm:h-[360px] lg:h-[440px]">
          {post.imageSrc && (
            <Image
              src={post.imageSrc}
              alt={post.cardTitle}
              fill
              sizes="(max-width: 768px) 100vw, 760px"
              className="object-cover"
            />
          )}
        </div>
      </div>

      {/* Reading Column */}
      <div className="w-full px-6 pt-12 pb-8 md:px-16">
        <div className="mx-auto flex max-w-[760px] flex-col gap-7">
          {post.blocks.map((block, index) => renderArticleBlock(block, index))}
        </div>
      </div>

      {/* Article Footer: Tags & Back Link */}
      <footer className="w-full border-t border-ink/10 px-6 pt-8 pb-16 md:px-16">
        <div className="mx-auto flex max-w-[760px] flex-col items-start justify-between gap-6 pt-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-ink/10 px-[14px] py-[7px] font-sans text-[13px] font-medium tracking-[0.26px] text-ink/70"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            href="/blogs"
            className="inline-flex items-center justify-center border-[1.6px] border-white/10 bg-brand-green px-[25.6px] py-[12.8px] font-sans text-[15px] font-medium tracking-[0.3px] text-ink-inverse transition-opacity hover:opacity-90"
          >
            ← Back to all posts
          </Link>
        </div>
      </footer>
    </article>
  );
}

export default function BlogDetailPage({ params }: PageProps<"/blog/[id]">) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-surface-light px-6 pt-[calc(var(--nav-height)+4rem)] pb-16 md:px-16" />
      }
    >
      <BlogDetailContent params={params} />
    </Suspense>
  );
}

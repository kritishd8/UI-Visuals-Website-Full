import Image from "next/image";
import Link from "next/link";
import { FooterTextHover } from "@/components/FooterTextHover";

const FOOTER_COLUMNS = [
  {
    heading: "Explore",
    links: [
      { label: "Story", href: "/#story", external: false },
      { label: "Initiatives", href: "/#initiatives", external: false },
    ],
  },
  {
    heading: "Community",
    links: [{ label: "People", href: "/#people", external: false }],
  },
  {
    heading: "Connect",
    links: [
      { label: "Instagram", href: "https://instagram.com", external: true },
      { label: "LinkedIn", href: "https://linkedin.com", external: true },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="w-full bg-surface-dark px-6 py-16 text-ink-inverse md:px-16">
      <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col">
        {/* Large Watermark Tagline */}
        <div className="py-6 lg:px-8 lg:py-10">
          <p className="select-none font-display-editorial text-4xl font-light italic leading-[1.2] text-white/10 sm:text-5xl lg:text-[72px]">
            <FooterTextHover text="Leading Through Visuals." />
          </p>
        </div>

        {/* Brand Info + Navigation Columns */}
        <div className="grid grid-cols-1 gap-8 py-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8 lg:py-10">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Link href="/" aria-label="UI Visuals Home" className="w-fit">
              <Image
                src="/images/ui-visuals-logo-white.png"
                alt="UI Visuals"
                width={111}
                height={64}
                className="h-16 w-[74px] object-cover"
              />
            </Link>

            <p className="max-w-[421px] font-sans text-sm font-normal leading-[1.7] tracking-[0.1px] text-white/70 sm:text-[15px]">
              A creative community at Herald College Kathmandu, under Herald
              Devcorps where design-minded students come together to learn, and
              build through the power of visuals.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="flex flex-col gap-5">
                <h3 className="font-sans text-[14px] font-medium tracking-[0.28px] text-white/30">
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-sans text-sm font-normal tracking-[0.2px] text-white/70 transition-colors hover:text-brand-green"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="font-sans text-sm font-normal tracking-[0.2px] text-white/70 transition-colors hover:text-brand-green"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col justify-between gap-3 border-t border-white/[0.08] pt-8 font-sans text-xs font-normal leading-[1.7] text-white/50 md:flex-row md:items-center">
          <p className="tracking-[0.312px]">
            © 2025 UI Visuals. All rights reserved.
          </p>
          <p className="tracking-[-0.312px]">
            Built by Students of Herald College Kathmandu, Members of UI
            Visuals.
          </p>
        </div>
      </div>
    </footer>
  );
}

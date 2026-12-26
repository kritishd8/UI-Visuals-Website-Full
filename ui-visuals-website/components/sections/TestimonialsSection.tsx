import Image from "next/image";

interface QuoteItem {
  quote: string;
  name: string;
  role: string;
  avatarSrc: string;
}

const QUOTES: QuoteItem[] = [
  {
    quote:
      "“Being part of UI Visuals has enriched my college life by helping me grow through creativity, collaboration, leadership, and design. It’s more than a community. It’s a family that shapes future creators.”",
    name: "Aman Kumar Mahato",
    role: "Former Steering Leader",
    avatarSrc: "/images/quote-aman.png",
  },
  {
    quote:
      "“I grew from a member into a mentor through events like Design Xplore and winning Community of the Year. UI Visuals has shaped my skills, growth, and memories.”",
    name: "Kenab Kushal KC",
    role: "Former Steering Leader",
    avatarSrc: "/images/quote-kenab.png",
  },
  {
    quote:
      "“As the Steering Leader and Design Head of UI Visuals in 2022/23, I’m proud to have contributed to a passionate community, collaborated with talented individuals, and helped shape its future.”",
    name: "Saurav Adhikari",
    role: "Former Steering Leader",
    avatarSrc: "/images/quote-saurav.png",
  },
];

export function TestimonialsSection() {
  return (
    <section className="flex min-h-[100svh] w-full items-center bg-surface-dark px-6 py-14 text-ink-inverse md:px-16 md:py-16">
      <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-8 lg:gap-10">
        <div className="py-2 lg:px-8 lg:py-4">
          <h2 className="font-display-editorial text-3xl font-light leading-[1.25] text-ink-inverse sm:text-4xl lg:text-[40px]">
            The truest measure of what
            <br />
            we&apos;ve built isn&apos;t the awards.
            <br />
            It&apos;s what{" "}
            <span className="italic text-brand-green">
              our members carry with them.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {QUOTES.map((item) => (
            <article
              key={item.name}
              className="flex min-h-[300px] flex-col justify-between gap-7 border border-white/10 bg-white/[0.02] p-6 lg:min-h-[320px] lg:p-7"
            >
              <div className="flex flex-col gap-8">
                <span
                  aria-hidden="true"
                  className="font-sans text-[44px] font-black leading-[32px] text-brand-green"
                >
                  “
                </span>
                <p className="font-sans text-base font-normal italic leading-[1.65] tracking-[0.2px] text-ink-inverse/70 sm:text-[17px] xl:text-[18px]">
                  {item.quote}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-full border-[1.5px] border-brand-green bg-brand-green">
                  <Image
                    src={item.avatarSrc}
                    alt={item.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="font-sans text-base font-medium tracking-[-0.03em] text-ink-inverse sm:text-[17px]">
                    {item.name}
                  </p>
                  <p className="font-sans text-xs font-normal tracking-[-0.02em] text-ink-inverse/70 sm:text-[13px]">
                    {item.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

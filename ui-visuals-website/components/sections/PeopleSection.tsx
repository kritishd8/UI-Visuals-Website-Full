import Image from "next/image";
import { SteeringMembersCarousel } from "@/components/sections/SteeringMembersCarousel";

interface Person {
  name: string;
  role: string;
  imageSrc?: string;
}

const DEVCORPS_HEAD: Person = {
  name: "Dipesh Shrestha",
  role: "Herald DevCorps Head",
  imageSrc: "/images/person-dipesh.png",
};

const STEERING_LEADERS: Person[] = [
  {
    name: "Anuj Pratap Singh",
    role: "Steering Leader, 2026",
    imageSrc: "/images/person-anuj.png",
  },
  {
    name: "Lasata Maharjan",
    role: "Steering Leader, 2026",
    imageSrc: "/images/person-lasata.png",
  },
];

const CIRCLE_LEADS: Person[] = [
  {
    name: "Prajwal Tamang",
    role: "Creative Lead",
    imageSrc: "/images/person-prajwal.png",
  },
  {
    name: "Reshu Maharjan",
    role: "Communications Lead",
    imageSrc: "/images/person-reshu.png",
  },
  {
    name: "Shubham Pant",
    role: "Development Lead",
    imageSrc: "/images/person-shubham.png",
  },
  {
    name: "Yash Bajracharya",
    role: "Operations Lead",
    imageSrc: "/images/person-yash.png",
  },
];

const STEERING_MEMBERS: Person[] = [
  { name: "Aarakshree Singh", role: "Steering Member" },
  { name: "Agraj Pratap Singh", role: "Steering Member" },
  { name: "Amitabha Shakya", role: "Steering Member" },
  { name: "Bibika Shrestha", role: "Steering Member" },
  { name: "Bishal Saud", role: "Steering Member" },
  { name: "Dawa Tamang", role: "Steering Member" },
];

function PersonCard({
  person,
  className = "",
  paddingClassName = "p-5",
  size = "large",
}: {
  person: Person;
  className?: string;
  paddingClassName?: string;
  size?: "large" | "medium" | "small";
}) {
  const nameSize = {
    large: "text-base sm:text-lg",
    medium: "text-sm sm:text-base",
    small: "text-xs sm:text-sm",
  }[size];
  const roleSize = {
    large: "text-xs sm:text-sm",
    medium: "text-[11px] sm:text-xs",
    small: "text-[10px] sm:text-[11px]",
  }[size];

  return (
    <article
      className={`flex h-full min-w-0 flex-col gap-3 border border-ink/10 bg-surface-light ${paddingClassName} ${className}`}
    >
      <div
        className={`relative aspect-square w-full shrink-0 overflow-hidden ${
          person.imageSrc ? "bg-[#f3f2ef]" : "bg-brand-green-soft"
        }`}
      >
        {person.imageSrc && (
          <Image
            src={person.imageSrc}
            alt={person.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain"
          />
        )}
      </div>
      <div className="min-w-0 text-ink">
        <h3 className={`break-words font-sans font-medium tracking-[-0.02em] ${nameSize}`}>
          {person.name}
        </h3>
        <p className={`mt-1 break-words font-sans font-normal leading-snug tracking-[-0.01em] text-ink/70 ${roleSize}`}>
          {person.role}
        </p>
      </div>
    </article>
  );
}

export function PeopleSection() {
  return (
    <section
      id="people"
      className="w-full bg-surface-light px-6 py-12 text-ink md:px-12 md:py-14"
    >
      <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-8 lg:gap-10">
        {/* Top-Left Editorial Headline */}
        <div className="pt-4 lg:px-8 lg:pt-8">
          <h2 className="font-display-editorial text-3xl font-light leading-[1.2] text-ink sm:text-4xl lg:text-[40px]">
            None of it happened in
            <br />
            spite of our people.
            <br />
            <span className="italic text-brand-green">
              All of it happened
              <br />
              because of them.
            </span>
          </h2>
        </div>

        {/* Right-Aligned Intro Copy */}
        <div className="flex w-full justify-end lg:px-8">
          <p className="max-w-[560px] text-right font-sans text-base font-normal leading-[1.7] text-ink/70 sm:text-[17px] lg:text-[18px]">
            UI Visuals is made of graphic designers, web designers,
            photographers, videographers, programmers, and storytellers. The
            diversity of what our members do and the generosity with which they
            do it is the community&apos;s greatest asset.
          </p>
        </div>

        {/* Tier 1: DevCorps Head */}
        <div className="flex justify-center">
          <PersonCard
            person={DEVCORPS_HEAD}
            size="large"
            className="w-full max-w-[360px]"
          />
        </div>

        {/* Tier 2: Steering Leaders */}
        <div className="mx-auto grid w-full max-w-[640px] grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:gap-8">
          {STEERING_LEADERS.map((leader) => (
            <PersonCard
              key={leader.name}
              person={leader}
              size="medium"
              className="w-full max-w-[300px]"
              paddingClassName="p-4"
            />
          ))}
        </div>

        {/* Tier 3: Circle Leads */}
        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:gap-6">
          {CIRCLE_LEADS.map((lead) => (
            <PersonCard
              key={lead.name}
              person={lead}
              size="medium"
              className="w-full"
              paddingClassName="p-3 sm:p-4"
            />
          ))}
        </div>

        {/* Tier 4: Steering Members */}
        <SteeringMembersCarousel members={STEERING_MEMBERS} />
        <p className="-mt-5 text-center font-display-editorial text-lg font-light tracking-[-0.02em] text-ink/55 sm:text-xl">
          And many more <span className="italic text-brand-green">general members.</span>
        </p>
      </div>
    </section>
  );
}

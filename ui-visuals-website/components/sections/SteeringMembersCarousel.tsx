"use client";

import { useEffect, useRef } from "react";

interface SteeringMember {
  name: string;
  role: string;
}

export function SteeringMembersCarousel({
  members,
}: {
  members: SteeringMember[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;

    const getCycleWidth = () => group.offsetWidth + 16;
    const cycleWidth = getCycleWidth();
    offsetRef.current = cycleWidth;
    track.style.transform = `translate3d(${-cycleWidth}px, 0, 0)`;

    let frame = 0;
    let previousTime = 0;
    const animate = (time: number) => {
      if (previousTime) {
        offsetRef.current += Math.min(time - previousTime, 40) * 0.025;
      }

      const currentCycleWidth = getCycleWidth();
      if (currentCycleWidth > 0) {
        if (offsetRef.current >= currentCycleWidth * 2) {
          offsetRef.current -= currentCycleWidth;
        }
        if (offsetRef.current < currentCycleWidth) {
          offsetRef.current += currentCycleWidth;
        }
      }
      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;

      previousTime = time;
      frame = window.requestAnimationFrame(animate);
    };

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [members.length]);

  const renderMembers = (copy: number) => (
    <div
      key={copy}
      ref={copy === 1 ? groupRef : undefined}
      aria-hidden={copy !== 1}
      className="flex shrink-0 gap-4"
    >
      {members.map((member, index) => (
        <article
          key={`${copy}-${member.name}-${index}`}
          className="flex w-[min(220px,72vw)] flex-none flex-col gap-3 border border-ink/10 bg-surface-light p-3 text-ink sm:p-4"
        >
          <div className="aspect-square w-full shrink-0 bg-brand-green-soft" />
          <div className="min-w-0">
            <h3 className="break-words font-sans text-xs font-medium tracking-[-0.02em] sm:text-sm">
              {member.name}
            </h3>
            <p className="mt-1 break-words font-sans text-[10px] font-normal leading-snug tracking-[-0.01em] text-ink/70 sm:text-[11px]">
              {member.role}
            </p>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <div
      className="w-full overflow-hidden py-2"
      onWheel={(event) => {
        if (!event.shiftKey) return;
        event.preventDefault();
        const wheelDelta = event.deltaX || event.deltaY;
        offsetRef.current += wheelDelta;
      }}
    >
      <div
        ref={trackRef}
        role="region"
        aria-label="Steering members"
        className="flex w-max gap-4 will-change-transform"
      >
        {renderMembers(0)}
        {renderMembers(1)}
        {renderMembers(2)}
      </div>
    </div>
  );
}

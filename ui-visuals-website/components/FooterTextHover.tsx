"use client";

import { useRef, useState } from "react";

export function FooterTextHover({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const textRef = useRef<HTMLSpanElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const updatePointer = (event: React.PointerEvent<HTMLSpanElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const text = textRef.current;
    if (!text) return;

    text.style.setProperty("--hover-x", `${event.clientX - bounds.left}px`);
    text.style.setProperty("--hover-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <span
      ref={textRef}
      onPointerEnter={(event) => {
        updatePointer(event);
        setIsHovering(true);
      }}
      onPointerMove={updatePointer}
      onPointerLeave={() => setIsHovering(false)}
      className={`footer-text-hover relative inline-block cursor-default ${className}`}
    >
      <span>{text}</span>
      <span
        aria-hidden="true"
        className={`footer-text-hover__highlight pointer-events-none absolute inset-0 text-brand-green ${isHovering ? "is-active" : ""}`}
      >
        {text}
      </span>
    </span>
  );
}

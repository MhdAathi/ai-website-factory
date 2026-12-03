"use client";

import { useEffect, useRef, useState } from "react";

// Counts from 0 to `value` once, when scrolled into view. The final value is the server-rendered
// text, so it reads correctly without JS and under reduced motion. No animation library needed.
export function CountUp({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<number | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const duration = 1600;
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setDisplay(value * (1 - Math.pow(1 - progress, 4))); // ease-out
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { rootMargin: "0px 0px -10% 0px" });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{(display ?? value).toFixed(decimals)}</span>;
}

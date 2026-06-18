"use client";

import { useEffect, useState } from "react";

export function useScrollPast(selector: string, offset = 0): boolean {
  const [isPast, setIsPast] = useState(false);

  useEffect(() => {
    const element = document.querySelector(selector);
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsPast(!entry.isIntersecting);
      },
      { rootMargin: `-${offset}px 0px 0px 0px`, threshold: 0 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [selector, offset]);

  return isPast;
}

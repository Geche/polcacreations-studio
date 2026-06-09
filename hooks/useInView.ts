"use client";

import { useEffect, useRef, useState } from "react";

export function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  // Depend on primitive option values, not the options object itself, so an
  // inline `useInView({ ... })` literal doesn't re-create the observer every render.
  const { threshold = 0.15, rootMargin = "0px 0px -10% 0px", root = null } = options ?? {};

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      // No IO support (very old browsers): reveal immediately rather than leave
      // content hidden. Runs once on mount, so the extra render is harmless.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setInView(true);
          observer.unobserve(node);
        }
      },
      { threshold, rootMargin, root },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, root]);

  return { ref, inView };
}

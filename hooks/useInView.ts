"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

export function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true); // no support → show content rather than hide it
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry?.isIntersecting) {
        flushSync(() => setInView(true));
        observer.unobserve(node);
      }
    }, options ?? { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });

    observer.observe(node);
    return () => observer.disconnect();
  }, [options]);

  return { ref, inView };
}

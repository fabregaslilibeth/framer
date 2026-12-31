"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Optional smooth scrolling. Render once per page, next to any effects. */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true });
    return () => lenis.destroy();
  }, []);

  return null;
}

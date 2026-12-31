"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

/** Lenis scrolls, GSAP keeps the time, so scroll-linked motion never lags behind the page. */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ anchors: { offset: -76 }, lerp: 0.1 });
    lenis.current = l;
    const tick = (time: number) => l.raf(time * 1000);
    l.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  // Drop any scroll still in flight, so a new page doesn't inherit it.
  useEffect(() => {
    lenis.current?.resize();
    if (!location.hash) lenis.current?.scrollTo(0, { immediate: true, force: true });
  }, [path]);

  return null;
}

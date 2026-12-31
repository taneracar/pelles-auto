"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Animates the page from data attributes, so pages stay server-rendered:
 *
 *   data-split     heading rises line by line       ("now" = on load, not on scroll)
 *   data-in        fades up                         ("now" = on load)
 *   data-stagger   its children fade up in turn
 *   data-photo     photo opens like a shop door, then drifts with the scroll
 *   data-draw      line draws from the left with the scroll
 */
export function Motion({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const all = (q: string) => gsap.utils.toArray<HTMLElement>(q, root.current);
      const onScroll = (trigger: Element, start = "top 86%") => ({ trigger, start, once: true });

      for (const el of all("[data-split]")) {
        const now = el.dataset.split === "now";
        gsap.set(el, { visibility: "visible" });
        SplitText.create(el, {
          type: "lines", mask: "lines", linesClass: "line", autoSplit: true,
          onSplit: (s) => gsap.from(s.lines, {
            yPercent: 115, duration: 1.1, ease: "power4.out", stagger: 0.1, delay: now ? delay : 0,
            scrollTrigger: now ? undefined : onScroll(el),
          }),
        });
      }

      const now = all('[data-in="now"]');
      if (now.length) gsap.fromTo(now, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.09, delay: delay + 0.25 });

      for (const el of all('[data-in]:not([data-in="now"])'))
        gsap.from(el, { y: 36, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: onScroll(el) });

      for (const el of all("[data-stagger]"))
        gsap.from(el.children, { y: 40, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: Math.min(0.09, 0.7 / el.children.length), scrollTrigger: onScroll(el) });

      for (const el of all("[data-photo]")) {
        const first = el.dataset.photo === "now";
        gsap.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut", delay: first ? delay : 0, clearProps: "clipPath",
          scrollTrigger: first ? undefined : onScroll(el, "top 82%"),
        });
        const img = el.querySelector("img");
        if (img) {
          gsap.from(img, { scale: 1.35, duration: 1.8, ease: "power3.out", delay: first ? delay : 0, scrollTrigger: first ? undefined : onScroll(el, "top 82%") });
          gsap.fromTo(img, { yPercent: first ? 0 : -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: first ? "top top" : "top bottom", end: "bottom top", scrub: true } });
        }
      }

      for (const el of all("[data-draw]"))
        gsap.from(el, { scaleX: 0, transformOrigin: "0 50%", ease: "none", scrollTrigger: { trigger: el, start: "top 88%", end: "top 45%", scrub: 0.6 } });
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, [delay]);

  return <div ref={root}>{children}</div>;
}

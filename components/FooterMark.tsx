"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Logo } from "./Logo";

gsap.registerPlugin(ScrollTrigger);

/** The logo at full width; the car drives in as you reach the end of the page. */
export function FooterMark() {
  const box = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => {
    const mm = gsap.matchMedia(box);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power1.out" }, scrollTrigger: { trigger: box.current, start: "top 100%", end: "bottom 98%", scrub: 0.8 } })
        .from(".logo-car", { x: -1500, duration: 1 }, 0)
        .from(".logo-streaks", { scaleX: 0, svgOrigin: "-1200 590", duration: 1 }, 0)
        .from(".logo-word", { opacity: 0, duration: 0.5 }, 0.45);
    });
    return () => mm.revert();
  }, [path]);
  return <div ref={box} className="wrap pt-4 pb-10"><Logo className="logo-still w-full" /></div>;
}

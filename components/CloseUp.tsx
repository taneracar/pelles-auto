"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { ServiceId } from "@/content/services";
import type { Lang } from "@/lib/i18n";
import { CarOnLift, closeUp } from "./CarOnLift";

gsap.registerPlugin(ScrollTrigger);

/** The raised car, with the camera moving in on one system. */
export function CloseUp({ id, lang, label }: { id: ServiceId; lang: Lang; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia(box);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("svg", {
        attr: { viewBox: "60 130 880 660" }, duration: 1.8, ease: "power3.inOut",
        scrollTrigger: { trigger: box.current, start: "top 78%", once: true },
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <div ref={box} className="aspect-[4/3] overflow-hidden bg-blue">
      <CarOnLift active={id} lang={lang} label={label} viewBox={closeUp[id]} notes={false} />
    </div>
  );
}

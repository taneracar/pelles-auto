"use client";

import { useEffect, useState } from "react";
import { Motion } from "@/components/Motion";

let visited = false;

/** Re-mounts on every navigation: a shop door rolls up to show the next page. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [moved] = useState(() => visited);
  useEffect(() => { visited = true; }, []);
  return (
    <>
      {moved && <div className="shop-door" aria-hidden />}
      <Motion delay={moved ? 0.3 : 0.05}>{children}</Motion>
    </>
  );
}

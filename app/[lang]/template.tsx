"use client";

import { useEffect, useState } from "react";

let visited = false;

/** Re-mounts on every navigation, so each new page eases in. The first page is there at once. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [ease] = useState(() => visited);
  useEffect(() => { visited = true; }, []);
  return <div className={ease ? "page-in" : undefined}>{children}</div>;
}

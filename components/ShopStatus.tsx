"use client";

import { useSyncExternalStore } from "react";
import { copy } from "@/content/copy";
import type { Lang } from "@/lib/i18n";
import { shop } from "@/lib/shop";

function isOpen() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: shop.timeZone, weekday: "short", hour: "numeric", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const hour = Number(get("hour"));
  return !["Sat", "Sun"].includes(get("weekday")) && hour >= shop.opens && hour < shop.closes;
}

const everyMinute = (notify: () => void) => {
  const id = setInterval(notify, 60_000);
  return () => clearInterval(id);
};

/** The hours, plus whether the shop is open right now (Frazer time). */
export function ShopStatus({ lang }: { lang: Lang }) {
  const t = copy[lang].status;
  const open = useSyncExternalStore<boolean | null>(everyMinute, isOpen, () => null);
  return (
    <p>
      <b>{open === null ? " " : open ? t.open : t.closed}</b>
      <br />
      {t.hours}
    </p>
  );
}

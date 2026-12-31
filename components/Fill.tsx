import Image from "next/image";
import { copy } from "@/content/copy";
import type { Fillable, PhotoSlot } from "@/content/history";
import type { Lang } from "@/lib/i18n";

/** Text from the family, or a labelled blank that says what to write. */
export function Fill({ lang, text }: { lang: Lang; text: Fillable }) {
  if (!text.todo) return text[lang];
  return (
    <span className="todo">
      <b>{copy[lang].textNeeded}:</b> {text[lang]}
    </span>
  );
}

/** A photo, or a labelled blank that says which photo belongs here. */
export function Photo({
  lang, slot, sizes, className = "", preload, align = "start", open,
}: {
  lang: Lang;
  slot: PhotoSlot;
  sizes: string;
  className?: string;
  preload?: boolean;
  align?: "start" | "end";
  /** Opens like a shop door: on scroll, or right away for photos at the top. */
  open?: "now" | "scroll";
}) {
  return (
    <div data-photo={open} className={`relative overflow-hidden bg-sky ${className}`}>
      {slot.src ? (
        <Image src={slot.src} alt={slot.alt[lang]} fill sizes={sizes} preload={preload} className="object-cover" />
      ) : (
        <div className={`photo-blank ${align === "end" ? "items-end text-right" : ""}`}>
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M3 8h4l2-3h6l2 3h4v11H3z" strokeLinejoin="round" />
            <circle cx="12" cy="13" r="3.6" />
          </svg>
          <p>
            <b className="block">{copy[lang].photoNeeded}</b>
            {slot.need[lang]}
          </p>
        </div>
      )}
    </div>
  );
}

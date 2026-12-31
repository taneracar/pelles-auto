import type { ServiceId } from "@/content/services";

/** Cutaway sedan on a two-post lift. `active` lights up one system, `step` sets the height. */
export function CarOnLift({ active, step, label }: { active: ServiceId; step: number; label: string }) {
  const on = (id: ServiceId) => `part ${active === id ? "on" : ""}`;
  const wheel = (x: number) => (
    <g key={x} transform={`translate(${x} 402)`}>
      <circle r="60" fill="#061f50" stroke="#fff" strokeWidth="4" />
      <circle r="42" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
      <g className={on("maintenance")}>
        <circle r="31" className="solid" />
        <circle r="10" />
        <path d="M20 -32 A38 38 0 0 1 38 4 L25 3 A25 25 0 0 0 13 -21 Z" className="solid" />
        {[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 -10 V-26" transform={`rotate(${a})`} />)}
      </g>
    </g>
  );

  return (
    <svg
      viewBox="40 20 840 600"
      role="img"
      aria-label={label}
      className="lift h-full w-full"
      style={{ "--step": step } as React.CSSProperties}
    >
      <ellipse className="shadow" cx="455" cy="602" rx="370" ry="12" fill="#031536" />
      {/* post */}
      <rect x="425" y="30" width="60" height="566" fill="#1f5fd0" />
      <rect x="425" y="30" width="16" height="566" fill="#3b7bea" />
      <rect x="470" y="30" width="15" height="566" fill="#154bab" />
      <path d="M385 604 h140 l-14 -16 h-112 z" fill="#154bab" />
      <path d="M40 604 H880" stroke="#fff" strokeOpacity=".35" strokeWidth="3" />

      <g className="car">
        {/* carriage and arms */}
        <rect x="416" y="372" width="78" height="96" rx="5" fill="#0c3b8d" stroke="#3b7bea" strokeWidth="3" />
        <path d="M424 440 L336 424 V438 L424 462 Z M486 440 L576 424 V438 L486 462 Z" fill="#ffcf1a" />
        <path d="M322 408 h30 v18 h-30 z M560 408 h30 v18 h-30 z" fill="#d9a900" />

        {/* body */}
        <path
          d="M96 392 C84 372 82 340 96 322 C130 296 220 276 306 268 C350 232 392 202 432 190 C490 176 550 178 596 192 C640 208 676 238 706 264 C746 264 786 268 806 280 C818 300 820 350 812 388 L735 400 A80 80 0 0 0 575 400 L315 400 A80 80 0 0 0 155 400 Z"
          fill="#0f49b0" fillOpacity=".88" stroke="#fff" strokeWidth="4.5" strokeLinejoin="round"
        />
        <g fill="#cfe0ff" fillOpacity=".2" stroke="#fff" strokeOpacity=".8" strokeWidth="3" strokeLinejoin="round">
          <path d="M336 266 C370 236 404 214 442 205 L499 199 L503 264 Z" />
          <path d="M518 198 C556 197 584 203 608 214 C634 228 652 246 666 262 L521 264 Z" />
        </g>
        <g stroke="#fff" strokeOpacity=".45" strokeWidth="2.5" fill="none" strokeLinecap="round">
          <path d="M511 200 L514 396 M330 272 C334 320 336 360 338 398 M306 268 L330 272 L700 266" />
          <path d="M470 292 h26 M620 292 h26" />
        </g>

        {/* maintenance: suspension, plus the wheels below */}
        <g className={on("maintenance")}>
          <path d="M235 316 l-14 7 28 9 -28 9 28 9 -14 7 M655 306 l-14 7 28 9 -28 9 28 9 -14 7" />
        </g>

        {/* engine */}
        <g className={on("engine")}>
          <path className="solid" d="M172 300 h20 v-12 h84 v12 h14 v52 h-22 v14 h-74 v-14 h-22 z" />
          <path d="M202 288 v-8 M222 288 v-8 M242 288 v-8 M262 288 v-8 M196 318 h78 M196 334 h78" />
          <circle cx="160" cy="336" r="13" className="solid" />
          <path d="M126 306 v52 M134 304 v54 M142 302 v56" />
        </g>

        {/* climate */}
        <g className={on("climate")}>
          <path className="solid" d="M318 284 h50 v36 h-50 z" />
          <circle cx="343" cy="302" r="10" />
          <path d="M380 286 c16 -14 30 12 46 -2 s30 10 44 -2 M380 304 c16 -14 30 12 46 -2 s30 10 44 -2 M380 322 c16 -14 30 12 46 -2 s30 10 44 -2" />
        </g>

        {/* electrical */}
        <g className={on("electrical")}>
          <path className="solid" d="M98 326 c12 -8 24 -10 34 -10 c-2 12 -12 20 -36 22 z" />
          <path className="solid" d="M784 286 h22 c4 10 5 20 5 30 h-22 z" />
          <path className="solid" d="M722 320 h46 v30 h-46 z" />
          <path d="M732 320 v-7 M758 320 v-7 M740 335 h10 M745 330 v10 M722 344 H690 C660 288 620 282 560 344 H350 C320 344 312 296 290 280 L150 300 L128 320 M768 330 L790 312" />
        </g>

        {/* exhaust */}
        <g className={on("exhaust")}>
          <path d="M262 366 C290 366 300 420 340 420 H372 M428 420 H492 M592 420 C612 420 604 346 655 344 C704 344 716 418 752 418 H838" strokeWidth="7" />
          <rect className="solid" x="372" y="409" width="56" height="22" rx="9" />
          <rect className="solid" x="492" y="405" width="100" height="30" rx="13" />
        </g>

        {[235, 655].map(wheel)}
      </g>
    </svg>
  );
}

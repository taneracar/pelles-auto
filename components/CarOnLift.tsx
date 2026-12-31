import type { ServiceId } from "@/content/services";
import type { Lang } from "@/lib/i18n";

/** Car positions in drawing units: wheels on the floor, and fully raised. */
export const FLOOR = 244;
export const RAISED = 24;

/** Close-ups of each system with the car fully raised. */
export const closeUp: Record<ServiceId, string> = {
  maintenance: "150 332 252 189",
  engine: "104 344 288 216",
  climate: "350 270 288 216",
  electrical: "690 300 252 189",
  exhaust: "560 322 380 285",
};
export const WHOLE = "20 60 960 720";

type Callout = { at: [number, number]; to: [number, number]; end?: true; text: Record<Lang, string> };
const callouts: Record<ServiceId, Callout[]> = {
  maintenance: [
    { at: [255, 366], to: [150, 252], text: { en: "Shocks and struts", es: "Amortiguadores" } },
    { at: [752, 410], to: [850, 268], end: true, text: { en: "Brakes", es: "Frenos" } },
  ],
  engine: [
    { at: [250, 346], to: [330, 232], end: true, text: { en: "Fuel and ignition", es: "Combustible y encendido" } },
    { at: [137, 366], to: [60, 292], text: { en: "Radiator", es: "Radiador" } },
  ],
  climate: [
    { at: [394, 350], to: [318, 246], end: true, text: { en: "Heater and evaporator", es: "Calefactor y evaporador" } },
    { at: [172, 424], to: [60, 292], text: { en: "Compressor", es: "Compresor" } },
  ],
  electrical: [
    { at: [480, 398], to: [330, 240], end: true, text: { en: "Power windows", es: "Ventanas eléctricas" } },
    { at: [826, 378], to: [870, 268], end: true, text: { en: "Battery", es: "Batería" } },
  ],
  exhaust: [
    { at: [445, 476], to: [330, 580], end: true, text: { en: "Catalytic converter", es: "Catalizador" } },
    { at: [832, 470], to: [760, 580], text: { en: "Muffler", es: "Silenciador" } },
  ],
};

const HUB = 436;
const wheels = [255, 735];

function Wheel({ x, lit }: { x: number; lit: boolean }) {
  return (
    <g transform={`translate(${x} ${HUB})`}>
      <circle r="60" fill="#04183f" />
      <circle r="60" fill="none" stroke="#fff" strokeWidth="3" />
      <circle r="54" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="6" strokeDasharray="4 5" />
      <circle r="45" fill="#0b3078" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
      <g className={`part ${lit ? "on" : ""}`}>
        <circle r="34" className="solid" />
        <circle r="29" strokeDasharray="2 7" />
        <path className="solid" d="M14 -37A40 40 0 0 1 40 3L26 2A26 26 0 0 0 9 -24Z" />
      </g>
      <g className="spin" stroke="#fff" strokeOpacity=".85" strokeWidth="3" strokeLinecap="round" fill="none">
        {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M-4 -11L-9 -43M4 -11L9 -43" />)}
        <circle r="10" fill="#0b3078" />
        {[36, 108, 180, 252, 324].map((a) => <circle key={a} transform={`rotate(${a})`} cy="-15" r="1.4" />)}
      </g>
    </g>
  );
}

const spring = (x: number) => `M${x - 15} 352H${x + 15}M${x} 352V360${[0, 1, 2, 3].map((i) => `L${x + 12} ${364 + i * 9}L${x - 12} ${368 + i * 9}`).join("")}L${x} 402V420`;

/**
 * Cutaway sedan on a two-post lift. `active` lights up one system.
 * LiftScene moves the .car and fades the .paint while scrolling.
 */
export function CarOnLift({
  active, lang, label, y = RAISED, xray = true, viewBox = WHOLE, notes = true,
}: {
  active: ServiceId; lang: Lang; label: string; y?: number; xray?: boolean; viewBox?: string; notes?: boolean;
}) {
  const on = (id: ServiceId) => `part ${active === id ? "on" : ""}`;
  // Ids are shared when several cars are on a page; the gradients are identical, so that is harmless.
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} data-active={active} className="lift h-full w-full">
      <defs>
        <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" /><stop offset=".42" stopColor="#dbe6f8" /><stop offset=".55" stopColor="#a9bfe4" /><stop offset="1" stopColor="#7f9bcb" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stopColor="#5f8fdd" /><stop offset="1" stopColor="#0c2c68" />
        </linearGradient>
        <linearGradient id="post" x1="0" x2="1">
          <stop offset="0" stopColor="#4a88f2" /><stop offset=".3" stopColor="#2464d6" /><stop offset="1" stopColor="#123f97" />
        </linearGradient>
        <linearGradient id="beam" x1="1" x2="0">
          <stop offset="0" stopColor="#ffe27a" stopOpacity=".75" /><stop offset="1" stopColor="#ffe27a" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* the shop behind the car */}
      <g fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M20 740H980" strokeOpacity=".5" />
        <path d="M60 740V610H190V740M60 642H190M60 674H190M60 706H190M112 626H138M112 658H138M112 690H138M66 610V596H184V610" />
        <path d="M70 726h1M180 726h1" />
        <path d="M836 740a40 15 0 0 0 80 0M836 718a40 15 0 0 0 80 0V740M836 696a40 15 0 0 0 80 0V718M836 696V740M836 674V696M916 674V696" />
        <ellipse cx="876" cy="674" rx="40" ry="15" /><ellipse cx="876" cy="674" rx="19" ry="6" />
        <path d="M700 90V60M660 104H740L752 118H648Z" /><path d="M300 90V60M260 104H340L352 118H248Z" />
      </g>
      <ellipse className="shadow" cx="495" cy="740" rx="430" ry="13" fill="#031536" fillOpacity=".55" />

      {/* post */}
      <rect x="462" y="92" width="76" height="640" rx="3" fill="url(#post)" />
      <rect x="486" y="100" width="28" height="626" fill="#0a2f78" />
      <path d="M500 104V722" stroke="#8fb4f5" strokeWidth="4" strokeDasharray="7 6" />
      <g fill="#0a2f78">{Array.from({ length: 13 }, (_, i) => <rect key={i} x="468" y={140 + i * 44} width="10" height="16" rx="2" />)}</g>
      <path d="M452 92H548V80H452Z" fill="#4a88f2" />
      <path d="M420 740H580L566 726H434Z" fill="#123f97" />
      <g fill="#8fb4f5"><circle cx="446" cy="733" r="3" /><circle cx="554" cy="733" r="3" /></g>
      <rect x="540" y="300" width="26" height="62" rx="5" fill="#123f97" stroke="#4a88f2" strokeWidth="2" />
      <path d="M546 316H560M546 326H560" stroke="#8fb4f5" strokeWidth="2.5" />

      <g className="car" transform={`translate(0 ${y})`}>
        {/* carriage and telescoping arms */}
        <rect x="452" y="424" width="96" height="104" rx="7" fill="#0c3b8d" stroke="#4a88f2" strokeWidth="3" />
        <g fill="#8fb4f5"><circle cx="464" cy="436" r="3.5" /><circle cx="536" cy="436" r="3.5" /><circle cx="464" cy="516" r="3.5" /><circle cx="536" cy="516" r="3.5" /></g>
        <g stroke="#b98f00" strokeWidth="2" strokeLinejoin="round">
          <path d="M470 492L366 484V497L470 512Z M530 492L624 484V497L530 512Z" fill="#ffcf1a" />
          <path d="M392 486L344 482V494L392 499Z M598 486L646 482V494L598 499Z" fill="#ffe27a" />
          <path d="M344 474H368V484H344Z M622 474H646V484H622Z" fill="#ffcf1a" />
        </g>
        <path d="M341 466H371V474H341Z M619 466H649V474H619Z" fill="#04183f" />

        {/* see-through body */}
        <path className="shell" d={BODY} fill="#1550bd" fillOpacity=".72" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" />
        <g fill="#cfe0ff" fillOpacity=".16" stroke="#fff" strokeOpacity=".75" strokeWidth="2.5" strokeLinejoin="round">{GLASS.map((d) => <path key={d} d={d} />)}</g>
        <g fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d={DOORS} />
          {/* seats, wheel, driveline */}
          <path d="M520 424C512 392 520 350 534 326C540 316 552 318 552 330C550 360 548 392 548 410H596C604 410 604 426 596 426H520Z" transform="translate(-34 6)" />
          <path d="M520 424C512 392 520 350 534 326C540 316 552 318 552 330C550 360 548 392 548 410H596C604 410 604 426 596 426H520Z" transform="translate(116 6)" />
          <path d="M432 350L448 384M420 364L440 367" />
          <path d="M404 418H690M404 428H690M690 408H704V440H690ZM318 386L356 398L404 408V438L356 444H318Z" />
        </g>

        <g className={on("maintenance")}>
          <path d={spring(255)} /><path d={spring(735)} />
          <path d="M366 322L412 296M360 325L400 304" />
          <path className="solid" d="M330 448h20v22h-20z" />
          <path className="solid drip" d="M340 482c5 7 7 10 7 14a7 7 0 0 1-14 0c0-4 2-7 7-14z" />
        </g>

        <g className={on("engine")}>
          <path className="solid" d="M128 364h16v80h-16z" /><path d="M128 374h16M128 384h16M128 394h16M128 404h16M128 414h16M128 424h16M128 434h16" />
          <g className="fan"><path d="M154 372v64M150 384h8M150 404h8M150 424h8" /></g>
          <path className="solid" d="M192 378H318V444H192Z" />
          <path className="solid" d="M196 356H314V378H196Z" /><path className="solid" d="M206 344H304Q310 344 310 350V356H200V350Q200 344 206 344Z" />
          <path d="M216 344v-8M242 344v-8M268 344v-8M294 344v-8M216 336H294" />
          <path className="solid" d="M202 444H308L296 462H214Z" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <path d={`M${202 + i * 28} 380V424M${224 + i * 28} 380V424`} />
              <g className="piston" style={{ animationDelay: `${[0, -0.45, -0.45, 0][i]}s` }}>
                <path className="solid" d={`M${204 + i * 28} 388h18v13h-18z`} /><path d={`M${213 + i * 28} 401V424`} />
              </g>
            </g>
          ))}
          <circle className="solid" cx="176" cy="432" r="11" /><circle className="solid" cx="173" cy="390" r="8" />
          <path className="belt" d="M165 432L165 390M187 430L181 388" />
        </g>

        <g className={on("climate")}>
          <path className="solid" d="M370 340H418V386H370Z" /><g className="fan-round"><circle cx="394" cy="363" r="15" /><path d="M394 348V378M379 363H409M383 352L405 374M405 352L383 374" /></g>
          <circle className="solid" cx="172" cy="424" r="13" /><circle cx="172" cy="424" r="5" />
          <path d="M116 366V440M120 366V440M118 440C118 456 150 456 165 436M182 414C210 330 300 334 370 352" />
          <g className="air"><path d="M426 346c20-16 34 12 54-2s34 12 54-2 34 12 54-2" /><path d="M426 364c20-16 34 12 54-2s34 12 54-2 34 12 54-2" /><path d="M426 382c20-16 34 12 54-2s34 12 54-2" /></g>
        </g>

        <g className={on("electrical")}>
          <path className="beam" d="M104 368L-60 330V450L104 384Z" fill="url(#beam)" stroke="none" />
          <path className="solid" d={HEADLAMP} /><path className="solid" d={TAILLAMP} />
          <path className="solid" d="M798 372H854V408H798Z" /><path d="M808 372v-7h10v7M834 372v-7h10v7M808 390h10M813 385v10M834 390h10" />
          <circle className="solid" cx="173" cy="392" r="12" /><path d="M167 392q3-7 6 0t6 0" />
          <circle className="solid" cx="480" cy="398" r="10" /><circle className="solid" cx="634" cy="398" r="10" /><path d="M480 388V336M634 388V336M466 336H494M620 336H648" />
          <path className="wire" d="M140 366C200 336 300 330 360 340C396 348 396 440 430 446H650C690 446 690 356 740 350C770 348 780 372 798 388M854 384C870 380 880 372 884 362M173 380C176 362 190 352 204 346M480 408V446M634 408V446" />
        </g>

        <g className={on("exhaust")}>
          <path d="M214 370C250 392 318 372 322 420M242 370C270 386 322 380 322 420M270 370C296 382 322 390 322 420" />
          <path strokeWidth="7" d="M322 416C324 452 326 470 356 472H404M486 472H548M606 472H650C680 472 676 398 735 396C786 394 776 466 796 466M872 468H912" />
          <rect className="solid" x="404" y="460" width="82" height="24" rx="11" /><path d="M424 460V484M466 460V484M436 466l8 12M446 466l8 12" />
          <rect className="solid" x="548" y="463" width="58" height="18" rx="9" />
          <rect className="solid" x="796" y="450" width="76" height="34" rx="14" /><path d="M810 460H858M810 474H858" />
          <g className="puffs">{[0, 1, 2].map((i) => <circle key={i} cx="926" cy="468" r="7" style={{ animationDelay: `${-i * 0.7}s` }} />)}</g>
        </g>

        {/* paint, faded out as the car leaves the floor */}
        <g className="paint" style={{ opacity: xray ? 0 : 1 }}>
          <path d={BODY} fill="url(#paint)" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
          <path d="M150 372C330 352 660 350 896 372C900 380 902 388 902 394C660 372 330 374 112 398C116 386 128 378 150 372Z" fill="#fff" fillOpacity=".55" />
          <path d="M326 446H664V460H326Z" fill="#33508a" fillOpacity=".5" />
          <g fill="url(#glass)" stroke="#0c2c68" strokeWidth="2.5" strokeLinejoin="round">{GLASS.map((d) => <path key={d} d={d} />)}</g>
          <path d="M452 288L426 323H462L494 272ZM612 264L596 323H610L628 265Z" fill="#fff" fillOpacity=".25" />
          <path d={DOORS} fill="none" stroke="#33508a" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" />
          <path d="M518 362h34v7h-34zM652 362h34v7h-34z" fill="#fff" stroke="#33508a" strokeOpacity=".6" strokeWidth="1.5" />
          <path d="M398 324C388 312 396 304 412 306C420 308 422 318 418 326Z" fill="#c4d4ef" stroke="#33508a" strokeWidth="1.5" />
          <path d={HEADLAMP} fill="#fff8dc" stroke="#33508a" strokeWidth="2" /><path d={TAILLAMP} fill="#d8362a" stroke="#7c1a12" strokeWidth="1.5" />
          <path d="M92 404H124L120 424H91ZM98 440H150L146 448H100Z" fill="#0c2c68" />
          <path d="M880 440H902L899 450H880Z" fill="#33508a" />
        </g>
        <g className="wheels">{wheels.map((x, i) => <g key={x} className={i === 0 ? "front-wheel" : undefined}><Wheel x={x} lit={active === "maintenance"} /></g>)}</g>

        {notes && (Object.keys(callouts) as ServiceId[]).map((id) => (
          <g key={id} className={`notes ${active === id ? "on" : ""}`} aria-hidden>
            {callouts[id].map((c) => {
              return (
                <g key={c.text.en}>
                  <path pathLength={1} d={`M${c.at[0]} ${c.at[1]}L${c.to[0]} ${c.to[1]}h${c.end ? -34 : 34}`} />
                  <circle cx={c.at[0]} cy={c.at[1]} r="5.5" />
                  <text x={c.to[0]} y={c.to[1] + (id === "exhaust" ? 27 : -11)} textAnchor={c.end ? "end" : "start"}>{c.text[lang]}</text>
                </g>
              );
            })}
          </g>
        ))}
      </g>
    </svg>
  );
}

const BODY = "M104 458C94 452 90 440 91 424C90 404 94 384 104 372C120 356 160 344 210 338C268 331 320 328 356 326C400 296 446 268 500 257C556 247 620 248 668 262C716 277 760 304 796 328C836 331 874 336 896 344C906 356 910 378 909 402C909 428 906 444 900 456L805 460A74 74 0 1 0 665 460L325 460A74 74 0 1 0 185 460Z";
const GLASS = [
  "M384 325C420 298 460 276 508 267L560 263L562 325Z",
  "M576 262.5C612 261 640 264 660 271C676 276 692 284 706 293L700 325H577Z",
  "M716 298C734 308 748 317 760 325H711Z",
];
const DOORS = "M398 330C391 370 394 412 402 446M569 330L571 446M704 330C704 352 690 374 670 392M330 446H660M356 326C340 334 330 344 326 356";
const HEADLAMP = "M106 374C124 360 150 352 178 349C172 364 150 375 113 382Z";
const TAILLAMP = "M862 340C880 340 892 342 897 346C902 354 905 364 906 376L880 373C870 363 864 352 862 340Z";

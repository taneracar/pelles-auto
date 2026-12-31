"use client";

import { useState, useSyncExternalStore } from "react";
import { copy } from "@/content/copy";
import { dropOffTimes, firstBookable, isoDay, isWeekend, monthGrid } from "@/lib/booking";
import type { Lang } from "@/lib/i18n";
import { emailjs, shop } from "@/lib/shop";
import { Sent } from "./Sent";
import { fieldsOf, useEmailForm } from "./useEmailForm";

const never = () => () => {};

export function BookingForm({ lang }: { lang: Lang }) {
  const t = copy[lang].appointments;
  const form = useEmailForm(emailjs.appointment);
  // The visitor's date, not the build date: empty until the browser takes over.
  const today = useSyncExternalStore(never, () => isoDay(new Date()), () => "");
  const [day, setDay] = useState("");
  const [offset, setOffset] = useState(0);
  const [missingDay, setMissingDay] = useState(false);

  if (form.state === "sent") {
    return <Sent title={t.sent} text={t.sentText} again={t.again} onAgain={() => { setDay(""); setOffset(0); form.reset(); }} />;
  }

  const locale = lang === "en" ? "en-US" : "es-US";
  const long = (d: Date) => d.toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric" });
  const first = today ? firstBookable(new Date(`${today}T00:00:00`)) : null;
  const month = first && new Date(first.getFullYear(), first.getMonth() + offset, 1);

  return (
    <form
      className="grid gap-12 lg:grid-cols-2 lg:gap-20"
      onSubmit={(e) => {
        e.preventDefault();
        if (!day) {
          setMissingDay(true);
          document.getElementById("calendar")?.scrollIntoView({ block: "center" });
          return;
        }
        form.send({ ...fieldsOf(e.currentTarget), date: day });
      }}
    >
      <div>
        <div id="calendar" role="group" aria-labelledby="day-label" className="min-h-[430px]">
          <div className="flex items-center justify-between">
            <h2 id="day-label" className="text-2xl!">{t.day}</h2>
            {month && (
              <div className="flex items-center gap-1">
                <button type="button" aria-label={t.prevMonth} disabled={offset === 0} onClick={() => setOffset(offset - 1)} className="grid size-11 place-items-center rounded-md hover:bg-sky disabled:opacity-30">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m15 5-7 7 7 7" /></svg>
                </button>
                <span aria-live="polite" className="min-w-36 text-center font-semibold first-letter:uppercase">{month.toLocaleDateString(locale, { month: "long", year: "numeric" })}</span>
                <button type="button" aria-label={t.nextMonth} disabled={offset === 5} onClick={() => setOffset(offset + 1)} className="grid size-11 place-items-center rounded-md hover:bg-sky disabled:opacity-30">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 5 7 7-7 7" /></svg>
                </button>
              </div>
            )}
          </div>
          {first && month && (
            <div key={offset} className="mt-4 grid max-w-[520px] grid-cols-7 gap-1 text-center">
              {Array.from({ length: 7 }, (_, i) => (
                <span key={i} aria-hidden className="py-2 text-sm text-soft">{new Date(2023, 0, i + 1).toLocaleDateString(locale, { weekday: "short" })}</span>
              ))}
              {monthGrid(month.getFullYear(), month.getMonth()).map((d, i) =>
                d ? (
                  <button
                    key={i} type="button" className="day" style={{ "--i": i } as React.CSSProperties}
                    disabled={d < first || isWeekend(d)}
                    aria-pressed={isoDay(d) === day}
                    aria-label={long(d)}
                    onClick={() => { setDay(isoDay(d)); setMissingDay(false); }}
                  >
                    {d.getDate()}
                  </button>
                ) : <span key={i} />,
              )}
            </div>
          )}
        </div>
        <p role="status" className={`mt-3 ${missingDay ? "font-semibold text-[#b3261e]" : ""}`}>
          {day ? <>{t.picked} <b>{long(new Date(`${day}T00:00:00`))}</b></> : t.pickDay}
        </p>
        <label className="field mt-7 max-w-[520px]">{t.time}
          <select name="time" required defaultValue="" className="input">
            <option value="" disabled>{t.chooseTime}</option>
            {dropOffTimes.map((x) => <option key={x}>{x}</option>)}
          </select>
        </label>
      </div>

      <div data-stagger className="grid content-start gap-5">
        <label className="field">{t.service}
          <small id="service-hint">{t.serviceHint}</small>
          <input name="service" required aria-describedby="service-hint" className="input" />
        </label>
        <label className="field">{t.vehicle}
          <small id="vehicle-hint">{t.vehicleHint}</small>
          <input name="vehicle" required aria-describedby="vehicle-hint" className="input" />
        </label>
        <h2 className="mt-6 text-2xl!">{t.about}</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="field">{t.firstName}<input name="firstName" required autoComplete="given-name" className="input" /></label>
          <label className="field">{t.lastName}<input name="lastName" required autoComplete="family-name" className="input" /></label>
          <label className="field">{t.phone}<input name="phone" type="tel" required autoComplete="tel" className="input" /></label>
          <label className="field">{t.email}<input name="email" type="email" required autoComplete="email" className="input" /></label>
        </div>
        <fieldset>
          <legend className="font-semibold">{t.method}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {([["any", t.any], ["phone", t.byPhone], ["email", t.byEmail]] as const).map(([value, label]) => (
              <label key={value} className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-md border-[1.5px] border-[#8896b0] px-4 transition-colors has-checked:border-blue has-checked:bg-sky">
                <input type="radio" name="contactMethod" value={value} defaultChecked={value === "any"} className="size-4 accent-blue" />{label}
              </label>
            ))}
          </div>
        </fieldset>
        <button disabled={form.state === "sending"} className="btn mt-3 bg-blue text-white hover:bg-deep">
          {form.state === "sending" ? copy[lang].form.sending : t.submit}
        </button>
        {form.state === "failed" && <p role="alert" className="font-semibold text-[#b3261e]">{copy[lang].form.failed} <a href={shop.tel} className="link">{shop.phone}</a></p>}
      </div>
    </form>
  );
}

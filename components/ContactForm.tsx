"use client";

import { copy } from "@/content/copy";
import type { Lang } from "@/lib/i18n";
import { emailjs, shop } from "@/lib/shop";
import { Sent } from "./Sent";
import { fieldsOf, useEmailForm } from "./useEmailForm";

export function ContactForm({ lang }: { lang: Lang }) {
  const t = copy[lang].contact;
  const form = useEmailForm(emailjs.contact);
  if (form.state === "sent") return <Sent title={t.sent} text={t.sentText} again={t.again} onAgain={form.reset} />;

  return (
    <form data-stagger className="grid gap-5" onSubmit={(e) => { e.preventDefault(); form.send(fieldsOf(e.currentTarget)); }}>
      <h2 className="mb-2">{t.form}</h2>
      <label className="field">{t.name}<input name="name" required autoComplete="name" className="input" /></label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field">{t.phone}<input name="phone" type="tel" required autoComplete="tel" className="input" /></label>
        <label className="field">{t.email}<input name="email" type="email" required autoComplete="email" className="input" /></label>
      </div>
      <label className="field">{t.subject}<input name="subject" className="input" /></label>
      <label className="field">{t.message}<textarea name="message" required className="input" /></label>
      <button disabled={form.state === "sending"} className="btn mt-2 justify-self-start bg-blue text-white hover:bg-deep">
        {form.state === "sending" ? copy[lang].form.sending : t.submit}
      </button>
      {form.state === "failed" && <p role="alert" className="font-semibold text-[#b3261e]">{copy[lang].form.failed} <a href={shop.tel} className="link">{shop.phone}</a></p>}
    </form>
  );
}

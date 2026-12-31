"use client";

import emailjs from "@emailjs/browser";
import { useState } from "react";
import { emailjs as account } from "@/lib/shop";

export type FormState = "idle" | "sending" | "sent" | "failed";

/** Sends named fields to an EmailJS template and tracks how it went. */
export function useEmailForm(template: string) {
  const [state, setState] = useState<FormState>("idle");
  async function send(fields: Record<string, string>) {
    setState("sending");
    try {
      await emailjs.send(account.service, template, fields, { publicKey: account.publicKey });
      setState("sent");
    } catch (error) {
      console.error("EmailJS:", error);
      setState("failed");
    }
  }
  return { state, send, reset: () => setState("idle") };
}

export const fieldsOf = (form: HTMLFormElement) =>
  Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v)]));

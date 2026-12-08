"use client";

import { useRef, useState, type FormEvent } from "react";
import { regions } from "@/lib/content";

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export function ContactForm({ endpoint }: { endpoint: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [help, setHelp] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const fields = [...form.querySelectorAll<Field>("input, select, textarea")];
    fields.forEach((f) => {
      const ok = f.checkValidity();
      f.toggleAttribute("aria-invalid", !ok);
      if (ok) f.removeAttribute("aria-describedby");
    });

    const bad = fields.find((f) => !f.checkValidity());
    if (bad) {
      bad.setAttribute("aria-describedby", "form-help");
      setHelp(
        bad.type === "email" && bad.value
          ? "That email looks incomplete. Write it as name@example.com."
          : "Please fill in your name, organisation, email and where you work.",
      );
      bad.focus();
      return;
    }

    if (!endpoint) {
      setHelp("Nothing was sent: this form is not connected yet.");
      return;
    }

    setBusy(true);
    try {
      const r = await fetch(endpoint, { method: "POST", body: new FormData(form) });
      setHelp(r.ok ? "Thanks. We’ll be in touch to arrange a time." : "That did not go through. Please try again in a minute.");
    } catch {
      setHelp("That did not go through. Please try again in a minute.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form ref={formRef} className="form" data-endpoint={endpoint} noValidate onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="f-org">Organisation</label>
        <input id="f-org" name="organisation" type="text" autoComplete="organization" required />
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required />
      </div>
      <div className="field">
        <label htmlFor="f-region">Where you work</label>
        <select id="f-region" name="region" required defaultValue="">
          <option value="" disabled>
            Choose
          </option>
          {regions.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="field field--wide">
        <label htmlFor="f-msg">What would you like help with?</label>
        <textarea id="f-msg" name="message" rows={4} />
      </div>
      <div className="form__foot">
        <button className="btn btn--primary" type="submit" aria-busy={busy}>
          Book a consultation
        </button>
        <p className="form__help" id="form-help" aria-live="polite">
          {help}
        </p>
      </div>
    </form>
  );
}

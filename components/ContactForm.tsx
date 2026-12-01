"use client";

import { FormEvent, type ReactNode, useState } from "react";
import { Icon, type IconName } from "@/components/Icons";

const fieldClass =
  "w-full rounded-xl border border-navy/15 bg-mist py-3.5 pr-4 pl-11 text-sm font-medium text-navy outline-none placeholder:text-[#8aa0ab] focus:border-sky focus:bg-white";

function Field({
  icon,
  children,
}: {
  icon: IconName;
  children: ReactNode;
}) {
  return (
    <label className="relative block">
      <Icon name={icon} className="pointer-events-none absolute top-1/2 left-4 z-10 h-4 w-4 -translate-y-1/2 text-sky" />
      {children}
    </label>
  );
}

function encodeForm(formData: FormData) {
  const params = new URLSearchParams();
  for (const [key, value] of formData.entries()) {
    params.append(key, String(value));
  }
  return params.toString();
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(false);
    setSubmitting(true);

    try {
      const form = event.currentTarget;
      const formData = new FormData(form);
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm(formData),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setSent(true);
      form.reset();
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-navy/10 bg-sky-soft px-6 py-12 text-center">
        <p className="text-2xl font-bold text-navy">Message received</p>
        <p className="mt-3 text-sm leading-7 font-medium text-muted">
          A coordinator will reply during the next working window. If the matter is urgent, call the duty desk.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setError(false);
          }}
          className="mt-6 text-sm font-bold text-sky underline decoration-amber underline-offset-4"
        >
          Send another note
        </button>
      </div>
    );
  }

  return (
    <form name="contact" method="POST" onSubmit={onSubmit} className="space-y-4">
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden" aria-hidden="true">
        <label>
          Don’t fill this out if you’re human:
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <Field icon="user">
        <span className="sr-only">Name</span>
        <input name="name" required placeholder="Name *" className={fieldClass} />
      </Field>
      <Field icon="mail">
        <span className="sr-only">Email address</span>
        <input type="email" name="email" required placeholder="Email Address *" className={fieldClass} />
      </Field>
      <Field icon="file">
        <span className="sr-only">Subject</span>
        <input name="subject" placeholder="Subject" className={fieldClass} />
      </Field>
      <label className="relative block">
        <span className="sr-only">Comment or message</span>
        <Icon name="message" className="pointer-events-none absolute top-4 left-4 z-10 h-4 w-4 text-sky" />
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Comment or Message *"
          className={`${fieldClass} resize-y`}
        />
      </label>
      <label className="flex items-center gap-3 rounded-xl border border-navy/15 bg-mist px-4 py-3 text-sm font-medium text-navy">
        <input type="checkbox" required className="h-4 w-4 accent-[#0b2a4a]" />
        I am not a robot
      </label>
      {error ? (
        <p className="text-sm font-medium text-[#b42318]" role="alert">
          Could not send the message. Please try again or call the duty desk.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={submitting}
        className="rounded-lg bg-navy px-6 py-3 text-sm font-bold tracking-wide text-white transition hover:bg-navy-deep disabled:cursor-wait disabled:opacity-80"
      >
        Send Message
      </button>
    </form>
  );
}

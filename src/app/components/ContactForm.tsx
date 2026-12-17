"use client";

import { FormEvent, useState } from "react";

// Your own EmailJS account. Without these the button opens the visitor's mail app.
const emailjs = {
  service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  key: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

type Labels = { placeholder: string; send: string; sent: string; failed: string; subject: string; body: string };

export default function ContactForm({ to, labels }: { to: string; labels: Labels }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    const message = `${labels.body} ${email}`;

    if (!emailjs.service || !emailjs.template || !emailjs.key) {
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(labels.subject)}&body=${encodeURIComponent(message)}`;
      return;
    }

    setState("sending");
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        service_id: emailjs.service,
        template_id: emailjs.template,
        user_id: emailjs.key,
        template_params: { user_name: email, user_email: email, message },
      }),
    }).catch(() => null);
    setState(response?.ok ? "sent" : "failed");
  }

  return (
    <div className="w-full max-w-xl">
      <form onSubmit={submit} className="flex gap-2">
        <label htmlFor="contact-email" className="sr-only">
          {labels.placeholder}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={labels.placeholder}
          className="h-12 min-w-0 flex-1 rounded-lg border border-line bg-ink/40 px-3 placeholder:text-white/60"
        />
        <button type="submit" disabled={state === "sending" || state === "sent"} className="btn disabled:opacity-60">
          {labels.send}
        </button>
      </form>
      <p role="status" className="mt-2 text-sm text-peach">
        {state === "sent" ? labels.sent : state === "failed" ? labels.failed : ""}
      </p>
    </div>
  );
}

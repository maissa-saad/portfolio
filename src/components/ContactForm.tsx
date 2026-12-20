"use client";

import { FormEvent, useState } from "react";
import { buttonBase, buttonVariants } from "@/components/Button";
import { CONTACT_LIMITS, validateContact } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "mt-2 w-full rounded-2xl border-2 border-blush-200 bg-white px-4 py-3 text-plum-900 placeholder:text-plum-700/50 focus:border-blush-400";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));

    const check = validateContact(payload);

    if (!check.ok) {
      setStatus("error");
      setFeedback(check.error);
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;

        setStatus("error");
        setFeedback(body?.error ?? "Something went wrong. Please try again.");
        return;
      }

      form.reset();
      setStatus("sent");
      setFeedback("Thank you! Your message has been sent.");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please check your connection and try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor="contact-name" className="font-semibold text-plum-900">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={CONTACT_LIMITS.name}
          required
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="font-semibold text-plum-900">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={CONTACT_LIMITS.email}
          required
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="font-semibold text-plum-900">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          maxLength={CONTACT_LIMITS.message}
          required
          className={fieldClass}
        />
      </div>

      {/* Honeypot: hidden from people, bots tend to fill it. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className={`${buttonBase} ${buttonVariants.primary} disabled:opacity-60`}
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>

        <p
          role="status"
          aria-live="polite"
          className={
            status === "error"
              ? "font-semibold text-blush-700"
              : "font-semibold text-plum-700"
          }
        >
          {feedback}
        </p>
      </div>
    </form>
  );
}

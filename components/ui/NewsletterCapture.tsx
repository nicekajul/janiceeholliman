"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterCapture({
  heading = "Join Janice's Readers",
  description = "Occasional notes on new releases, events, and behind-the-book stories. No spam, unsubscribe anytime.",
}: {
  heading?: string;
  description?: string;
}) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (company) {
      // Honeypot triggered — silently succeed without submitting.
      setStatus("success");
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;
    if (!endpoint) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="bg-accent-soft">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 py-14">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-lg">
            <h2 className="font-display text-2xl font-medium">{heading}</h2>
            <p className="mt-2 text-muted">{description}</p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
            noValidate
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-full border border-border bg-surface px-5 py-3 text-sm text-foreground placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2"
            />
            <input
              type="text"
              name="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
            >
              {status === "loading" ? "Joining…" : "Subscribe"}
            </button>
          </form>
        </div>
        <div aria-live="polite" className="mt-3 text-sm">
          {status === "success" && (
            <p className="text-accent">Thank you — you&apos;re on the list.</p>
          )}
          {status === "error" && (
            <p className="text-accent">
              Something went wrong. Please try again shortly.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

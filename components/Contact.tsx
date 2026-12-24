"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CopyButton } from "@/components/CopyButton";
import { GuestbookBoard } from "@/components/GuestbookBoard";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact({ hideHeading = false }: { hideHeading?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState("");

  const validateClient = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      next.name = "Enter between 2 and 80 characters.";
    }
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) ||
      trimmedEmail.length > 120
    ) {
      next.email = "Enter a valid email address.";
    }
    if (trimmedMessage.length < 10 || trimmedMessage.length > 2000) {
      next.message = "Message must be between 10 and 2000 characters.";
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          company_website: honeypot,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors({
            name: data.fieldErrors.name?.[0],
            email: data.fieldErrors.email?.[0],
            message: data.fieldErrors.message?.[0],
          });
        }
        setServerError(
          data.error || "Failed to send message. Please email directly."
        );
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setHoneypot("");
    } catch {
      setServerError("Network error while sending. Please email directly.");
      setStatus("error");
    }
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby={hideHeading ? undefined : "contact-heading"}
        aria-label={hideHeading ? "Contact form and direct channels" : undefined}
        className={`mx-auto max-w-[1440px] scroll-mt-24 px-[5%] sm:px-10 lg:px-[72px] xl:px-[96px] ${
          hideHeading
            ? "pb-16 pt-4 sm:pb-20"
            : "py-16 sm:py-20"
        }`}
      >
        {!hideHeading && (
          <div className="mb-10">
            <h1 id="contact-heading" className="section-heading text-[var(--fg)]">
              Con
              <span className="text-[#5A3A22] dark:text-[#C89B74]">tact.</span>
            </h1>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="flex flex-col justify-between rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-sans text-[22px] font-semibold tracking-[-0.015em] text-[var(--fg)]">Direct channels</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {PROFILE.status}. Fastest response via email or LinkedIn.
              </p>

              <div className="mt-6 space-y-3">
                <div className="type-mono-label flex items-center gap-1.5 text-[var(--muted)]">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>One-click email copy</span>
                </div>
                <CopyButton
                  variant="tactile"
                  value={PROFILE.email}
                  label={PROFILE.email}
                  copiedLabel="Copied to clipboard"
                />
              </div>
            </div>

            <div className="mt-8 border-t border-[var(--line)] pt-5">
              <div className="type-mono-label text-[var(--muted)]">Links</div>
              <ul className="mt-3 grid grid-cols-2 gap-2.5 text-sm">
                {[
                  PROFILE.links.github,
                  PROFILE.links.linkedin,
                  PROFILE.links.pypiClarify,
                  PROFILE.links.pypiClarifyMcp,
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={PROFILE.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
                  >
                    <span>Resume PDF</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Card: Wooden Texture Contact Form */}
          <div className="relative overflow-hidden rounded-2xl border border-[#5A3A22]/30 shadow-[0_12px_32px_rgba(0,0,0,0.2)] dark:border-[#C89B74]/25 lg:col-span-7">
            {/* Wooden texture background */}
            <Image
              alt="Wooden contact form surface"
              className="object-cover"
              fill
              src="/images/Group 3016528(1).png"
              unoptimized
            />

            {/* Subtle scrim for text contrast */}
            <div className="relative z-10 bg-black/25 p-6 backdrop-blur-[0.5px] sm:p-8">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 font-amatic"
              >
                {/* Honeypot field hidden from human users */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="company_website">Company website</label>
                  <input
                    id="company_website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[22px] font-bold uppercase tracking-[0.08em] text-[#F6F5F1] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-lg border border-[#5A3A22]/30 bg-[#F6F5F1]/90 px-3.5 py-2.5 text-[22px] font-bold tracking-[0.04em] text-[#1A1918] placeholder:text-[#5C5650]/80 focus:border-[#C89B74] focus:outline-none focus:ring-2 focus:ring-[#C89B74]/40 dark:bg-[#121215]/85 dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]"
                    />
                    {errors.name && (
                      <p className="mt-1 font-mono text-xs text-[#FCA5A5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-[22px] font-bold uppercase tracking-[0.08em] text-[#F6F5F1] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={120}
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-lg border border-[#5A3A22]/30 bg-[#F6F5F1]/90 px-3.5 py-2.5 text-[22px] font-bold tracking-[0.04em] text-[#1A1918] placeholder:text-[#5C5650]/80 focus:border-[#C89B74] focus:outline-none focus:ring-2 focus:ring-[#C89B74]/40 dark:bg-[#121215]/85 dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]"
                    />
                    {errors.email && (
                      <p className="mt-1 font-mono text-xs text-[#FCA5A5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <label
                      htmlFor="contact-message"
                      className="text-[22px] font-bold uppercase tracking-[0.08em] text-[#F6F5F1] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
                    >
                      Message
                    </label>
                    <span className="text-[18px] font-bold tracking-[0.06em] text-[#F6F5F1]/90 tabular-nums drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                      {message.length}/2000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    minLength={10}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, project scope, or timeline."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full resize-y rounded-lg border border-[#5A3A22]/30 bg-[#F6F5F1]/90 px-3.5 py-2.5 text-[22px] font-bold leading-snug tracking-[0.04em] text-[#1A1918] placeholder:text-[#5C5650]/80 focus:border-[#C89B74] focus:outline-none focus:ring-2 focus:ring-[#C89B74]/40 dark:bg-[#121215]/85 dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]"
                  />
                  {errors.message && (
                    <p className="mt-1 font-mono text-xs text-[#FCA5A5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#1A1918] px-6 py-2.5 text-[22px] font-bold tracking-[0.06em] text-[#ECEBE6] shadow-md transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#F4F4F5] dark:text-[#09090B]"
                  >
                    <span>
                      {status === "submitting" ? "Sending..." : "Send Message"}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </button>

                  <div aria-live="polite" className="text-xs">
                    {status === "success" && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[#F6F5F1] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                        <CheckCircle2 className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                        <span>Message received. Thank you.</span>
                      </span>
                    )}
                    {status === "error" && serverError && (
                      <span className="font-mono text-[#FCA5A5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                        {serverError}
                      </span>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        <GuestbookBoard />
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Soumik Kar for software engineering internships, AI systems work, or open-source collaboration.",
};

export default function ContactPage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <header className="mx-auto max-w-[1440px] px-[5%] pb-6 pt-10 sm:px-10 sm:pt-14 lg:px-[72px] xl:px-[96px]">
        <p className="type-mono-label text-[var(--accent)]">
          {PROFILE.status}
        </p>
        <h1 className="mt-3 font-sans text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--fg)]">
          Let&apos;s build{" "}
          <span className="text-[var(--accent)]">something dependable.</span>
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
          Reach out directly via email or send project scope, role details, or
          collaboration notes through the validated message form below.
        </p>
      </header>

      <Contact hideHeading />
    </div>
  );
}

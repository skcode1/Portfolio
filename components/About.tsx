import Image from "next/image";
import { PROFILE } from "@/data/profile";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1120px] scroll-mt-20 border-t border-[var(--border-subtle)] px-6 py-16 sm:py-20"
    >
      <div className="mb-10">
        <p className="type-mono-label text-accent">Background</p>
        <h2 id="about-heading" className="type-h2 mt-2 text-fg">
          About &amp; Credentials
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Narrative + Secondary Portrait */}
        <div className="rounded-card border border-line bg-surface p-6 shadow-card lg:col-span-7">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="relative aspect-square w-full max-w-[200px] shrink-0 overflow-hidden rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              <Image
                src="/soumik-about.webp"
                alt="Soumik Kar secondary portrait"
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>

            <div>
              <div className="type-mono-label text-muted">
                {PROFILE.domains.join(" · ")}
              </div>
              <p className="mt-3 text-base leading-relaxed text-fg/95">
                {PROFILE.aboutNarrative}
              </p>
            </div>
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="flex flex-col gap-3 lg:col-span-5">
          <div className="rounded-card border border-line bg-surface p-6 shadow-card">
            <h3 className="type-mono-label text-muted">Education</h3>
            <ul className="mt-4 space-y-3.5">
              {PROFILE.education.map((edu) => (
                <li
                  key={`${edu.degree}-${edu.institution}`}
                  className="flex items-start justify-between gap-4 border-b border-line pb-3 last:border-b-0 last:pb-0"
                >
                  <div>
                    <div className="text-sm font-semibold text-fg">
                      {edu.degree}
                    </div>
                    <div className="text-xs text-muted">{edu.institution}</div>
                  </div>
                  <div className="shrink-0 text-right font-mono text-xs">
                    <div className="text-fg">{edu.grade}</div>
                    <div className="text-muted">{edu.period}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border border-line bg-surface p-6 shadow-card">
            <h3 className="type-mono-label text-muted">Certifications</h3>
            <ul className="mt-4 space-y-3.5">
              {PROFILE.certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-start justify-between gap-4 border-b border-line pb-3 last:border-b-0 last:pb-0"
                >
                  <div>
                    <div className="text-sm font-medium text-fg">
                      {cert.title}
                    </div>
                    <div className="text-xs text-muted">{cert.issuer}</div>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted">
                    {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

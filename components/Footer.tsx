"use client";

import Link from "next/link";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-20 w-full bg-[#ECEBE6] text-[#1A1918] dark:bg-[#09090B] dark:text-[#F4F4F5]">
      <div className="mx-auto max-w-[1440px] px-[5%] pb-14 pt-16 sm:px-10 lg:px-[72px] xl:px-[96px]">
        {/* Band 1: Editorial CTA */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Bring me the
              <span className="block text-[#5A3A22] dark:text-[#C89B74]">
                hard problem.
              </span>
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 md:col-span-5">
            <p className="max-w-[42ch] text-[14.5px] leading-relaxed text-[#5C5650] dark:text-[#A1A1AA]">
              Always open to conversations about AI/ML systems, full-stack
              engineering, and open-source work — especially problems without an
              obvious answer yet.
            </p>

            <Link
              className="inline-flex items-center gap-2 bg-[#1A1918] px-5 py-2.5 text-[13px] font-medium text-[#ECEBE6] transition-opacity hover:opacity-85 dark:bg-[#F4F4F5] dark:text-[#09090B]"
              href="/contact"
            >
              <span>Get in touch</span>
              <span aria-hidden="true">→</span>
            </Link>

            <div className="flex flex-wrap items-center gap-4 font-mono text-[12px]">
              <a
                href={PROFILE.links.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#1A1918]/40 pb-0.5 transition-colors hover:border-[#5A3A22] hover:text-[#5A3A22] dark:border-white/30 dark:hover:border-[#C89B74] dark:hover:text-[#C89B74]"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.links.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#1A1918]/40 pb-0.5 transition-colors hover:border-[#5A3A22] hover:text-[#5A3A22] dark:border-white/30 dark:hover:border-[#C89B74] dark:hover:text-[#C89B74]"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#1A1918]/40 pb-0.5 transition-colors hover:border-[#5A3A22] hover:text-[#5A3A22] dark:border-white/30 dark:hover:border-[#C89B74] dark:hover:text-[#C89B74]"
              >
                Resume PDF ↗
              </a>
            </div>
          </div>
        </div>

        {/* Band 2: 4-Column Sitemap */}
        <div className="mt-20 grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B6560] dark:text-[#A1A1AA]">
              © 2026 Soumik Kar
            </p>
            <p className="mt-2 text-[13px] text-[#6B6560] dark:text-[#A1A1AA]">
              Built in Chennai. AI, systems, and code.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B6560] dark:text-[#71717A]">
              Projects
            </p>
            <ul className="mt-3 space-y-2 text-[13.5px]">
              <li>
                <Link
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                  href="/projects/clarify-ai"
                >
                  Clarify-AI
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                  href="/projects/virex-logi"
                >
                  VIREX LOGI
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                  href="/projects/equiscale"
                >
                  EquiScale
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                  href="/projects/nldb-engine"
                >
                  NLDB Engine
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B6560] dark:text-[#71717A]">
              Pages
            </p>
            <ul className="mt-3 space-y-2 text-[13.5px]">
              <li>
                <Link
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                  href="/"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                  href="/about"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                  href="/projects"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                  href="/stack"
                >
                  Stack
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                  href="/experience"
                >
                  Experience
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B6560] dark:text-[#71717A]">
              More
            </p>
            <ul className="mt-3 space-y-2 text-[13.5px]">
              <li>
                <Link
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                  href="/contact"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                >
                  Resume PDF
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.links.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.links.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

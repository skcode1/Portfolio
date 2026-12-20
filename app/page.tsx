import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Principles } from "@/components/Principles";
import { Stack } from "@/components/Stack";
import { Experience } from "@/components/Experience";
import { Archive } from "@/components/Archive";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CommandPalette } from "@/components/CommandPalette";

export default function HomePage() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]"
    >
      {/* Above-the-fold 100dvh intro frame */}
      <div className="flex min-h-screen min-h-[100dvh] flex-col justify-between">
        {/* 1. Top Navigation Bar */}
        <Navbar />

        {/* 2. Hero / Intro Block */}
        <Hero />
      </div>

      <main id="main-content">
        {/* 3. Featured Work & Compact Project Index */}
        <FeaturedWork />

        {/* 4. Lab: Focus, Principles, Architecture & Stack */}
        <Principles />
        <Stack />

        {/* 5. Open Source, Experience & Repository Archive */}
        <div id="open-source" className="scroll-mt-20">
          <Experience />
          <Archive />
        </div>

        {/* 6. About & Credentials */}
        <About />

        {/* 7. Contact & Footer */}
        <Contact />
      </main>

      <CommandPalette />
    </div>
  );
}

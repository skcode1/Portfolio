import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Principles } from "@/components/Principles";
import { Stack } from "@/components/Stack";
import { Experience } from "@/components/Experience";
import { Archive } from "@/components/Archive";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* 1. Hero / Intro Block (100dvh full-viewport lock) */}
      <Hero />

      {/* 2. Dynamic Notched-Folder Projects Preview */}
      <ProjectsSection mode="preview" />

      {/* 3. Lab: Focus, Principles, Architecture & Stack */}
      <Principles />
      <Stack />

      {/* 4. Open Source, Experience & Repository Archive */}
      <div id="open-source" className="scroll-mt-24">
        <Experience />
        <Archive />
      </div>

      {/* 5. About & Credentials */}
      <About />

      {/* 6. Contact & Footer */}
      <Contact />
    </div>
  );
}

import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { Principles } from "@/components/Principles";
import { ProofSection } from "@/components/ProofSection";
import { Stack } from "@/components/Stack";
import { Experience } from "@/components/Experience";
import { Archive } from "@/components/Archive";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* 1. HOME (#top) */}
      <Hero />

      {/* 2. ABOUT (#about) */}
      <AboutSection />
      <Principles />

      {/* 3. PROJECTS (#work) */}
      <ProofSection />

      {/* 4. STACK (#stack) */}
      <Stack />

      {/* 5. EXPERIENCE (#experience) */}
      <Experience />
      <div id="open-source" className="scroll-mt-24">
        <Archive />
      </div>

      {/* 6. CONTACT (#contact) */}
      <Contact />
    </div>
  );
}

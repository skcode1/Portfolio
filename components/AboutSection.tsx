import Image from "next/image";
import { AboutMediaWidget } from "@/components/AboutMediaWidget";
import { AboutFolders } from "@/components/AboutFolders";

export function AboutSection({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  return (
    <section
      id="about"
      aria-labelledby={showHeading ? "about-heading" : undefined}
      aria-label={showHeading ? undefined : "About Soumik Kar"}
      className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-[var(--line)] px-[5%] py-16 sm:px-10 sm:py-20 lg:px-[72px] xl:px-[96px]"
    >
      {showHeading && (
        <h2
          id="about-heading"
          className="mb-8 font-sans text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-[var(--fg)]"
        >
          About.
        </h2>
      )}

      {/* Top 2-Column Bento: Bio Card (left 8 cols) + CD Player Widget (right 4 cols) */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="relative aspect-[850/512] w-full self-start overflow-hidden rounded-[20px] border border-black/5 bg-[#F4F1EC] shadow-[0_10px_28px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-[#141418] lg:col-span-8">
          <Image
            src="/images/Group 20.png"
            alt="Soumik Kar sketch portrait and bio — Chennai, Tamil Nadu, India"
            fill
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-4">
          <AboutMediaWidget />
        </div>
      </div>

      {/* Bottom 3-Column Notebook Folders */}
      <AboutFolders />
    </section>
  );
}

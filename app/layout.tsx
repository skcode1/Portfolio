import type { Metadata, Viewport } from "next";
import {
  Amatic_SC,
  Caveat,
  JetBrains_Mono,
  Oswald,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { CommandPalette } from "@/components/CommandPalette";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-condensed",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
  display: "swap",
});

const amaticSc = Amatic_SC({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-amatic",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://soumikkar.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Soumik Kar — AI & Full-Stack Engineer",
    template: "%s — Soumik Kar",
  },
  description:
    "Builder. Thinker. Tinkerer. I build software that ships—end to end. Full-stack systems, guarded LLM orchestration, computer vision pipelines, and resilient backend infrastructure.",
  keywords: [
    "Soumik Kar",
    "AI & Full-Stack Engineer",
    "Clarify AI",
    "MariScope",
    "NLDB Engine",
    "EquiScale",
    "VIREX LOGI",
    "ONNX Runtime",
    "SRMIST",
  ],
  authors: [{ name: "Soumik Kar", url: "https://github.com/skcode1" }],
  creator: "Soumik Kar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: "Soumik Kar — AI & Full-Stack Engineer",
    description:
      "I build software that ships—end to end. Full-stack systems, guarded LLM orchestration, and computer vision pipelines.",
    siteName: "Soumik Kar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soumik Kar — AI & Full-Stack Engineer",
    description: "Builder. Thinker. Tinkerer. AI & Full-Stack Engineer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ECEBE6" },
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){var m=document.cookie.match(/(?:^|;\\s*)theme=(dark|light)/);if(m){t=m[1];}}if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;var meta=document.querySelector('meta[name="theme-color"]');if(meta){meta.setAttribute('content',t==='dark'?'#09090B':'#ECEBE6');}}catch(e){document.documentElement.dataset.theme='light';document.documentElement.style.colorScheme='light';}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${oswald.variable} ${caveat.variable} ${amaticSc.variable}`}
    >
      <head>
        <meta name="theme-color" content="#ECEBE6" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--fg)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:bg-[var(--fg)] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--bg)]"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <CommandPalette />
      </body>
    </html>
  );
}

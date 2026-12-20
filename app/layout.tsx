import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://soumikkar.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Soumik Kar — Systems & AI Engineer",
    template: "%s — Soumik Kar",
  },
  description:
    "Builder. Researcher. Explorer. Computer Science undergraduate at SRMIST building full-stack logistics platforms, actuarial pricing engines, and computer vision pipelines.",
  keywords: [
    "Soumik Kar",
    "Systems & AI Engineer",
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
    title: "Soumik Kar — Systems & AI Engineer",
    description:
      "Clean architecture. Real systems. Production AI pipelines, actuarial pricing engines, and full-stack platforms.",
    siteName: "Soumik Kar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soumik Kar — Systems & AI Engineer",
    description:
      "Builder. Researcher. Explorer. Clean architecture. Real systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF8F3" },
    { media: "(prefers-color-scheme: dark)", color: "#171614" },
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('editorial-theme');var r=t==='dark'?'dark':'light';document.documentElement.dataset.theme=r;var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',r==='dark'?'#171614':'#FBF8F3');}}catch(e){document.documentElement.dataset.theme='light';}})();`;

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
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="theme-color" content="#FBF8F3" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-[var(--text-primary)] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--bg-canvas)]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

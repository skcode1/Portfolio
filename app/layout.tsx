import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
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
    default: "Soumik Kar — AI & Full-Stack Engineer",
    template: "%s — Soumik Kar",
  },
  description:
    "Computer Science undergraduate at SRMIST building production AI pipelines, distributed backends, and full-stack applications. Author of clarify-ai and clarify-ai-mcp on PyPI.",
  keywords: [
    "Soumik Kar",
    "AI Engineer",
    "Full-Stack Engineer",
    "clarify-ai",
    "clarify-ai-mcp",
    "ONNX Runtime",
    "FastAPI",
    "Next.js",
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
      "AI and backend systems that ship lean. Production AI pipelines, distributed backends, and full-stack applications.",
    siteName: "Soumik Kar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soumik Kar — AI & Full-Stack Engineer",
    description:
      "AI and backend systems that ship lean. Two packages on PyPI. Top 100 of 4,400+ teams at Guidewire DevTrails.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ECEBE6" },
    { media: "(prefers-color-scheme: dark)", color: "#181A1F" },
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var r;if(t==='dark'){r='dark';}else if(t==='light'){r='light';}else if(t==='system'){r=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}else{r='light';}document.documentElement.dataset.theme=r;var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',r==='light'?'#ECEBE6':'#181A1F');}}catch(e){document.documentElement.dataset.theme='light';}})();`;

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
      className={`${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="theme-color" content="#ECEBE6" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--fg)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-tag focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

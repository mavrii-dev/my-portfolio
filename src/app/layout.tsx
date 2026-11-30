import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { IntroLoader } from "@/components/intro-loader";
import { BackToTop } from "@/components/back-to-top";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = "Mavrii — AI/ML builder & experimenter";
const ogDescription =
  "Exploring machine learning, LLMs, and autonomous AI systems — one project at a time.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Mavrii",
  },
  description: site.description,
  applicationName: "Mavrii",
  authors: [{ name: "Mavrii", url: site.github }],
  creator: "Mavrii",
  category: "technology",
  keywords: [
    "Mavrii",
    "AI engineer",
    "machine learning",
    "LLM",
    "autonomous agents",
    "Python developer",
    "AI portfolio",
    "open source",
    "LangGraph",
    "Hugging Face",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Mavrii",
    title,
    description: ogDescription,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Mavrii — AI/ML builder and experimenter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: ogDescription,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f0e8" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0c" },
  ],
};

const introScript = `try{if(sessionStorage.getItem("mavrii-intro")==="1"){document.documentElement.classList.add("intro-seen")}else{sessionStorage.setItem("mavrii-intro","1")}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-svh bg-paper text-ink antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-paper"
            >
              Skip to content
            </a>
            <div className="noise" aria-hidden="true" />
            <IntroLoader />
            {children}
            <BackToTop />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { IntroLoader } from "@/components/intro-loader";
import { AskMavrii } from "@/components/ask-mavrii";
import { BackToTop } from "@/components/back-to-top";
import { LanguageProvider } from "@/components/language-provider";
import { SkipLink } from "@/components/skip-link";
import { ThemeProvider } from "@/components/theme-provider";
import { en } from "@/lib/i18n";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";
import { Analytics } from "@vercel/analytics/next";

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

const title = en.meta.title;
const ogDescription = en.meta.ogDescription;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Mavrii",
  },
  description: en.site.description,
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

export default function RootLayout({ children }: LayoutProps<"/">) {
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
        <LanguageProvider>
          <ThemeProvider>
            <SkipLink />
            <div className="noise" aria-hidden="true" />
            <IntroLoader />
            {children}
            <BackToTop />
            <AskMavrii />
          </ThemeProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}

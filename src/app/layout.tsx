import type { Metadata, Viewport } from "next";
import { Fraunces, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { AskLauncher } from "@/components/ask-launcher";
import { LanguageProvider } from "@/components/language-provider";
import { SkipLink } from "@/components/skip-link";
import { SmoothScroll } from "@/components/immersive/smooth-scroll";
import { ThemeProvider } from "@/components/theme-provider";
import { en } from "@/lib/i18n";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
  description: en.meta.description,
  applicationName: "Mavrii",
  authors: [{ name: "Mavrii", url: site.github }],
  creator: "Mavrii",
  category: "technology",
  keywords: [
    "Mavrii",
    "Ali",
    "AI engineer",
    "machine learning",
    "LLM",
    "AI agents",
    "retrieval augmented generation",
    "Python developer",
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
        alt: "Mavrii — AI engineer",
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
    { media: "(prefers-color-scheme: light)", color: "#f7f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0c10" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${fraunces.variable} ${geistMono.variable}`}
    >
      <body className="min-h-svh bg-paper text-ink antialiased">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <LanguageProvider>
          <ThemeProvider>
            <SmoothScroll />
            <SkipLink />
            {children}
            <AskLauncher />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

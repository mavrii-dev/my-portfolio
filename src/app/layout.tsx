import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AskLauncher } from "@/components/ask-launcher";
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
    { media: "(prefers-color-scheme: light)", color: "#f7f7f8" },
    { media: "(prefers-color-scheme: dark)", color: "#08090b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-svh bg-paper text-ink antialiased">
        <LanguageProvider>
          <ThemeProvider>
            <SkipLink />
            {children}
            <AskLauncher />
          </ThemeProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next"
import { GeistMono } from "geist/font/mono"
import { Yellowtail } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { UiFeedbackProvider } from "@/hooks/use-ui-feedback"
import { MotionProvider } from "@/components/common/motion-provider"
import { ErrorBoundary } from "@/components/error-boundary"
import { LenisSmoothScroll } from "@/components/lenis-smooth-scroll"
import { UserCursor } from "@/components/common/user-cursor"
import { SiteShell } from "@/components/layout/site-shell"
import StructuredData from "@/components/structured-data"
import { links, profile } from "@/lib/content/profile"
import {
  siteUrl,
  socialPreviewDescription,
  socialPreviewImage,
  socialPreviewTitle,
} from "@/lib/content/site"

/** The navbar wordmark only. Brush script, Apache 2.0 licensed. */
const yellowtail = Yellowtail({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-yellowtail",
})

const description = socialPreviewDescription

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: socialPreviewTitle,
    template: `%s | ${profile.name}`,
  },
  description,
  keywords: [
    profile.name,
    profile.handle,
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "Software Engineer",
    "Graphic Designer",
    "Sketch Artist",
    "VIT Pune",
    "Pune",
    "India",
    "Developer Portfolio",
  ],
  authors: [{ name: profile.name, url: links.github }],
  creator: profile.name,
  publisher: profile.name,
  generator: "Next.js",
  applicationName: `${profile.name} Portfolio`,
  referrer: "origin-when-cross-origin",
  alternates: { canonical: siteUrl },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${profile.name} Portfolio`,
    title: socialPreviewTitle,
    description,
    images: [
      { ...socialPreviewImage, type: "image/png" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: links.xHandle,
    creator: links.xHandle,
    title: socialPreviewTitle,
    description,
    images: [socialPreviewImage],
  },
  icons: {
    icon: "/favicon?v=4",
    shortcut: "/favicon?v=4",
    apple: "/favicon?v=4",
  },
  category: "technology",
  classification: "Portfolio Website",
  other: {
    "contact:email": profile.email,
    "contact:country_name": "India",
    "contact:region": "Maharashtra",
    "contact:locality": "Pune",
    "twitter:url": siteUrl,
    "twitter:image:alt": socialPreviewImage.alt,
    "whatsapp:image": socialPreviewImage.url,
    "whatsapp:title": socialPreviewTitle,
    "whatsapp:description": description,
  },
}

export const viewport: Viewport = {
  themeColor: [
    // Match --base in globals.css: the cream paper and the warm ink.
    { media: "(prefers-color-scheme: light)", color: "#f7f3ea" },
    { media: "(prefers-color-scheme: dark)", color: "#14110d" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistMono.variable} ${yellowtail.variable}`}
    >
      <head>
        {/* Satoshi lives on Fontshare, not Google Fonts, so next/font
            cannot self-host it. The `@variable` sheet ends with a
            300..900 face; declared last, it wins font matching for every
            weight, so one file covers the lot - including the 600 that
            the static weights skip. */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="preconnect"
          href="https://cdn.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f%5B%5D=satoshi@variable&display=swap"
        />
        <StructuredData />
      </head>
      <body className="min-h-dvh font-sans antialiased">
        <ErrorBoundary>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <MotionProvider>
              <UiFeedbackProvider>
                <LenisSmoothScroll />
                <UserCursor />
                <SiteShell>{children}</SiteShell>
              </UiFeedbackProvider>
            </MotionProvider>
          </ThemeProvider>
        </ErrorBoundary>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}

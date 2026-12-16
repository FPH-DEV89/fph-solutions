import type { Metadata } from "next"
import { Geist, Geist_Mono, Bricolage_Grotesque } from "next/font/google"
import "./globals.css"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import CookieBanner from "@/components/CookieBanner"
import AnalyticsWithConsent from "@/components/AnalyticsWithConsent"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "FPH Solutions — Solutions logicielles sur mesure",
    template: "%s — FPH Solutions",
  },
  description:
    "Applications web sur mesure avec Next.js, React et TypeScript. Solutions SAV, sites vitrine, automatisation et IA. Portfolio de Florian Philibert.",
  keywords: [
    "développement web",
    "Next.js",
    "React",
    "TypeScript",
    "portfolio",
    "SAV",
    "solution logicielle",
    "FPH Solutions",
    "Florian Philibert",
  ],
  authors: [{ name: "Florian Philibert" }],
  creator: "FPH Solutions",
  icons: {
    icon: "/favicon.png",
    apple: "/icon-192.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "FPH Solutions",
    title: "FPH Solutions — Solutions logicielles sur mesure",
    description:
      "Applications web sur mesure avec Next.js, React et TypeScript.",
    url: "https://fph-solutions.com",
    images: [
      {
        url: "https://fph-solutions.com/og-default.png",
        width: 1200,
        height: 630,
        alt: "FPH Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FPH Solutions — Solutions logicielles sur mesure",
    description:
      "Applications web sur mesure avec Next.js, React et TypeScript.",
    images: ["https://fph-solutions.com/og-default.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FPH Solutions",
    url: "https://fph-solutions.com",
    logo: "https://fph-solutions.com/favicon.ico",
    description:
      "Solutions logicielles sur mesure — Next.js, React, TypeScript. Applications SAV, sites vitrine, automatisation et IA.",
    founder: {
      "@type": "Person",
      name: "Florian Philibert",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "contact@fph-solutions.com",
      contactType: "sales",
      availableLanguage: ["French", "English"],
    },
    sameAs: [
      "https://github.com/FPH-DEV89",
    ],
  }
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} ${display.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme !== 'dark') {
                  document.documentElement.classList.remove('dark')
                } else {
                  document.documentElement.classList.add('dark')
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground"
        >
          Aller au contenu
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main id="contenu" className="flex flex-col">{children}</main>
        <Footer />
        <CookieBanner />
        <AnalyticsWithConsent />
      </body>
    </html>
  )
}

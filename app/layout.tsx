import { GoogleAnalytics } from '@next/third-parties/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Caveat, Geist } from 'next/font/google'
import { ViewTransition } from 'react'

import './styles/global.css'

import Header from './components/header'
import Footer from './components/footer'
import JsonLd from './components/json-ld'
import QClayMotion from './components/qclay-motion'
import {
  createJsonLdGraph,
  defaultOpenGraphImage,
  personJsonLd,
  professionalServiceJsonLd,
  siteConfig,
  websiteJsonLd,
} from './lib/seo'

const handwriting = Caveat({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-handwriting',
  display: 'swap',
})

// next/font's generated Arial fallback runs ~2.6% wider than Geist on this
// site's French copy, so long headings wrapped one line longer until Geist
// arrived, then jumped up. The metric-matched face is in global.css.
const display = Geist({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: false,
  fallback: ['Geist Metric Fallback'],
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      data-theme="corporate"
      className={`${handwriting.variable} ${display.variable}`}
    >
      <body>
        <JsonLd
          data={createJsonLdGraph([
            personJsonLd,
            websiteJsonLd,
            professionalServiceJsonLd,
          ])}
        />
        <a
          href="#contenu"
          className="sr-only z-[60] rounded-lg bg-white px-4 py-2 text-sm font-medium text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <Header />
        <QClayMotion />
        <div id="contenu" tabIndex={-1} className="outline-none" />
        <ViewTransition name="page">{children}</ViewTransition>
        <Footer />
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
      {process.env.GOOGLE_ANALYTICS_ID && (
        <GoogleAnalytics gaId={process.env.GOOGLE_ANALYTICS_ID} />
      )}
    </html>
  )
}

export const viewport: Viewport = {
  // The page background at the very top, so the browser bar blends in.
  themeColor: '#0d0e10',
  colorScheme: 'dark',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.defaultTitle,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? {
        google: process.env.GOOGLE_SITE_VERIFICATION,
      }
    : undefined,
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: 'website',
    images: [defaultOpenGraphImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    creator: siteConfig.twitterHandle,
    images: [defaultOpenGraphImage.url],
  },
  alternates: {
    canonical: siteConfig.url,
    types: {
      'application/rss+xml': [
        {
          url: '/blog/rss.xml',
          title: 'Guides de Benoit Bruynbroeck',
        },
      ],
    },
  },
  category: 'technology',
}

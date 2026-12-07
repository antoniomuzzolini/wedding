import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import Navigation from '@/components/Navigation'

// Playfair Display (SIL Open Font License) incluso nel progetto: la build non
// dipende da Google Fonts. File variabile (pesi 400-900), sottoinsieme latino.
const playfairDisplay = localFont({
  src: './fonts/PlayfairDisplay-latin-variable.woff2',
  weight: '400 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-playfair',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://your-domain.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'The Puzzles Wedding - Matrimonio Francesca e Antonio',
    template: '%s | The Puzzles Wedding'
  },
  description: 'Francesca Poles e Antonio Muzzolini si sono sposati il 13 Settembre 2026 a Villa Caiselli, Pavia di Udine. Grazie per aver festeggiato con noi: qui trovate le foto del matrimonio e del viaggio di nozze.',
  keywords: ['matrimonio', 'wedding', 'Francesca Poles', 'Antonio Muzzolini', 'Villa Caiselli', 'Pavia di Udine', '13 Settembre 2026', 'foto matrimonio', 'viaggio di nozze'],
  authors: [{ name: 'Francesca Poles e Antonio Muzzolini' }],
  creator: 'Francesca Poles e Antonio Muzzolini',
  publisher: 'Francesca Poles e Antonio Muzzolini',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'The Puzzles Wedding',
  },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: siteUrl,
    siteName: 'The Puzzles Wedding',
    title: 'The Puzzles Wedding - Matrimonio Francesca e Antonio',
    description: 'Grazie per aver festeggiato con noi il 13 Settembre 2026 a Villa Caiselli: guarda le foto del matrimonio e del viaggio di nozze',
    images: [
      {
        url: '/images/welcome.jpg',
        width: 2000,
        height: 1125,
        alt: 'Francesca e Antonio - Il nostro matrimonio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Puzzles Wedding - Matrimonio Francesca e Antonio',
    description: 'Grazie per aver festeggiato con noi il 13 Settembre 2026: guarda le foto!',
    images: ['/images/welcome.jpg'],
  },
  // Sito privato: non indicizzare su Google e sugli altri motori di ricerca
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
}

export const viewport: Viewport = {
  themeColor: '#3d7a62',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://your-domain.com'
  
  // Structured Data for Wedding Event
  const weddingStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: 'Matrimonio Francesca Poles e Antonio Muzzolini',
    description: 'Il matrimonio di Francesca e Antonio',
    startDate: '2026-09-13T12:00:00+02:00',
    endDate: '2026-09-13T23:59:59+02:00',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'Villa Caiselli',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Via della Ferrovia 8',
        addressLocality: 'Pavia di Udine',
        addressRegion: 'UD',
        addressCountry: 'IT',
      },
    },
    organizer: {
      '@type': 'Person',
      name: 'Francesca Poles e Antonio Muzzolini',
    },
    image: `${siteUrl}/images/welcome.jpg`,
  }

  const organizationStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'The Puzzles Wedding',
    url: siteUrl,
    logo: `${siteUrl}/icon-512.png`,
  }

  return (
    <html lang="it" className={`h-full ${playfairDisplay.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(weddingStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData) }}
        />
      </head>
      <body className="min-h-screen flex flex-col relative font-playfair">
        {/* Background image wrapper */}
        <div 
          className="site-bg fixed inset-0 z-0"
        />
        <Navigation />
        <main className="flex-grow relative z-10">{children}</main>
      </body>
    </html>
  )
}

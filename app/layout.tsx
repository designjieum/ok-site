import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono } from 'next/font/google'
import { SITE } from '@/lib/content'
import './globals.css'

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-plex-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: '/' },
  icons: { apple: '/apple-touch-icon.png' },
  verification: { other: { 'naver-site-verification': SITE.naverVerification } },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/',
    siteName: SITE.brand,
    title: SITE.title,
    description: SITE.description,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: SITE.brand }],
  },
}

export const viewport: Viewport = {
  themeColor: '#0e2350',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Plumber',
  name: SITE.brand,
  alternateName: SITE.legalName,
  url: SITE.url,
  telephone: SITE.phone,
  image: `${SITE.url}/og-image.jpg`,
  logo: `${SITE.url}/icon-512.png`,
  description: SITE.description,
  areaServed: [
    ...SITE.areas.map((a) => ({ '@type': 'City', name: `경기도 ${a}시` })),
    { '@type': 'City', name: '서울특별시' },
    { '@type': 'AdministrativeArea', name: '경기북부' },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '07:00',
      closes: '22:00',
    },
  ],
  sameAs: [SITE.blog],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={plexMono.variable}>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}

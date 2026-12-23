import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'

import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { siteConfig } from '@/config/site'
import './globals.css'

const jakarta = localFont({ src: './fonts/plus-jakarta-sans.woff2', weight: '200 800', variable: '--font-jakarta', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: 'Jadwal Pintarku: aplikasi jadwal pelajaran dan kuliah',
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: ['aplikasi jadwal pelajaran', 'aplikasi jadwal kuliah', 'pengingat tugas', 'hitung IPK', 'presensi siswa', 'timer belajar'],
  openGraph: { type: 'website', locale: 'id_ID', siteName: siteConfig.name },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#143d29' }

const appJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: siteConfig.name,
  description: siteConfig.description,
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Android',
  softwareVersion: siteConfig.appVersion,
  downloadUrl: siteConfig.playStoreUrl,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
  author: { '@type': 'Organization', name: siteConfig.company },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={jakarta.variable} data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
        <Navbar />
        <main id="isi">{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

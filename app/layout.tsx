import type { Metadata, Viewport } from 'next'
import { Geist, Instrument_Serif } from 'next/font/google'
import './globals.css'
import { site } from '@/content/site'
import { Nav } from '@/components/Nav'
import { Reveal } from '@/components/Reveal'
import { ContactBand } from '@/components/ContactBand'

const serif = Instrument_Serif({ weight: '400', subsets: ['latin'], variable: '--nf-serif', display: 'swap' })
const sans = Geist({ subsets: ['latin'], variable: '--nf-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: '%s | Nayan Kumar' },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: site.name, locale: 'en_IN', url: site.url, title: site.title, description: site.description },
  twitter: { card: 'summary_large_image', creator: '@nayanvjha', title: site.title, description: site.description },
  icons: { icon: '/favicon.svg' },
}

export const viewport: Viewport = { themeColor: '#f7f6f2', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <ContactBand />
        <Reveal />
      </body>
    </html>
  )
}

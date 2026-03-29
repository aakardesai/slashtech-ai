import type { Metadata } from 'next'
import { Instrument_Serif, DM_Sans } from 'next/font/google'
import './globals.css'

const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '/tech.ai — Cut the noise.',
  description: 'Daily tech & AI signals. No fluff, just what matters and what to do about it.',
  openGraph: {
    title: '/tech.ai — Cut the noise.',
    description: 'Daily tech & AI signals. No fluff, just what matters and what to do about it.',
    url: 'https://slashtech.ai',
    siteName: '/tech.ai',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '/tech.ai — Cut the noise.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '/tech.ai — Cut the noise.',
    description: 'Daily tech & AI signals. No fluff, just what matters and what to do about it.',
  },
  metadataBase: new URL('https://slashtech.ai'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}

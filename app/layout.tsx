import type { Metadata, Viewport } from 'next'
import { Quicksand, Dancing_Script } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const quicksand = Quicksand({ 
  subsets: ["latin"],
  variable: '--font-quicksand',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const dancingScript = Dancing_Script({ 
  subsets: ["latin"],
  variable: '--font-dancing',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Surat Lebaran untuk Suci',
  description: 'Pesan spesial Idul Fitri untuk Suci - Selamat Hari Raya Idul Fitri 1447 H',
  generator: 'v0.app',
  keywords: ['lebaran', 'idul fitri', 'eid mubarak', 'surat cinta', 'suci'],
  authors: [{ name: 'With Love' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Surat Lebaran untuk Suci',
    description: 'Pesan spesial Idul Fitri untuk seseorang yang spesial',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#4a7c59',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${quicksand.variable} ${dancingScript.variable} font-sans antialiased overflow-x-hidden`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Sora } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const sora = Sora({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
})

const siteUrl = 'https://mohsenghith.dev'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Mohsen Ghith — Freelance Web Designer & Frontend Developer',
    template: '%s · Mohsen Ghith',
  },
  description:
    'Mohsen Ghith is a freelance web designer and frontend developer from Cairo, Egypt, crafting modern, elegant, and responsive websites with clean UI and smooth experiences.',
  keywords: [
    'Mohsen Ghith',
    'Freelance Web Designer',
    'Frontend Developer',
    'Cairo',
    'Egypt',
    'Web Design',
    'Responsive Websites',
    'UI Design',
  ],
  authors: [{ name: 'Mohsen Ghith' }],
  creator: 'Mohsen Ghith',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Mohsen Ghith — Freelance Web Designer & Frontend Developer',
    description:
      'Modern, elegant, and responsive websites crafted by a passionate young developer from Cairo, Egypt.',
    siteName: 'Mohsen Ghith',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohsen Ghith — Freelance Web Designer & Frontend Developer',
    description:
      'Modern, elegant, and responsive websites crafted by a passionate young developer from Cairo, Egypt.',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a12',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${sora.variable}`}
    >
      <body className="bg-background font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

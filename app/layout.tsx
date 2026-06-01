import type { Metadata } from 'next'
import {
  Inter,
  Cormorant_Garamond,
  Great_Vibes,
  Amiri,
} from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/components/wedding/LanguageProvider'
import { AuthProvider } from '@/components/wedding/AuthProvider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-great-vibes',
  display: 'swap',
})

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-amiri',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Amine & Cyrine — 3 Octobre 2026',
  description: 'Invitation au mariage de Amine et Cyrine — 3 Octobre 2026, Mawazine, Ksar Hellal, Monastir.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Amine & Cyrine — 3 Octobre 2026',
    description: 'Nous vous invitons à partager notre bonheur.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      dir="ltr"
      className={`${inter.variable} ${cormorant.variable} ${greatVibes.variable} ${amiri.variable}`}
    >
      <body className="min-h-dvh flex flex-col antialiased">
        <LanguageProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}

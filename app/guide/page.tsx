import { Header } from '@/components/wedding/Header'
import { Footer } from '@/components/wedding/Footer'
import { WhatsAppButton } from '@/components/wedding/WhatsAppButton'
import { TouristGuideContent } from '@/components/wedding/TouristGuideContent'

export const metadata = {
  title: 'Guide Touristique — Amine & Cyrine',
  robots: { index: false, follow: false },
}

export default function GuidePage() {
  return (
    <>
      <Header />
      <main>
        <TouristGuideContent />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

import { Header } from '@/components/wedding/Header'
import { Footer } from '@/components/wedding/Footer'
import { WhatsAppButton } from '@/components/wedding/WhatsAppButton'
import { HeroSection } from '@/components/wedding/HeroSection'
import { CountdownSection } from '@/components/wedding/CountdownSection'
import { WeddingDetailsSection } from '@/components/wedding/WeddingDetailsSection'
import { LoveStorySection } from '@/components/wedding/LoveStorySection'
import { PhotoSlideshowSection } from '@/components/wedding/PhotoSlideshowSection'
import { RsvpSection } from '@/components/wedding/RsvpSection'

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <CountdownSection />
        <WeddingDetailsSection />
        <LoveStorySection />
        <PhotoSlideshowSection />
        <RsvpSection />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  )
}

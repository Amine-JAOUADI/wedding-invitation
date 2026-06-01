import { Header } from '@/components/wedding/Header'
import { Footer } from '@/components/wedding/Footer'
import { WhatsAppButton } from '@/components/wedding/WhatsAppButton'
import { MenuContent } from '@/components/wedding/MenuContent'

export default function MenuPage() {
  return (
    <>
      <Header />
      <MenuContent />
      <Footer />
      <WhatsAppButton />
    </>
  )
}

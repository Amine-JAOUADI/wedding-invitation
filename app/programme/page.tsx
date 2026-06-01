import { Header } from '@/components/wedding/Header'
import { Footer } from '@/components/wedding/Footer'
import { WhatsAppButton } from '@/components/wedding/WhatsAppButton'
import { ProgrammeContent } from '@/components/wedding/ProgrammeContent'

export default function ProgrammePage() {
  return (
    <>
      <Header />
      <ProgrammeContent />
      <Footer />
      <WhatsAppButton />
    </>
  )
}

'use client'

import { useLanguage } from './LanguageProvider'
import { translations, couple, event } from '@/src/config/wedding'

export function Footer() {
  const { lang } = useLanguage()
  const t = translations[lang]

  return (
    <footer className="bg-charcoal text-ivory/80 py-12 px-6 text-center">
      <div className="max-w-lg mx-auto flex flex-col items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-px bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-gold/60 text-xs">✦</span>
          <div className="w-10 h-px bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        <p className="font-script text-3xl text-ivory">
          {couple.groom} & {couple.bride}
        </p>

        <p className="font-heading text-xs tracking-[0.3em] uppercase text-ivory/50">
          {event.dateDisplay[lang]}
        </p>

        <div className="divider-gold w-16 opacity-30" />

        <p className="text-xs tracking-widest text-ivory/40 uppercase font-sans">
          {t.footer.love} ✦
        </p>
      </div>
    </footer>
  )
}

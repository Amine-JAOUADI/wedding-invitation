'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { translations, programme } from '@/src/config/wedding'

export function ProgrammeContent() {
  const { lang } = useLanguage()
  const t = translations[lang].programme
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <main className="min-h-dvh pt-16 bg-ivory">

      {/* Punctuality banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-charcoal text-ivory text-center py-4 px-6"
      >
        <p className={`font-heading text-sm tracking-wide ${lang === 'ar' ? 'font-arabic' : ''}`}>
          ⏰ &nbsp;{t.punctualityBanner}
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto px-6 py-20 flex flex-col gap-14">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-px bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold text-xs">✦</span>
            <div className="w-10 h-px bg-gradient-to-l from-transparent to-gold" />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-light text-charcoal tracking-wide">
            {t.title}
          </h1>
          <div className="divider-gold w-20" />
        </motion.div>

        {/* Timeline */}
        <div ref={ref} className="relative">
          {/* Vertical line */}
          <div className="absolute start-[72px] md:start-[88px] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-pale to-transparent" />

          <div className="flex flex-col gap-0">
            {programme.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: lang === 'ar' ? 30 : -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.9, ease: 'easeOut', delay: i * 0.12 }}
                className="flex items-start gap-6 md:gap-8 py-6 first:pt-0 last:pb-0"
              >
                {/* Time */}
                <div className="w-16 md:w-20 flex-shrink-0 text-end">
                  <span className={`
                    font-heading text-sm tracking-wide tabular-nums
                    ${item.highlight ? 'text-gold font-medium' : 'text-warm-grey'}
                  `}>
                    {item.time}
                  </span>
                </div>

                {/* Dot on the line */}
                <div className="flex-shrink-0 relative flex items-center justify-center mt-0.5">
                  <div className={`
                    w-2.5 h-2.5 rounded-full border-2 bg-ivory
                    ${item.highlight ? 'border-gold scale-125' : 'border-gold-pale'}
                  `} />
                </div>

                {/* Label */}
                <div className="flex-1 pb-1">
                  <p className={`
                    font-heading text-lg md:text-xl font-light text-charcoal
                    ${lang === 'ar' ? 'font-arabic' : ''}
                    ${item.highlight ? 'text-charcoal font-medium' : ''}
                  `}>
                    {item.label[lang]}
                  </p>
                  {item.highlight && i === 0 && (
                    <p className={`
                      text-xs text-gold/70 font-sans mt-1 tracking-wide
                    `}>
                      {lang === 'fr' ? 'Ponctualité souhaitée ✦' :
                       lang === 'en' ? 'Please be on time ✦' :
                       '✦ يرجى الحضور في الموعد'}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </main>
  )
}

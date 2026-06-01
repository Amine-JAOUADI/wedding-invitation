'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { translations, menu } from '@/src/config/wedding'

export function MenuContent() {
  const { lang } = useLanguage()
  const t = translations[lang].menu
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <main className="min-h-dvh pt-16 bg-ivory">
      <div className="max-w-3xl mx-auto px-6 py-20 flex flex-col gap-14">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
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
          <p className="font-heading text-base font-light text-warm-grey italic">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Menu categories */}
        <div ref={ref} className="flex flex-col gap-10">
          {menu.map((category, ci) => (
            <motion.div
              key={ci}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: 'easeOut', delay: ci * 0.15 }}
              className="flex flex-col gap-5"
            >
              {/* Category header */}
              <div className="flex items-center gap-4">
                <span className="text-2xl">{category.icon}</span>
                <div className="flex flex-col">
                  <h2 className={`
                    font-heading text-xl md:text-2xl font-light text-charcoal
                    ${lang === 'ar' ? 'font-arabic' : ''}
                  `}>
                    {category.name[lang]}
                  </h2>
                  <div className="w-12 h-px bg-gold/50 mt-1" />
                </div>
              </div>

              {/* Items grid */}
              <ul className={`
                grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3
                ${lang === 'ar' ? 'text-end' : 'text-start'}
              `}>
                {category.items.map((item, ii) => (
                  <motion.li
                    key={ii}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: ci * 0.15 + ii * 0.06 }}
                    className="flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                    <span className={`
                      font-heading text-base font-light text-charcoal
                      ${lang === 'ar' ? 'font-arabic' : ''}
                    `}>
                      {item[lang]}
                    </span>
                  </motion.li>
                ))}
              </ul>

              {/* Divider between categories */}
              {ci < menu.length - 1 && (
                <div className="divider-gold opacity-30 mt-2" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Allergen note + RSVP link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.5 }}
          className="flex flex-col items-center gap-6 text-center border border-gold-pale bg-surface p-8"
        >
          <div className="w-8 h-8 border border-gold/40 flex items-center justify-center">
            <span className="text-gold text-sm">!</span>
          </div>
          <p className={`
            font-heading text-base font-light text-warm-grey max-w-md leading-relaxed
            ${lang === 'ar' ? 'font-arabic' : ''}
          `}>
            {t.allergyNote}
          </p>
          <Link
            href="/#rsvp"
            className="
              inline-flex items-center gap-2 px-8 py-3 border border-charcoal text-charcoal
              font-heading text-sm tracking-[0.25em] uppercase
              hover:bg-charcoal hover:text-ivory transition-colors duration-500
            "
          >
            {t.rsvpLink}
            <span className="text-gold">→</span>
          </Link>
        </motion.div>

      </div>
    </main>
  )
}

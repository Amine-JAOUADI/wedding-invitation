'use client'

import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { translations, event, venue, dressCode } from '@/src/config/wedding'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: 'easeOut' as const, delay: i * 0.15 },
  }),
}

function DetailCard({ label, value, i }: { label: string; value: string; i: number }) {
  return (
    <motion.div
      custom={i}
      variants={fadeUp}
      className="flex flex-col gap-1.5 text-center md:text-start"
    >
      <p className="font-heading text-xs tracking-[0.3em] uppercase text-warm-grey">{label}</p>
      <p className="font-heading text-lg md:text-xl font-medium text-charcoal">{value}</p>
    </motion.div>
  )
}

export function WeddingDetailsSection() {
  const { lang } = useLanguage()
  const t = translations[lang].details
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section-pad bg-surface px-6 overflow-hidden" aria-label={t.title}>
      <div ref={ref} className="max-w-5xl mx-auto flex flex-col gap-14">

        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex flex-col items-center gap-3"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-light text-charcoal tracking-wide">
            {t.title}
          </h2>
          <div className="divider-gold w-20" />
        </motion.div>

        {/* Details grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6"
        >
          <DetailCard label={t.date} value={event.dateDisplay[lang]} i={0} />
          <DetailCard label={t.time} value={event.startTime} i={1} />
          <DetailCard label={t.venue} value={`${venue.name} — ${venue.address[lang]}`} i={2} />
          <DetailCard label={t.dressCode} value={dressCode[lang]} i={3} />
        </motion.div>

        {/* Gold divider */}
        <div className="divider-gold opacity-50" />

        {/* Map + directions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.4 }}
          className="flex flex-col gap-6"
        >
          {/* Map embed */}
          <div className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden border border-gold-pale/60">
            {/* Decorative frame corners */}
            <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-s-2 border-gold/50 z-10 pointer-events-none" />
            <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-e-2 border-gold/50 z-10 pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-s-2 border-gold/50 z-10 pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-e-2 border-gold/50 z-10 pointer-events-none" />
            <iframe
              src={venue.mapsEmbedUrl}
              className="absolute inset-0 w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={venue.name}
            />
          </div>

          {/* Directions link */}
          <div className="flex justify-center">
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-3 px-8 py-3
                border border-charcoal text-charcoal
                font-heading text-sm tracking-[0.25em] uppercase
                hover:bg-charcoal hover:text-ivory transition-colors duration-500
              "
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {t.directions}
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

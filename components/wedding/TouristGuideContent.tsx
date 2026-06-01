'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useAuth } from './AuthProvider'
import { guideContent, couple, event } from '@/src/config/wedding'

export function TouristGuideContent() {
  const { isGuide, authenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (authenticated && !isGuide) {
      router.push('/')
    }
  }, [authenticated, isGuide, router])

  if (!isGuide) return null

  return (
    <>
      {/* ── Hero header ── */}
      <div className="relative pt-32 pb-20 px-6 text-center bg-charcoal overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="w-[400px] h-[400px] rounded-full border border-gold/10 absolute" />
          <div className="w-[700px] h-[700px] rounded-full border border-gold/6 absolute" />
          <div className="w-[1000px] h-[1000px] rounded-full border border-gold/4 absolute" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-5"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold/60" />
            <span className="text-gold/60 text-xs tracking-[0.3em]">✦</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold/60" />
          </div>
          <p className="font-heading text-xs tracking-[0.4em] uppercase text-gold/70">
            {couple.groom} & {couple.bride} · {event.dateDisplay.fr}
          </p>
          <h1 className="font-heading text-4xl md:text-6xl font-light text-ivory tracking-wide">
            {guideContent.pageTitle}
          </h1>
          <div className="divider-gold w-20 opacity-50" />
          <p className="font-heading text-base font-light text-ivory/60 max-w-xl leading-relaxed">
            {guideContent.pageSubtitle}
          </p>
        </motion.div>
      </div>

      {/* ── Sections ── */}
      {guideContent.sections.map((section, sectionIndex) => (
        <section
          key={section.title}
          className={`section-pad px-6 ${sectionIndex % 2 === 1 ? 'bg-surface' : 'bg-ivory'}`}
        >
          <div className="max-w-4xl mx-auto flex flex-col gap-10">

            {/* Section heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{section.emoji}</span>
                <h2 className="font-heading text-2xl md:text-3xl font-light text-charcoal tracking-wide">
                  {section.title}
                </h2>
              </div>
              <div className="divider-gold w-16" />
              {section.intro && (
                <p className="font-heading text-base font-light text-warm-grey leading-relaxed mt-1">
                  {section.intro}
                </p>
              )}
            </motion.div>

            {/* Tips grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {section.tips.map((tip, tipIndex) => (
                <motion.div
                  key={tip.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, ease: 'easeOut', delay: tipIndex * 0.07 }}
                  className={`
                    border border-gold-pale/70 p-5 flex flex-col gap-2
                    ${sectionIndex % 2 === 1 ? 'bg-ivory/60' : 'bg-surface/60'}
                  `}
                >
                  <p className="font-heading text-base font-medium text-charcoal">
                    {tip.title}
                  </p>
                  <p className="font-sans text-sm text-warm-grey leading-relaxed">
                    {tip.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {section.outro && (
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-heading text-sm font-light text-warm-grey italic text-center"
              >
                {section.outro}
              </motion.p>
            )}
          </div>
        </section>
      ))}

      {/* ── Closing section ── */}
      <section className="section-pad px-6 bg-charcoal text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-7">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="flex flex-col items-center gap-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold/50" />
              <span className="text-gold/50 text-sm">✦</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold/50" />
            </div>

            <h2 className="font-heading text-2xl md:text-3xl font-light text-ivory leading-snug">
              {guideContent.closingTitle}
            </h2>

            <div className="divider-gold w-16 opacity-40" />

            <p className="font-heading text-base font-light text-ivory/65 leading-relaxed whitespace-pre-line max-w-lg">
              {guideContent.closingText}
            </p>

            <div className="flex items-center gap-3 mt-2">
              <div className="w-8 h-px bg-gold/30" />
              <p className="font-script text-3xl text-ivory/70">
                {couple.groom} & {couple.bride}
              </p>
              <div className="w-8 h-px bg-gold/30" />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

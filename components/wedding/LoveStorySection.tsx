'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { translations, media, couple } from '@/src/config/wedding'

function Portrait({
  src,
  name,
  fallbackName,
  delay,
}: {
  src: string
  name: string
  fallbackName: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1, ease: 'easeOut', delay }}
      className="flex flex-col items-center gap-3"
    >
      <div className="relative w-full aspect-[3/4] overflow-hidden border border-gold-pale">
        <div className="absolute top-2 left-2 w-5 h-5 border-t border-s border-gold/60 z-10 pointer-events-none" />
        <div className="absolute top-2 right-2 w-5 h-5 border-t border-e border-gold/60 z-10 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-5 h-5 border-b border-s border-gold/60 z-10 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-5 h-5 border-b border-e border-gold/60 z-10 pointer-events-none" />
        {src ? (
          <Image
            src={src}
            alt={fallbackName}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 45vw, 200px"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-gold-light to-gold-pale flex items-center justify-center">
            <span className="font-script text-3xl text-charcoal/30">{fallbackName}</span>
          </div>
        )}
      </div>
      <p className="font-heading text-sm tracking-[0.2em] text-charcoal/60 italic text-center">
        {name}
      </p>
    </motion.div>
  )
}

export function LoveStorySection() {
  const { lang } = useLanguage()
  const t = translations[lang].loveStory
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="bg-ivory overflow-hidden" aria-label={t.title} ref={ref}>

      {/* ── Section title ── */}
      <div className="section-pad px-6 pb-0">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="flex flex-col items-center gap-3 text-center mb-14"
          >
            <p className="font-heading text-xs tracking-[0.35em] uppercase text-warm-grey">
              {couple.groom} & {couple.bride}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-light text-charcoal tracking-wide">
              {t.title}
            </h2>
            <div className="divider-gold w-20" />
          </motion.div>

          {/* ── Portraits ── */}
          <div className="grid grid-cols-2 gap-5 md:gap-10 max-w-sm md:max-w-md mx-auto mb-14">
            <Portrait src={media.cyrinePhoto} name={t.cyrineName} fallbackName={couple.bride} delay={0.25} />
            <Portrait src={media.aminePhoto} name={t.amineName} fallbackName={couple.groom} delay={0.1} />
          </div>
        </div>
      </div>

      {/* ── Class photo ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.35 }}
        className="px-6 mb-14"
      >
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-4">
          <div className="relative w-full overflow-hidden border border-gold-pale">
            <div className="absolute top-3 left-3 w-6 h-6 border-t border-s border-gold/60 z-10 pointer-events-none" />
            <div className="absolute top-3 right-3 w-6 h-6 border-t border-e border-gold/60 z-10 pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-s border-gold/60 z-10 pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-e border-gold/60 z-10 pointer-events-none" />
            {media.classPhoto ? (
              <div className="relative aspect-[4/3]">
                <Image
                  src={media.classPhoto}
                  alt={t.classPhotoCaption}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 672px"
                />
              </div>
            ) : (
              <div className="aspect-[4/3] bg-gradient-to-br from-gold-light to-gold-pale flex flex-col items-center justify-center gap-3">
                <span className="font-script text-4xl text-charcoal/25">2006 / 2007</span>
                <p className="font-heading text-xs tracking-widest text-charcoal/20 uppercase">
                  Photo de classe à venir
                </p>
              </div>
            )}
          </div>
          <p className="font-heading text-xs tracking-[0.3em] uppercase text-warm-grey text-center">
            {t.classPhotoCaption}
          </p>
        </div>
      </motion.div>

      {/* ── Love story text ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
        className="px-6 pb-20 md:pb-32"
      >
        <div className={`
          max-w-2xl mx-auto flex flex-col gap-6
          ${lang === 'ar' ? 'text-end' : 'text-center'}
        `}>
          <div className="divider-gold w-16 mx-auto" />
          <div className={`
            font-heading text-lg md:text-xl font-light leading-relaxed text-warm-grey whitespace-pre-line
            ${lang === 'ar' ? 'font-arabic leading-loose text-end' : ''}
          `}>
            {t.body}
          </div>
          <div className="flex items-center justify-center gap-4 mt-2">
            <div className="w-8 h-px bg-gold/40" />
            <span className="font-script text-2xl text-charcoal/40">{couple.groom} & {couple.bride}</span>
            <div className="w-8 h-px bg-gold/40" />
          </div>
        </div>
      </motion.div>

    </section>
  )
}

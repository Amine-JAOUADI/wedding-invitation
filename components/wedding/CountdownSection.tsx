'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { translations, event } from '@/src/config/wedding'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calcTimeLeft(): TimeLeft {
  const diff = new Date(event.isoDate).getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  }
}

function DigitBlock({ value, label }: { value: number; label: string }) {
  const str = String(value).padStart(2, '0')
  const prev = useRef(str)

  useEffect(() => { prev.current = str })

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center border border-gold-pale bg-surface overflow-hidden">
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t border-s border-gold/60" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t border-e border-gold/60" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-s border-gold/60" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-e border-gold/60" />

        <AnimatePresence mode="popLayout">
          <motion.span
            key={str}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="font-heading text-3xl md:text-4xl font-light text-charcoal tabular-nums"
          >
            {str}
          </motion.span>
        </AnimatePresence>
      </div>
      <p className="font-heading text-xs tracking-[0.25em] uppercase text-warm-grey">{label}</p>
    </div>
  )
}

export function CountdownSection() {
  const { lang } = useLanguage()
  const t = translations[lang].countdown
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calcTimeLeft)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const isOver = Object.values(timeLeft).every((v) => v === 0)

  useEffect(() => {
    if (isOver) return
    const id = setInterval(() => setTimeLeft(calcTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [isOver])

  return (
    <section ref={ref} className="section-pad bg-ivory px-6">
      <div className="max-w-3xl mx-auto flex flex-col items-center gap-10">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex flex-col items-center gap-3"
        >
          <p className="font-heading text-xs tracking-[0.35em] uppercase text-warm-grey">
            {t.title}
          </p>
          <div className="divider-gold w-16" />
        </motion.div>

        {isOver ? (
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="font-script text-4xl md:text-5xl text-charcoal text-center"
          >
            {t.married}
          </motion.p>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className="flex items-start gap-4 md:gap-8"
          >
            <DigitBlock value={timeLeft.days} label={t.days} />
            <span className="font-heading text-3xl text-gold/60 mt-8 select-none">·</span>
            <DigitBlock value={timeLeft.hours} label={t.hours} />
            <span className="font-heading text-3xl text-gold/60 mt-8 select-none">·</span>
            <DigitBlock value={timeLeft.minutes} label={t.minutes} />
            <span className="font-heading text-3xl text-gold/60 mt-8 select-none">·</span>
            <DigitBlock value={timeLeft.seconds} label={t.seconds} />
          </motion.div>
        )}

      </div>
    </section>
  )
}

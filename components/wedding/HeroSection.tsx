'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { useAuth } from './AuthProvider'
import { translations, media, couple, event } from '@/src/config/wedding'

const PHOTO_DURATION = 7000
const KEN_BURNS = [
  { scale: 1.08, x: '2%', y: '1%' },
  { scale: 1.06, x: '-2%', y: '-1%' },
  { scale: 1.1, x: '1%', y: '-2%' },
  { scale: 1.07, x: '-1%', y: '2%' },
]

export function HeroSection() {
  const { lang } = useLanguage()
  const { isGuide } = useAuth()
  const t = translations[lang]
  const [photoIndex, setPhotoIndex] = useState(0)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)
  const photos = media.heroPhotos
  const hasPhotos = photos.length > 0

  const toggleSound = useCallback(() => {
    if (!videoRef.current) return
    const next = !videoRef.current.muted
    videoRef.current.muted = next
    setIsMuted(next)
  }, [])

  // Photo slideshow interval
  useEffect(() => {
    if (!media.heroVideoEnabled && hasPhotos && photos.length > 1) {
      const id = setInterval(
        () => setPhotoIndex((i) => (i + 1) % photos.length),
        PHOTO_DURATION
      )
      return () => clearInterval(id)
    }
  }, [hasPhotos, photos.length])

  // Try to auto-unmute on mount — works on desktop browsers when the user
  // just clicked the gate (recent gesture). Falls back silently on Safari/mobile.
  useEffect(() => {
    if (!media.heroVideoEnabled || !videoRef.current) return
    const video = videoRef.current
    video.muted = false
    // Read back the actual value — browser may have blocked it
    setIsMuted(video.muted)
    // Keep button state in sync with any future browser-level changes
    const sync = () => setIsMuted(video.muted)
    video.addEventListener('volumechange', sync)
    return () => video.removeEventListener('volumechange', sync)
  }, [])

  return (
    <section
      className="relative w-full h-dvh min-h-[600px] flex items-end overflow-hidden"
      aria-label="Hero"
    >
      {/* ── Background ── */}
      {media.heroVideoEnabled ? (
        <video
          ref={videoRef}
          src={media.heroVideoSrc}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : hasPhotos ? (
        <AnimatePresence>
          <motion.div
            key={photoIndex}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1, x: 0, y: 0 }}
              animate={{
                scale: KEN_BURNS[photoIndex % KEN_BURNS.length].scale,
                x: KEN_BURNS[photoIndex % KEN_BURNS.length].x,
                y: KEN_BURNS[photoIndex % KEN_BURNS.length].y,
              }}
              transition={{ duration: PHOTO_DURATION / 1000, ease: 'easeOut' }}
            >
              <Image
                src={photos[photoIndex]}
                alt={`${couple.groom} & ${couple.bride}`}
                fill
                className="object-cover"
                priority={photoIndex === 0}
                sizes="100vw"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="absolute inset-0 hero-gradient" />
      )}

      {/* ── Overlay ── */}
      <div className="absolute inset-0 overlay-cinematic" />

      {/* ── Decorative side lines ── */}
      <div className="absolute inset-y-0 start-8 md:start-14 flex flex-col items-center justify-center opacity-40">
        <div className="flex-1 w-px bg-gradient-to-b from-transparent via-ivory/60 to-transparent max-h-32" />
      </div>
      <div className="absolute inset-y-0 end-8 md:end-14 flex flex-col items-center justify-center opacity-40">
        <div className="flex-1 w-px bg-gradient-to-b from-transparent via-ivory/60 to-transparent max-h-32" />
      </div>

      {/* ── Hero content ── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-14 pb-20 md:pb-28">
        {isGuide ? (
          /* Full content for guide (French) guests — frosted backdrop for legibility */
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut', delay: 0.3 }}
            className="flex flex-col items-center md:items-start gap-4 text-center md:text-start"
          >
            <div className="flex flex-col items-center md:items-start gap-4 bg-black/22 backdrop-blur-[3px] px-6 py-5 md:px-8 md:py-6 w-full md:max-w-lg">
              {/* Tagline */}
              <p className="font-heading text-xs md:text-sm tracking-[0.35em] text-ivory/90 uppercase">
                {t.hero.tagline}
              </p>

              {/* Couple names */}
              <h1 className="font-script text-6xl sm:text-7xl md:text-8xl text-ivory leading-none drop-shadow-lg">
                {couple.groom} & {couple.bride}
              </h1>

              {/* Gold ornament */}
              <div className="flex items-center gap-4">
                <div className="w-16 md:w-24 h-px bg-gradient-to-r from-gold/80 to-transparent" />
                <span className="text-gold/80 text-sm">✦</span>
                <div className="w-16 md:w-24 h-px bg-gradient-to-l from-gold/80 to-transparent" />
              </div>

              {/* Date */}
              <p className="font-heading text-lg md:text-xl font-light tracking-[0.2em] text-ivory/90 uppercase">
                {event.dateDisplay[lang]}
              </p>

              {/* CTA — elegant text link */}
              <a
                href="#rsvp"
                className="
                  group flex items-center gap-2 font-heading text-xs tracking-[0.3em] uppercase
                  text-ivory/70 hover:text-gold transition-colors duration-500 mt-1
                "
              >
                {t.hero.cta}
                <motion.span
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-xs"
                >
                  ↓
                </motion.span>
              </a>
            </div>
          </motion.div>
        ) : (
          /* Minimal overlay for all other guests — video already has the details */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, ease: 'easeOut', delay: 0.5 }}
            className="flex flex-col items-center md:items-start text-center md:text-start"
          >
            <h1
              className="font-script text-7xl sm:text-8xl md:text-9xl text-ivory leading-none"
              style={{ textShadow: '0 2px 30px rgba(0,0,0,0.75)' }}
            >
              {couple.groom} & {couple.bride}
            </h1>
          </motion.div>
        )}
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-ivory/60 to-transparent"
        />
      </motion.div>

      {/* Sound toggle — only when video is active */}
      {media.heroVideoEnabled && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          onClick={toggleSound}
          aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
          className="
            absolute bottom-8 start-8 z-20
            w-9 h-9 rounded-full
            bg-black/35 backdrop-blur-sm border border-ivory/20
            flex items-center justify-center text-ivory
            hover:bg-black/55 hover:border-ivory/40
            transition-all duration-300 cursor-pointer
          "
        >
          {isMuted ? (
            // Speaker X (muted)
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.757 3.63 8.25 4.51 8.25H6.75z" />
            </svg>
          ) : (
            // Speaker waves (unmuted)
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
            </svg>
          )}
        </motion.button>
      )}

      {/* Photo dots */}
      {!media.heroVideoEnabled && photos.length > 1 && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => setPhotoIndex(i)}
              className={`
                w-1 h-1 rounded-full transition-all duration-500 cursor-pointer
                ${i === photoIndex ? 'bg-ivory w-4' : 'bg-ivory/40'}
              `}
            />
          ))}
        </div>
      )}
    </section>
  )
}

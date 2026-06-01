'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { media, couple } from '@/src/config/wedding'

const KB = [
  { scale: 1.07, x: '1.5%', y: '0.5%' },
  { scale: 1.09, x: '-1.5%', y: '-0.5%' },
  { scale: 1.06, x: '0.5%', y: '-1.5%' },
  { scale: 1.08, x: '-0.5%', y: '1.5%' },
]

export function PhotoSlideshowSection() {
  const [index, setIndex] = useState(0)
  const photos = media.couplePhotos

  useEffect(() => {
    if (photos.length <= 1) return
    const id = setInterval(() => setIndex(i => (i + 1) % photos.length), 6000)
    return () => clearInterval(id)
  }, [photos.length])

  if (photos.length === 0) return null

  return (
    <section className="relative w-full h-[65vh] md:h-[75vh] overflow-hidden bg-charcoal">

      {/* Ken Burns slideshow */}
      <AnimatePresence>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1, x: 0, y: 0 }}
            animate={{
              scale: KB[index % KB.length].scale,
              x: KB[index % KB.length].x,
              y: KB[index % KB.length].y,
            }}
            transition={{ duration: 6, ease: 'easeOut' }}
          >
            <Image
              src={photos[index]}
              alt={`${couple.groom} & ${couple.bride}`}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Soft dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />

      {/* Couple names — centered */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          className="font-script text-5xl md:text-7xl text-ivory"
          style={{ textShadow: '0 2px 24px rgba(0,0,0,0.7)' }}
        >
          {couple.groom} & {couple.bride}
        </motion.p>
      </div>

      {/* Dot navigation */}
      {photos.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Photo ${i + 1}`}
              className={`
                rounded-full transition-all duration-500 cursor-pointer
                ${i === index ? 'w-5 h-1.5 bg-ivory' : 'w-1.5 h-1.5 bg-ivory/35 hover:bg-ivory/60'}
              `}
            />
          ))}
        </div>
      )}
    </section>
  )
}

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { useAuth } from './AuthProvider'
import { translations, couple } from '@/src/config/wedding'
import type { Language } from '@/src/types/wedding'

const LANGS: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'عر' },
]

export function Header() {
  const { lang, setLang } = useLanguage()
  const { isGuide } = useAuth()
  const pathname = usePathname()
  const t = translations[lang]
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/programme', label: t.nav.programme },
    { href: '/menu', label: t.nav.menu },
    ...(isGuide ? [{ href: '/guide', label: t.nav.guide }] : []),
  ]

  // When the header is over the hero (not scrolled), use ivory text on a dark gradient
  const isTransparent = !scrolled

  return (
    <header
      className={`
        fixed top-0 inset-x-0 z-40 transition-all duration-500
        ${isTransparent
          ? 'bg-gradient-to-b from-black/55 to-transparent'
          : 'bg-ivory/95 backdrop-blur-sm border-b border-gold-pale/50 shadow-sm'
        }
      `}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">

        {/* Logo / Couple names */}
        <Link
          href="/"
          className={`
            font-script text-2xl transition-colors duration-300
            ${isTransparent
              ? 'text-ivory hover:text-gold'
              : 'text-charcoal hover:text-gold'
            }
          `}
          style={isTransparent ? { textShadow: '0 1px 8px rgba(0,0,0,0.5)' } : undefined}
        >
          {couple.groom} & {couple.bride}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`
                font-heading text-sm tracking-[0.2em] uppercase transition-colors duration-300
                ${pathname === href
                  ? 'text-gold'
                  : isTransparent
                    ? 'text-ivory/80 hover:text-ivory'
                    : 'text-warm-grey hover:text-charcoal'
                }
              `}
              style={isTransparent ? { textShadow: '0 1px 6px rgba(0,0,0,0.5)' } : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right side: lang switcher + mobile burger */}
        <div className="flex items-center gap-4">
          {/* Language switcher */}
          <div className={`
            flex items-center gap-1 px-2 py-1 border transition-colors duration-500
            ${isTransparent
              ? 'bg-white/10 border-ivory/25 backdrop-blur-sm'
              : 'bg-surface border-gold-pale/40'
            }
          `}>
            {LANGS.map(({ code, label }) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`
                  px-2 py-0.5 text-xs font-sans tracking-wider transition-all duration-300 cursor-pointer
                  ${lang === code
                    ? isTransparent
                      ? 'bg-ivory text-charcoal'
                      : 'bg-charcoal text-ivory'
                    : isTransparent
                      ? 'text-ivory/60 hover:text-ivory'
                      : 'text-warm-grey hover:text-charcoal'
                  }
                `}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-1 cursor-pointer"
            aria-label="Menu"
          >
            {[
              { rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 },
              { opacity: menuOpen ? 0 : 1 },
              { rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 },
            ].map((anim, i) => (
              <motion.span
                key={i}
                animate={anim}
                transition={{ duration: 0.3 }}
                className={`block w-5 h-px origin-center ${isTransparent ? 'bg-ivory' : 'bg-charcoal'}`}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-ivory/98 backdrop-blur-sm border-t border-gold-pale/40"
          >
            <div className="flex flex-col py-4">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={`
                    px-6 py-3 font-heading text-sm tracking-[0.2em] uppercase transition-colors duration-300
                    ${pathname === href ? 'text-gold' : 'text-warm-grey hover:text-charcoal'}
                  `}
                >
                  {label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

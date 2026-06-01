'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { auth, translations } from '@/src/config/wedding'
import { useLanguage } from './LanguageProvider'

interface AuthContextValue {
  authenticated: boolean
  isGuide: boolean
  inviteCode: string
  logout: () => void
}

const AuthContext = createContext<AuthContextValue>({
  authenticated: false,
  isGuide: false,
  inviteCode: '',
  logout: () => {},
})

export function useAuth() {
  return useContext(AuthContext)
}

// Case-insensitive + accent-insensitive comparison (e.g. "à" == "a")
const normalize = (s: string) =>
  s.trim().toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)
  const [isGuide, setIsGuide] = useState(false)
  const [inviteCode, setInviteCode] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  const [shaking, setShaking] = useState(false)
  const { lang, setLang } = useLanguage()
  const t = translations[lang].gate

  useEffect(() => {
    if (!auth.enabled) {
      setAuthenticated(true)
    } else {
      const saved = sessionStorage.getItem('wedding_auth')
      if (saved === 'true') {
        setAuthenticated(true)
        setIsGuide(sessionStorage.getItem('wedding_guide') === 'true')
        setInviteCode(sessionStorage.getItem('wedding_invite_code') || '')
      }
    }
    setMounted(true)
  }, [])

  const submit = useCallback(() => {
    const trimmed = normalize(code)
    const matchedCode = auth.codes.find(c => normalize(c) === trimmed)

    if (matchedCode) {
      const guideMatch = auth.guideCodes.some(c => normalize(c) === trimmed)

      sessionStorage.setItem('wedding_auth', 'true')
      sessionStorage.setItem('wedding_invite_code', matchedCode)
      if (guideMatch) {
        sessionStorage.setItem('wedding_guide', 'true')
        setIsGuide(true)
        setLang('fr') // guide page is French-only
      } else {
        sessionStorage.removeItem('wedding_guide')
        setIsGuide(false)
      }
      setInviteCode(matchedCode)
      setAuthenticated(true)
      setError(false)
    } else {
      setError(true)
      setShaking(true)
      setTimeout(() => setShaking(false), 600)
    }
  }, [code, setLang])

  const logout = useCallback(() => {
    sessionStorage.removeItem('wedding_auth')
    sessionStorage.removeItem('wedding_guide')
    sessionStorage.removeItem('wedding_invite_code')
    setAuthenticated(false)
    setIsGuide(false)
    setInviteCode('')
    setCode('')
    setError(false)
  }, [])

  if (!mounted) {
    return (
      <div className="fixed inset-0 bg-ivory flex items-center justify-center">
        <motion.div
          className="w-1 h-1 rounded-full bg-gold"
          animate={{ scale: [1, 2.5, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    )
  }

  return (
    <AuthContext.Provider value={{ authenticated, isGuide, inviteCode, logout }}>
      <AnimatePresence mode="wait">
        {!authenticated ? (
          <motion.div
            key="gate"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-ivory flex items-center justify-center px-6"
          >
            {/* Background decorative rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
              <div className="w-[600px] h-[600px] rounded-full border border-gold-pale/30 absolute" />
              <div className="w-[800px] h-[800px] rounded-full border border-gold-pale/20 absolute" />
              <div className="w-[1000px] h-[1000px] rounded-full border border-gold-pale/10 absolute" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              className="relative z-10 flex flex-col items-center gap-8 w-full max-w-sm text-center"
            >
              {/* Ornament */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold" />
                <span className="text-gold text-sm tracking-[0.3em] uppercase font-sans">✦</span>
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold" />
              </div>

              {/* Couple names */}
              <div>
                <p className="font-script text-5xl text-charcoal leading-tight">
                  Amine & Cyrine
                </p>
                <p className="font-heading text-sm tracking-[0.25em] text-warm-grey mt-2 uppercase">
                  3 Octobre 2026
                </p>
              </div>

              {/* Divider */}
              <div className="divider-gold w-24" />

              {/* Gate text */}
              <div>
                <h1 className="font-heading text-2xl font-medium text-charcoal">{t.title}</h1>
                <p className="text-warm-grey text-sm mt-1">{t.subtitle}</p>
              </div>

              {/* Input */}
              <motion.div
                animate={shaking ? { x: [-8, 8, -8, 8, -4, 4, 0] } : { x: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <input
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value)
                    setError(false)
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && submit()}
                  placeholder={t.placeholder}
                  className={`
                    w-full px-5 py-3.5 text-center text-charcoal bg-surface border rounded-none
                    font-sans text-sm tracking-widest uppercase outline-none
                    placeholder:text-warm-grey-2 placeholder:normal-case placeholder:tracking-normal
                    transition-colors duration-300
                    ${error
                      ? 'border-red-300 focus:border-red-400'
                      : 'border-gold-pale focus:border-gold'
                    }
                  `}
                  autoComplete="off"
                  autoFocus
                />
                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-red-400 text-xs mt-2 text-center"
                    >
                      {t.error}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Button */}
              <button
                onClick={submit}
                className="
                  w-full py-3.5 bg-charcoal text-ivory font-heading text-sm tracking-[0.3em] uppercase
                  hover:bg-gold transition-colors duration-500 cursor-pointer
                "
              >
                {t.button}
              </button>

              {/* Bottom ornament */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-px bg-gradient-to-r from-transparent to-gold-pale" />
                <span className="text-gold-pale text-xs">✦</span>
                <div className="w-8 h-px bg-gradient-to-l from-transparent to-gold-pale" />
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="flex flex-col min-h-dvh"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </AuthContext.Provider>
  )
}

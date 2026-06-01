'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import type { Language } from '@/src/types/wedding'

interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'fr',
  setLang: () => {},
})

export function useLanguage() {
  return useContext(LanguageContext)
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('fr')

  useEffect(() => {
    const saved = localStorage.getItem('wedding_lang') as Language | null
    if (saved && ['fr', 'en', 'ar'].includes(saved)) {
      applyLang(saved)
      setLangState(saved)
    }
  }, [])

  const applyLang = (l: Language) => {
    const html = document.documentElement
    html.setAttribute('lang', l)
    html.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr')
  }

  const setLang = useCallback((l: Language) => {
    setLangState(l)
    applyLang(l)
    localStorage.setItem('wedding_lang', l)
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

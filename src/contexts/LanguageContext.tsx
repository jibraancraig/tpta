'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { en } from '@/lib/translations/en'
import { es } from '@/lib/translations/es'

// Add more languages as needed
const translations = {
  en,
  es,
  // fr: french translations
  // de: german translations
  // pt: portuguese translations
  // ja: japanese translations
  // zh: chinese translations
  // ko: korean translations
}

type Language = keyof typeof translations

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: keyof typeof en) => string
  availableLanguages: Language[]
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    // Get language from localStorage or browser preference
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && translations[savedLanguage]) {
      setLanguageState(savedLanguage)
    } else {
      // Try to detect browser language
      const browserLang = navigator.language.split('-')[0] as Language
      if (translations[browserLang]) {
        setLanguageState(browserLang)
      }
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('language', lang)
  }

  const t = (key: keyof typeof en): string => {
    return translations[language]?.[key] || translations.en[key] || key
  }

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
    availableLanguages: Object.keys(translations) as Language[],
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

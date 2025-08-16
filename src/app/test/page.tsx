'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export default function TestPage() {
  const { t, language } = useLanguage()
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-800 mb-4">
          {t('testPageWorking')}
        </h1>
        <p className="text-lg text-blue-600">
          {t('testPageDescription')}
        </p>
        <div className="mt-8 p-4 bg-white rounded-lg shadow">
          <p className="text-gray-800">
            {t('currentTime')} {new Date().toLocaleString()}
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Current language: {language}
          </p>
        </div>
      </div>
    </div>
  )
}

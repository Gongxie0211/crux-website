'use client'
import { createContext, useContext } from 'react'

export type Lang = 'jp' | 'en'

export const LangContext = createContext<{
  lang: Lang
  setLang: (l: Lang) => void
}>({ lang: 'jp', setLang: () => {} })

export const useLang = () => useContext(LangContext)

export function t(jp: string, en: string, lang: Lang) {
  return lang === 'jp' ? jp : en
}

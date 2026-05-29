'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLang, t } from '../lib/i18n'
import { useState } from 'react'

const navItems = [
  { jp: 'ホーム', en: 'Home', href: '/' },
  { jp: '技術・製品', en: 'Technology', href: '/technology' },
  { jp: '事例', en: 'Cases', href: '/cases' },
  { jp: 'CRUXについて', en: 'About', href: '/about' },
  { jp: 'お問い合わせ', en: 'Contact', href: '/contact' },
]

export default function Nav() {
  const { lang, setLang } = useLang()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur border-b border-[#C9A84C]/20">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-display-en text-xl tracking-[0.2em] text-[#F5F3EF]">CRUX</span>
          <span className="text-[9px] tracking-[0.3em] text-[#C9A84C] uppercase">Tokyo Japan</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-xs tracking-widest uppercase transition-colors ${
                pathname === item.href
                  ? 'text-[#C9A84C]'
                  : 'text-[#8C8C8C] hover:text-[#F5F3EF]'
              }`}
            >
              {t(item.jp, item.en, lang)}
            </Link>
          ))}
        </nav>

        {/* Lang toggle + mobile menu */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setLang(lang === 'jp' ? 'en' : 'jp')}
            className="text-xs tracking-widest border border-[#C9A84C]/40 text-[#C9A84C] px-3 py-1 hover:bg-[#C9A84C]/10 transition-colors"
          >
            {lang === 'jp' ? 'EN' : 'JP'}
          </button>
          <button
            className="md:hidden text-[#F5F3EF]"
            onClick={() => setOpen(!open)}
          >
            <span className="block w-5 h-px bg-current mb-1" />
            <span className="block w-5 h-px bg-current mb-1" />
            <span className="block w-5 h-px bg-current" />
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden bg-[#0A0A0A] border-t border-[#C9A84C]/20 px-6 py-4">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm tracking-widest uppercase text-[#8C8C8C] hover:text-[#F5F3EF] border-b border-white/5"
            >
              {t(item.jp, item.en, lang)}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}

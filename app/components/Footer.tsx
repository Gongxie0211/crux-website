'use client'
import Link from 'next/link'
import { useLang, t } from '../lib/i18n'

export default function Footer() {
  const { lang } = useLang()
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#C9A84C]/20 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="font-display-en text-lg tracking-[0.2em] text-[#F5F3EF]">CRUX</div>
            <p className="text-xs text-[#C9A84C] mt-1 tracking-wide">
              {t('あなたの建築資産を、日本の技術で守る。', 'Building Asset Protection. Japanese Precision.', lang)}
            </p>
          </div>
          <div className="flex gap-6 text-xs text-[#8C8C8C] tracking-wider">
            <Link href="/about" className="hover:text-[#F5F3EF] transition-colors">
              {t('会社概要', 'About CRUX', lang)}
            </Link>
            <Link href="/contact" className="hover:text-[#F5F3EF] transition-colors">
              {t('プライバシーポリシー', 'Privacy Policy', lang)}
            </Link>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-white/5 text-xs text-[#8C8C8C]">
          {t('© 2026 クラックス合同会社. All rights reserved.', '© 2026 CRUX LLC. All rights reserved.', lang)}
        </div>
      </div>
    </footer>
  )
}

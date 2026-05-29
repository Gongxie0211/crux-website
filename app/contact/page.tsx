'use client'
import { useState } from 'react'
import Image from 'next/image'
import { useLang, t } from '../lib/i18n'

export default function Contact() {
  const { lang } = useLang()
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO: connect to email service (Resend / SendGrid)
    setSubmitted(true)
  }

  return (
    <>
      {/* HERO */}
      <section className="relative py-32 px-6 border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <Image src="/images/meeting.png" alt="Meeting" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-[#0A0A0A]/80" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-4">Contact</p>
          <h1 className={`text-4xl md:text-5xl leading-tight max-w-xl mb-6 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t('まず、話しましょう。', "Let's talk.", lang)}
          </h1>
          <p className="text-[#8C8C8C] text-sm max-w-lg font-body-jp">
            {t(
              'CRUXへの相談は、全て無料です。初回は30分程度のビデオ通話またはメールでのやり取りから始めます。物件の詳細がなくても構いません。「気になっている」だけで十分です。',
              "All initial consultations with CRUX are complimentary. A 30-minute video call or an email exchange — whichever you prefer. You don't need to have all the details ready. A question is enough to start.",
              lang
            )}
          </p>
        </div>
      </section>

      {/* FORM */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm text-[#8C8C8C] leading-relaxed mb-2 font-body-jp">
            {t(
              'CRUXは、急かしません。あなたのペースで、あなたの課題を話してください。私たちは聞くことから始めます。',
              "CRUX doesn't rush the conversation. Take your time. Tell us about your property, your concerns, or simply what's on your mind. We listen before we speak.",
              lang
            )}
          </p>
          <p className="text-xs text-[#C9A84C] tracking-wider mb-10">
            {t('対応言語: 日本語・英語', 'Languages: Japanese and English', lang)}
          </p>

          {submitted ? (
            <div className="border border-[#C9A84C]/40 p-10 text-center">
              <h3 className={`text-2xl mb-4 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
                {t('ご連絡ありがとうございます。', 'Thank you for reaching out.', lang)}
              </h3>
              <p className="text-sm text-[#8C8C8C] font-body-jp">
                {t(
                  'メッセージを受け取りました。CRUXは、1〜2営業日以内にご返信します。',
                  'Your message has been received. CRUX will respond within 1–2 business days.',
                  lang
                )}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-[#8C8C8C] mb-2">
                  {t('お名前', 'Your Name', lang)} <span className="text-[#C9A84C]">*</span>
                </label>
                <input required name="name" type="text" className="w-full bg-transparent border border-white/20 px-4 py-3 text-sm text-[#F5F3EF] focus:outline-none focus:border-[#C9A84C] transition-colors" />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-[#8C8C8C] mb-2">
                  {t('メールアドレス', 'Email Address', lang)} <span className="text-[#C9A84C]">*</span>
                </label>
                <input required name="email" type="email" className="w-full bg-transparent border border-white/20 px-4 py-3 text-sm text-[#F5F3EF] focus:outline-none focus:border-[#C9A84C] transition-colors" />
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-[#8C8C8C] mb-2">
                  {t('物件の所在地（国・都市）', 'Property Location (Country / City)', lang)}
                </label>
                <input name="location" type="text" className="w-full bg-transparent border border-white/20 px-4 py-3 text-sm text-[#F5F3EF] focus:outline-none focus:border-[#C9A84C] transition-colors" />
              </div>

              {/* Property type */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-[#8C8C8C] mb-2">
                  {t('物件の種類', 'Property Type', lang)}
                </label>
                <select name="type" className="w-full bg-[#0A0A0A] border border-white/20 px-4 py-3 text-sm text-[#F5F3EF] focus:outline-none focus:border-[#C9A84C] transition-colors">
                  <option value="">{t('選択してください', 'Please select', lang)}</option>
                  <option value="residential">{t('住宅', 'Residential', lang)}</option>
                  <option value="commercial">{t('商業施設', 'Commercial', lang)}</option>
                  <option value="other">{t('その他', 'Other', lang)}</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-[#8C8C8C] mb-2">
                  {t('お問い合わせの内容', 'What would you like to discuss?', lang)}
                </label>
                <textarea name="message" rows={5} className="w-full bg-transparent border border-white/20 px-4 py-3 text-sm text-[#F5F3EF] focus:outline-none focus:border-[#C9A84C] transition-colors resize-none" />
              </div>

              {/* Preferred contact */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-[#8C8C8C] mb-2">
                  {t('希望の連絡方法', 'Preferred Contact Method', lang)}
                </label>
                <select name="contact_method" className="w-full bg-[#0A0A0A] border border-white/20 px-4 py-3 text-sm text-[#F5F3EF] focus:outline-none focus:border-[#C9A84C] transition-colors">
                  <option value="email">{t('メール', 'Email', lang)}</option>
                  <option value="video">{t('ビデオ通話', 'Video Call', lang)}</option>
                  <option value="either">{t('どちらでも', 'No Preference', lang)}</option>
                </select>
              </div>

              {/* Privacy */}
              <div className="flex items-start gap-3">
                <input required name="privacy" type="checkbox" id="privacy" className="mt-1 accent-[#C9A84C]" />
                <label htmlFor="privacy" className="text-xs text-[#8C8C8C] leading-relaxed font-body-jp">
                  {t('個人情報の取り扱いについて同意します', "I agree to CRUX's privacy policy", lang)}
                  <span className="text-[#C9A84C] ml-1">*</span>
                </label>
              </div>

              <button type="submit" className="w-full bg-[#C9A84C] text-[#0A0A0A] py-4 text-xs tracking-widest uppercase hover:bg-[#C9A84C]/80 transition-all font-medium">
                {t('送信する', 'Send Message', lang)}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}

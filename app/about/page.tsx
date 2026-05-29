'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useLang, t } from '../lib/i18n'

export default function About() {
  const { lang } = useLang()

  const tableRows = [
    { jp: ['社名', 'クラックス合同会社'], en: ['Company Name (JP)', 'クラックス合同会社'] },
    { jp: ['英語社名', 'CRUX LLC'], en: ['Company Name (EN)', 'CRUX LLC'] },
    { jp: ['設立', '[設立年月]'], en: ['Established', '[Year / Month]'] },
    { jp: ['代表社員', '[氏名]'], en: ['Representative', '[Full Name]'] },
    { jp: ['所在地', '[住所]'], en: ['Headquarters', '[Address]'] },
    { jp: ['事業内容', '建築資産保護コーティングの施工・販売・海外独占販売'], en: ['Business', 'Application, sales, and exclusive international distribution of architectural asset protection coatings'] },
    { jp: ['主力製品', 'XOP（浸透型フッ素系外壁保護コーティング）/ キーストーン社製造'], en: ['Primary Solution', 'XOP — Penetrating Fluorine-Based Exterior Protection Coating (Manufactured by Keystone Co., Ltd.)'] },
    { jp: ['対応エリア', 'ハワイ・ドバイ・韓国・モロッコ 他'], en: ['Service Areas', 'Hawaii, Dubai, South Korea, Morocco, and beyond'] },
    { jp: ['お問い合わせ', '[メールアドレス]'], en: ['Contact', '[Email Address]'] },
  ]

  return (
    <>
      {/* HERO */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0 z-0">
          <Image src="/images/stars.png" alt="Southern Cross stars" fill className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/50 to-[#0A0A0A]" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-4">About CRUX</p>
          <h1 className={`text-4xl md:text-5xl leading-tight max-w-2xl mb-6 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t("南十字星は、迷わない者の道しるべです。", "The Southern Cross doesn't move. That's the point.", lang)}
          </h1>
          <p className="text-[#8C8C8C] text-sm max-w-xl font-body-jp">
            {t(
              '航海者が南十字星を見上げるように、資産オーナーが頼れる確かな判断軸がある。CRUXはその存在を目指しています。',
              'For centuries, navigators fixed their course by Crux — the Southern Cross. Unwavering. Precise. Reliable. That is the standard we hold ourselves to for every asset owner we serve.',
              lang
            )}
          </p>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-4">
            {t('なぜ「CRUX」なのか', 'Why CRUX', lang)}
          </p>
          <h2 className={`text-3xl md:text-4xl leading-tight mb-8 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t('道しるべは、いつも同じ場所にある。', "True north doesn't negotiate.", lang)}
          </h2>
          <p className="text-sm text-[#8C8C8C] leading-relaxed font-body-jp whitespace-pre-line">
            {t(
              '南十字星（Crux）は、南半球の夜空で最も小さく、しかし最も確実な星座です。嵐の夜も、霧の夜も、その場所は変わらない。だから航海者たちは、それを信じて進むことができた。\n\nCRUXという名には、そのような意味を込めています。\n\n海外に不動産資産を持つオーナーにとって、現地の状況は常に不確かです。何が起きているかわからない、誰を信じればいいかわからない。そんな状況の中で、CRUXは動じない判断軸として機能します。\n\n技術の話をする前に、まずオーナーの立場に立つ。販売のための言葉ではなく、資産を守るための言葉を選ぶ。CRUXが提供するのは、その誠実さです。',
              "The Southern Cross — Crux — is the smallest constellation in the night sky. But for navigators of the southern hemisphere, it has been the most trusted fixed point for centuries. On stormy nights. On foggy nights. It doesn't move. So they could.\n\nThat is the company we are building.\n\nFor Japanese asset owners with properties abroad, uncertainty is the default condition. What's happening to the building? Who do you trust for an honest assessment? When is the right time to act?\n\nCRUX exists to answer those questions without agenda. Before we talk technology, we listen. Before we recommend, we assess. The language we speak is not sales — it is stewardship.",
              lang
            )}
          </p>
        </div>
      </section>

      {/* PRESIDENT */}
      <section className="bg-[#0D0D0D] py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-80">
            <Image src="/images/president.png" alt="Representative" fill className="object-cover object-top" />
          </div>
          <div>
            <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-4">
              {t('代表について', 'Representative', lang)}
            </p>
            <h2 className={`text-3xl mb-2 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>[氏名]</h2>
            <p className="text-xs text-[#8C8C8C] tracking-wider mb-6">
              {t('代表社員 / クラックス合同会社', 'Representative Member / CRUX LLC', lang)}
            </p>
            <p className="text-sm text-[#8C8C8C] leading-relaxed font-body-jp whitespace-pre-line">
              {t(
                '[氏名]は、建設・不動産分野での営業・施工管理のキャリアを経て、建築資産の保護という分野に長年携わってきた。\n\n海外に資産を持つ日本人オーナーが直面する課題——技術・言語・距離の壁——を解決することを使命とし、CRUXを設立。\n\n「施工業者でも代理店でもなく、オーナーの参謀として動く会社にしたかった。」\n\n世界各地の日本人経営者・実業家ネットワークと共に、日本の技術を世界の資産保護へ届ける活動を続けている。',
                "[Name] spent years in construction sales and project management before focusing on the field of building asset protection. Recognizing the gap faced by Japanese asset owners abroad — navigating foreign maintenance environments without trusted technical guidance — [he] founded CRUX to close it.\n\n\"I didn't want to build another contractor or distributor. I wanted to build the company I would have wanted as a property owner myself.\"\n\n[He] continues to work alongside a global network of Japanese business leaders and entrepreneurs, bringing Japanese engineering to building asset protection worldwide.",
                lang
              )}
            </p>
          </div>
        </div>
      </section>

      {/* COMPANY TABLE */}
      <section className="py-24 px-6 bg-[#F5F3EF] text-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.4em] uppercase text-[#8C8C8C] mb-8">
            {t('会社概要', 'Company Information', lang)}
          </p>
          <table className="w-full text-sm">
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-black/10">
                  <td className="py-4 pr-8 text-[#8C8C8C] font-body-jp w-1/3 align-top">{lang === 'jp' ? row.jp[0] : row.en[0]}</td>
                  <td className="py-4 text-[#0A0A0A] font-body-jp">{lang === 'jp' ? row.jp[1] : row.en[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className={`text-3xl mb-6 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t('まず、私たちの考え方を聞いてみてください。', 'Hear how we think before you decide anything.', lang)}
          </h2>
          <p className="text-[#8C8C8C] text-sm mb-8 font-body-jp">
            {t(
              '売り込みの場は設けません。資産の現状と課題を共有していただければ、CRUXの視点でお伝えできることをお話しします。',
              "No sales pitch. Share your property situation and what's on your mind. We'll tell you what we see, what we'd recommend, and what we'd leave alone.",
              lang
            )}
          </p>
          <Link href="/contact" className="inline-block bg-[#C9A84C] text-[#0A0A0A] px-10 py-4 text-xs tracking-widest uppercase hover:bg-[#C9A84C]/80 transition-all font-medium">
            {t('無料相談を予約する', 'Book a Free Consultation', lang)}
          </Link>
        </div>
      </section>
    </>
  )
}

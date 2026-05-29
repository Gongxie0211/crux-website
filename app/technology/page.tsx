'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useLang, t } from '../lib/i18n'

export default function Technology() {
  const { lang } = useLang()

  const tableRows = [
    { jp: ['保護の仕組み', '表面に膜を形成', '素材内部に浸透・結合'], en: ['Protection Method', 'Forms surface film', 'Penetrates and bonds internally'] },
    { jp: ['素材への影響', '透湿性・質感が変化する場合あり', '素材本来の状態を維持'], en: ['Effect on Substrate', 'May alter texture/breathability', 'Preserves original material state'] },
    { jp: ['耐久性', '5〜10年', '長期間（環境による）'], en: ['Durability', '5–10 years', 'Extended lifespan'] },
    { jp: ['劣化時の症状', '剥落・クラック・変色', '徐々に効果が低減'], en: ['Deterioration Pattern', 'Peeling, cracking, discoloration', 'Gradual reduction in efficacy'] },
    { jp: ['維持管理', '定期的な塗り直しが必要', '維持管理コストが低い'], en: ['Maintenance', 'Regular reapplication required', 'Low ongoing maintenance cost'] },
  ]

  return (
    <>
      {/* HERO */}
      <section className="relative py-32 px-6 border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <Image src="/images/xop-penetration.png" alt="XOP penetration" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-[#0A0A0A]/80" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-4">Technology</p>
          <h1 className={`text-4xl md:text-5xl leading-tight max-w-2xl mb-6 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t('建築資産を守る技術の話をしましょう。', "Let's talk about building protection technology.", lang)}
          </h1>
          <p className="text-[#8C8C8C] text-sm max-w-xl font-body-jp">
            {t(
              'ただし、技術の自慢ではありません。この技術があなたの資産にとって何を意味するか、という話です。',
              "Not a technical pitch. A frank conversation about what this technology means for your asset.",
              lang
            )}
          </p>
        </div>
      </section>

      {/* XOP INTRO */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-4">
              {t('CRUXの主力ソリューション', "CRUX's Primary Solution", lang)}
            </p>
            <h2 className={`text-3xl leading-tight mb-6 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
              {t('XOP — 日本初、浸透型フッ素系外壁保護コーティング', "XOP — Japan's First Penetrating Fluorine-Based Exterior Protection Coating", lang)}
            </h2>
            <p className="text-sm text-[#8C8C8C] leading-relaxed mb-8 font-body-jp">
              {t(
                'XOPは、株式会社キーストーンが開発・製造する、日本初の浸透型フッ素系外壁保護コーティングです。表面に膜を作る従来の塗料とは根本的に異なります。XOPはコンクリートや石材の内部に浸透し、素材の分子レベルで結合することで、劣化の根本原因である「水と汚染物質の侵入」を防ぎます。CRUXは、このXOPの海外独占販売権を持ち、施工から品質管理まで一貫して提供します。',
                "XOP is developed and manufactured by Keystone Co., Ltd. Unlike conventional surface coatings that form a film on top of the substrate, XOP penetrates deep into concrete, stone, and masonry — bonding at the molecular level to block water infiltration and contaminant ingress. CRUX holds exclusive international distribution rights for XOP and manages all aspects of delivery, application, and quality control.",
                lang
              )}
            </p>
            <ul className="space-y-3">
              {(lang === 'jp' ? [
                '表面に膜を作らないため、素材の質感・透湿性を維持',
                'フッ素系ポリマーの高い耐候性・耐薬品性',
                '施工後の維持管理コストを大幅に削減',
                'コンクリート・石材・タイルなど幅広い素材に対応',
                '紫外線・酸性雨・塩害に対して長期間有効',
              ] : [
                'No surface film — substrate texture and breathability preserved',
                'Fluorine polymer chemistry: superior weather and chemical resistance',
                'Dramatically reduces long-term maintenance expenditure',
                'Compatible with concrete, stone, tile, and masonry',
                'Long-term protection against UV, acid rain, and salt damage',
              ]).map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#8C8C8C] font-body-jp">
                  <span className="text-[#C9A84C] mt-0.5 shrink-0">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-80 md:h-full min-h-64">
            <Image src="/images/xop-penetration.png" alt="XOP penetration technology" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="bg-[#0D0D0D] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-12 text-center">Before / After</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs tracking-widest uppercase text-[#8C8C8C] mb-3">{t('施工前', 'Before', lang)}</p>
              <div className="relative h-64">
                <Image src="/images/before.png" alt="Before application" fill className="object-cover" />
              </div>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-[#C9A84C] mb-3">{t('施工後', 'After', lang)}</p>
              <div className="relative h-64">
                <Image src="/images/after.png" alt="After application" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className={`text-2xl mb-8 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t('XOP vs. 一般的な外壁コーティング', 'XOP vs. Conventional Exterior Coatings', lang)}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#C9A84C]/40">
                  <th className="text-left py-3 pr-6 text-[#8C8C8C] font-normal tracking-wider text-xs uppercase w-1/3">
                    {t('比較項目', 'Comparison', lang)}
                  </th>
                  <th className="text-left py-3 pr-6 text-[#8C8C8C] font-normal tracking-wider text-xs uppercase w-1/3">
                    {t('一般的なコーティング', 'Conventional', lang)}
                  </th>
                  <th className="text-left py-3 text-[#C9A84C] font-normal tracking-wider text-xs uppercase w-1/3">XOP</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr key={i} className="border-b border-white/5">
                    <td className="py-4 pr-6 text-[#F5F3EF] font-body-jp">{lang === 'jp' ? row.jp[0] : row.en[0]}</td>
                    <td className="py-4 pr-6 text-[#8C8C8C] font-body-jp">{lang === 'jp' ? row.jp[1] : row.en[1]}</td>
                    <td className="py-4 text-[#C9A84C] font-body-jp">{lang === 'jp' ? row.jp[2] : row.en[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* KEYSTONE */}
      <section className="bg-[#F5F3EF] text-[#0A0A0A] py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.4em] uppercase text-[#8C8C8C] mb-4">
            {t('なぜXOPをCRUXが届けるのか', 'Why CRUX Delivers XOP', lang)}
          </p>
          <h2 className={`text-3xl md:text-4xl leading-tight mb-6 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t('製造は株式会社キーストーン。届けるのはCRUX。', 'Engineered by Keystone. Delivered by CRUX.', lang)}
          </h2>
          <p className="text-sm leading-relaxed text-[#1C2B3A] font-body-jp">
            {t(
              'XOPを開発・製造しているのは、日本国内で豊富な実績を持つ株式会社キーストーンです。CRUXはキーストーンの製品の品質を深く理解した上で、海外市場への展開パートナーとして独占的な販売・施工権を保有しています。CRUXが提供するのは製品単体ではありません。現地の建物状況の診断、適切な施工計画の立案、施工品質の管理、そしてオーナーへの長期的なアドバイザリーを一体として提供します。',
              "XOP is developed and manufactured by Keystone Co., Ltd., a Japanese company with an established track record in building protection. CRUX holds exclusive international rights for XOP — not simply as a distributor, but as a delivery partner with deep technical knowledge. What CRUX provides is not a product. It's a complete protection system: on-site diagnosis, application planning, quality-controlled implementation, and long-term ownership advisory.",
              lang
            )}
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className={`text-3xl mb-6 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t('技術の話は、現場の話から始まります。', 'The right technology starts with the right diagnosis.', lang)}
          </h2>
          <p className="text-[#8C8C8C] text-sm mb-8 font-body-jp">
            {t(
              'お持ちの物件の素材・環境・現状を教えてください。CRUXが適切な保護計画を提案します。',
              "Share your property's location, surface type, and current condition. CRUX will assess your situation and recommend a protection strategy built for your asset.",
              lang
            )}
          </p>
          <Link href="/contact" className="inline-block bg-[#C9A84C] text-[#0A0A0A] px-10 py-4 text-xs tracking-widest uppercase hover:bg-[#C9A84C]/80 transition-all font-medium">
            {t('物件を相談する', 'Discuss Your Property', lang)}
          </Link>
        </div>
      </section>
    </>
  )
}

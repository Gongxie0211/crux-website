'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useLang, t } from './lib/i18n'

function StatItem({ number, labelJp, labelEn, lang }: { number: string; labelJp: string; labelEn: string; lang: 'jp' | 'en' }) {
  return (
    <div className="text-center px-6 py-8">
      <div className="font-display-en text-4xl text-[#C9A84C] mb-2">{number}</div>
      <div className="text-xs text-[#8C8C8C] tracking-wider">{t(labelJp, labelEn, lang)}</div>
    </div>
  )
}

export default function Home() {
  const { lang } = useLang()

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <Image src="/images/hero-facade.png" alt="Building facade" fill className="object-cover opacity-40" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/60 via-transparent to-[#0A0A0A]" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-32">
          <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-6">
            {t('建築資産保護の専門家', 'Building Asset Protection Specialist', lang)}
          </p>
          <h1 className={`text-4xl md:text-6xl leading-tight mb-6 max-w-3xl ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {lang === 'jp'
              ? <><span>あなたの建築資産を、</span><br /><span>日本の技術で守る。</span></>
              : <><span>Building Asset Protection.</span><br /><span>Japanese Precision.</span></>
            }
          </h1>
          <p className="text-[#8C8C8C] text-sm md:text-base leading-relaxed max-w-xl mb-10 font-body-jp">
            {t(
              '海外に持つ不動産は、あなたの資産の一部です。劣化は静かに、しかし確実に進みます。CRUXは、建築資産保護の専門家として、オーナーが本当に必要な判断軸を提供します。',
              'Your properties abroad are more than real estate. They are assets that demand the same discipline as any other investment. Deterioration is silent — until it becomes expensive.',
              lang
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/technology" className="border border-[#C9A84C] text-[#C9A84C] px-8 py-3 text-xs tracking-widest uppercase hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all text-center">
              {t('技術について知る', 'Explore Our Technology', lang)}
            </Link>
            <Link href="/contact" className="bg-[#C9A84C] text-[#0A0A0A] px-8 py-3 text-xs tracking-widest uppercase hover:bg-[#C9A84C]/80 transition-all font-medium text-center">
              {t('無料相談を予約する', 'Book a Free Consultation', lang)}
            </Link>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="bg-[#F5F3EF] text-[#0A0A0A] py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-[#8C8C8C] mb-4">
              {t('あなたの建物に、いま何が起きているか', "What's Happening to Your Building Right Now", lang)}
            </p>
            <h2 className={`text-3xl md:text-4xl leading-tight mb-6 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
              {t('建物の劣化は、資産の損失である。', 'Building deterioration is asset erosion.', lang)}
            </h2>
            <p className="text-sm leading-relaxed text-[#1C2B3A] font-body-jp">
              {t(
                '外壁のひび割れ、塗装の剥落、コンクリートへの水の浸入。それは「見た目の問題」ではありません。放置すれば構造体そのものが傷み、修繕コストは何十倍にも膨らみます。海外の物件であれば、オーナー自身が現場を確認できる機会は限られています。CRUXは、そのリスクをオーナーの代わりに見極め、正しい保護手段を選び、確実に施工します。',
                "Cracks in exterior walls. Paint failure. Water infiltrating concrete. These are not cosmetic issues. Left unaddressed, structural damage compounds — and remediation costs multiply accordingly. When your property is abroad, you rarely have the luxury of seeing it firsthand. CRUX acts as your eyes on the ground, your technical advisor, and your implementation partner.",
                lang
              )}
            </p>
          </div>
          <div className="relative h-64 md:h-80">
            <Image src="/images/before.png" alt="Building deterioration" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* WHY CRUX */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-[0.4em] uppercase text-[#C9A84C] mb-4">
            {t('CRUXが選ばれる理由', 'Why Property Owners Choose CRUX', lang)}
          </p>
          <h2 className={`text-3xl md:text-4xl leading-tight mb-16 max-w-2xl ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t(
              '施工業者でも代理店でもない。建築資産保護の専門家です。',
              'We are not a contractor. We are not a distributor. We are your Building Asset Protection Partner.',
              lang
            )}
          </h2>
          <div className="grid md:grid-cols-3 gap-px bg-white/5">
            {[
              {
                labelJp: '資産家の視点', labelEn: 'Asset-Owner Perspective',
                titleJp: '建物を「物件」ではなく「資産」として扱います。',
                titleEn: 'We think in assets, not square meters.',
                bodyJp: 'CRUXはオーナーの財務的判断を支える参謀として機能します。工事の提案ではなく、資産保護の戦略を提供します。',
                bodyEn: "CRUX functions as a strategic advisor to property owners. We don't pitch projects. We recommend what protects your asset — and what doesn't.",
              },
              {
                labelJp: '日本品質の技術', labelEn: 'Japanese Engineering',
                titleJp: '日本国内で実証された技術を、海外の現場に届けます。',
                titleEn: 'Proven technology, delivered precisely.',
                bodyJp: '主力ソリューションであるXOPは、日本初の浸透型フッ素系外壁保護コーティング。キーストーン社との連携のもと、海外展開を推進しています。',
                bodyEn: "Our flagship solution, XOP, is Japan's first penetrating fluorine-based exterior protection coating — engineered by Keystone Co., Ltd. and brought to international markets exclusively through CRUX.",
              },
              {
                labelJp: '確かな判断軸', labelEn: 'Honest Guidance',
                titleJp: '何をすべきか、何をすべきでないかを、正直に伝えます。',
                titleEn: "We tell you what needs to be done. And what doesn't.",
                bodyJp: 'CRUXは販売のために動きません。オーナーにとって最善の判断を、専門知識と現場経験をもとに提示します。',
                bodyEn: "CRUX doesn't sell for the sake of selling. Our value is in judgment — backed by technical expertise and real-world application experience.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-[#0D0D0D] p-8 border border-white/5">
                <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-4">{t(item.labelJp, item.labelEn, lang)}</p>
                <h3 className={`text-lg leading-snug mb-4 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
                  {t(item.titleJp, item.titleEn, lang)}
                </h3>
                <p className="text-sm text-[#8C8C8C] leading-relaxed font-body-jp">
                  {t(item.bodyJp, item.bodyEn, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-[#C9A84C]/20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          <StatItem number="[XX]+" labelJp="施工・コンサルティング実績" labelEn="Projects Completed" lang={lang} />
          <StatItem number="[XX]" labelJp="対応エリア（カ国）" labelEn="Countries Served" lang={lang} />
          <StatItem number="[XX]" labelJp="建築資産保護の専門経験（年）" labelEn="Years of Expertise" lang={lang} />
          <StatItem number="[XX]%" labelJp="顧客満足・再依頼率" labelEn="Client Retention Rate" lang={lang} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className={`text-3xl md:text-4xl mb-6 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t('まず、話を聞かせてください。', "Let's start with a conversation.", lang)}
          </h2>
          <p className="text-[#8C8C8C] text-sm leading-relaxed mb-8 font-body-jp">
            {t(
              '現在の物件の状態、気になっていること、何でも構いません。CRUXは、初回相談を無料で承っています。売り込みは一切しません。',
              'Tell us about your property — its location, your concerns, or simply your questions. CRUX offers a complimentary first consultation with no sales pressure.',
              lang
            )}
          </p>
          <Link href="/contact" className="inline-block bg-[#C9A84C] text-[#0A0A0A] px-10 py-4 text-xs tracking-widest uppercase hover:bg-[#C9A84C]/80 transition-all font-medium">
            {t('無料相談を予約する', 'Book Your Free Consultation', lang)}
          </Link>
        </div>
      </section>
    </>
  )
}

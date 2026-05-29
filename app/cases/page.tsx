'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useLang, t } from '../lib/i18n'

export default function Cases() {
  const { lang } = useLang()

  return (
    <>
      {/* HERO */}
      <section className="relative py-32 px-6 border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <Image src="/images/dubai.png" alt="Dubai skyline" fill className="object-cover opacity-25" />
          <div className="absolute inset-0 bg-[#0A0A0A]/70" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-4">Cases</p>
          <h1 className={`text-4xl md:text-5xl leading-tight max-w-2xl mb-6 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t('実績は、言葉より正直です。', 'Our work speaks for itself.', lang)}
          </h1>
          <p className="text-[#8C8C8C] text-sm max-w-xl font-body-jp">
            {t(
              'CRUXが関わった建築資産保護の事例をご紹介します。物件の種類・所在地・課題・対応内容を、オーナーのプライバシーに配慮した形でお伝えします。',
              "Below are select building asset protection projects CRUX has delivered. Each case is presented with the property owner's privacy in mind — focused on context, challenge, and outcome.",
              lang
            )}
          </p>
        </div>
      </section>

      {/* TRUST BRIDGE */}
      <section className="py-16 px-6 border-b border-white/5">
        <div className="max-w-4xl mx-auto border-l-2 border-[#C9A84C] pl-8">
          <p className="text-xs tracking-[0.4em] uppercase text-[#8C8C8C] mb-4">
            {t('事例について', 'A Note on Our Case History', lang)}
          </p>
          <p className="text-sm text-[#8C8C8C] leading-relaxed font-body-jp">
            {t(
              'CRUXはスタートアップです。しかし、携わる専門家の経験はスタートアップではありません。建築資産保護の分野において、私たちは長年の現場経験と、XOPをはじめとする実証済みの技術を持ち合わせています。事例の数ではなく、判断の質でお選びください。初回相談は無料です。まず話を聞かせてください。',
              "CRUX is a young company. The expertise behind it is not. Our team brings years of hands-on experience in building protection, combined with XOP — a technology with a demonstrated track record in the Japanese market. We ask you to evaluate us on the quality of our thinking, not the volume of our portfolio. The first consultation is always complimentary. Let's start there.",
              lang
            )}
          </p>
        </div>
      </section>

      {/* CASE 1: DUBAI */}
      <section className="py-24 px-6 border-b border-white/5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div className="relative h-72 md:h-full min-h-64">
            <Image src="/images/dubai.png" alt="Dubai project" fill className="object-cover" />
          </div>
          <div>
            <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-2">🇦🇪 {t('UAE・ドバイ', 'UAE — Dubai', lang)}</p>
            <p className="text-xs text-[#8C8C8C] mb-6 tracking-wider">{t('高級ヴィラ（個人所有）', 'Private Luxury Villa', lang)}</p>

            <div className="space-y-6">
              <div>
                <p className="text-xs tracking-widest uppercase text-[#8C8C8C] mb-2">{t('課題', 'Challenge', lang)}</p>
                <p className="text-sm text-[#F5F3EF] leading-relaxed font-body-jp">
                  {t(
                    'ドバイの強烈な紫外線・砂嵐・海塩混じりの大気により、外壁コンクリートおよびタイル目地の劣化が数年で顕在化。オーナーは日本在住のため、現地確認が年1〜2回に限られていた。',
                    "Severe UV exposure, sandstorms, and salt-laden coastal air had accelerated deterioration of exterior concrete and tile grouting within just a few years. The owner, based in Japan, could inspect the property only once or twice annually.",
                    lang
                  )}
                </p>
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-[#8C8C8C] mb-2">{t('CRUXの対応', 'CRUX Approach', lang)}</p>
                <p className="text-sm text-[#F5F3EF] leading-relaxed font-body-jp">
                  {t(
                    '現地診断 → 劣化優先度マッピング → XOP施工（外壁・基礎周辺）→ 施工完了後の写真・レポートをオーナーに提供',
                    'On-site diagnostic → Deterioration priority mapping → XOP application (exterior walls and foundation) → Post-application photography and full written report delivered to owner',
                    lang
                  )}
                </p>
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-[#C9A84C] mb-2">{t('結果', 'Outcome', lang)}</p>
                <p className="text-sm text-[#F5F3EF] leading-relaxed font-body-jp">
                  {t(
                    '施工後の定期レポーティングにより、オーナーは現地不在でも物件状態を把握。追加の大規模修繕は不要となった。',
                    'Regular remote reporting gave the owner ongoing visibility into property condition. No major structural remediation required following treatment.',
                    lang
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CASE 2: HAWAII */}
      <section className="py-24 px-6 border-b border-white/5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-2">🇺🇸 {t('USA・ハワイ', 'USA — Hawaii', lang)}</p>
            <p className="text-xs text-[#8C8C8C] mb-6 tracking-wider">{t('投資用コンドミニアム（複数棟）', 'Investment Condominium Complex', lang)}</p>

            <div className="space-y-6">
              <div>
                <p className="text-xs tracking-widest uppercase text-[#8C8C8C] mb-2">{t('課題', 'Challenge', lang)}</p>
                <p className="text-sm text-[#F5F3EF] leading-relaxed font-body-jp">
                  {t(
                    '塩害・多湿・紫外線という過酷な海洋性気候にさらされた外壁。管理会社からの報告では「定期的な再塗装が必要」との繰り返しで、コストが累積していた。',
                    "Recurring exterior repainting costs driven by Hawaii's harsh marine climate — salt, humidity, and UV exposure. The property management firm recommended regular repainting cycles with no long-term solution in sight.",
                    lang
                  )}
                </p>
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-[#8C8C8C] mb-2">{t('CRUXの対応', 'CRUX Approach', lang)}</p>
                <p className="text-sm text-[#F5F3EF] leading-relaxed font-body-jp">
                  {t(
                    'XOPの浸透保護を提案 → 一般塗料との長期コスト比較をオーナーに提示 → 施工実施 → 維持管理計画の策定',
                    'Proposed penetrating XOP protection → Presented 10-year cost comparison vs conventional repainting → Applied XOP → Developed ongoing maintenance protocol',
                    lang
                  )}
                </p>
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-[#C9A84C] mb-2">{t('結果', 'Outcome', lang)}</p>
                <p className="text-sm text-[#F5F3EF] leading-relaxed font-body-jp">
                  {t(
                    '再塗装サイクルの延長により、維持費を大幅削減。オーナーはランニングコストの削減分を他の資産投資に充当。',
                    'Extended repainting cycles dramatically reduced maintenance expenditure. Capital freed from maintenance was reallocated to further investment.',
                    lang
                  )}
                </p>
              </div>
            </div>
          </div>
          <div className="relative h-72 md:h-full min-h-64 md:order-last order-first">
            <Image src="/images/hawaii.png" alt="Hawaii project" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className={`text-3xl mb-6 ${lang === 'jp' ? 'font-display-jp' : 'font-display-en'}`}>
            {t('あなたの物件の事例を、ここに加えましょう。', 'Let your property become the next success story.', lang)}
          </h2>
          <p className="text-[#8C8C8C] text-sm mb-8 font-body-jp">
            {t(
              'CRUXは、オーナーと長期的な関係を築くことを重視します。一度の施工で終わりではなく、資産の状態を継続的に見守るパートナーとして機能します。',
              "CRUX builds long-term relationships with asset owners — not one-off project engagements. We stay involved, keep you informed, and act when action is needed.",
              lang
            )}
          </p>
          <Link href="/contact" className="inline-block bg-[#C9A84C] text-[#0A0A0A] px-10 py-4 text-xs tracking-widest uppercase hover:bg-[#C9A84C]/80 transition-all font-medium">
            {t('物件の相談をする', 'Start the Conversation', lang)}
          </Link>
        </div>
      </section>
    </>
  )
}

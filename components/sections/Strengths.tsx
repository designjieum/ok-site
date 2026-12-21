'use client'

import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { SITE, STRENGTHS } from '@/lib/content'
import { Icon } from '@/components/ui/Icon'

const EASE = [0.16, 1, 0.3, 1] as const

/** 바닥 배관 단면도. viewBox를 바꿔 부분만 잘라 쓸 수 있다. */
function Diagram({ viewBox = '0 0 1200 300', labels = true, className = '' }: { viewBox?: string; labels?: boolean; className?: string }) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const L = STRENGTHS.diagramLabels
  // 트리거는 svg 전체에 두고 자식은 variants로 따라온다 (잘라 쓴 단면도에서도 동작)
  const t = (delay: number, duration = 0.5) => (reduce ? { duration: 0 } : { duration, delay, ease: EASE })
  const show = (delay: number) => ({
    variants: { hidden: { opacity: 0 }, show: { opacity: 1, transition: t(delay) } },
  })

  return (
    <motion.svg viewBox={viewBox} fill="none" className={`text-ink ${className}`} aria-hidden="true" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      <defs>
        <pattern id={`hatch-${uid}`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="currentColor" strokeOpacity=".14" strokeWidth="1.5" />
        </pattern>
        <pattern id={`dots-${uid}`} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.3" fill="currentColor" fillOpacity=".18" />
          <circle cx="9" cy="9" r="1" fill="currentColor" fillOpacity=".12" />
        </pattern>
        <pattern id={`new-${uid}`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--color-mint)" strokeOpacity=".9" strokeWidth="1.5" />
        </pattern>
      </defs>

      {/* 층 구조 */}
      <rect x="0" y="150" width="1060" height="14" fill="currentColor" fillOpacity=".07" />
      <line x1="0" y1="150" x2="1060" y2="150" stroke="currentColor" strokeOpacity=".7" strokeWidth="1.5" />
      <rect x="0" y="164" width="1140" height="64" fill={`url(#hatch-${uid})`} />
      <line x1="0" y1="164" x2="1060" y2="164" stroke="currentColor" strokeOpacity=".3" />
      <rect x="0" y="228" width="1200" height="52" fill={`url(#dots-${uid})`} />
      <line x1="0" y1="228" x2="1200" y2="228" stroke="currentColor" strokeOpacity=".45" />
      <line x1="0" y1="280" x2="1200" y2="280" stroke="currentColor" strokeOpacity=".2" strokeDasharray="4 6" />
      {/* 벽 */}
      <rect x="1060" y="72" width="80" height="156" fill={`url(#hatch-${uid})`} />
      <path d="M1060 72 V150 M1140 72 V228" stroke="currentColor" strokeOpacity=".7" strokeWidth="1.5" />

      {labels && (
        <g fill="currentColor" fillOpacity=".5" fontSize="13" fontFamily="var(--font-sans)">
          <text x="12" y="144">마감재</text>
          <text x="12" y="186">몰탈</text>
          <text x="12" y="250">슬래브</text>
        </g>
      )}

      {/* 개방·재시공 구간 */}
      <motion.g {...show(0.9)}>
        <rect x="600" y="150" width="160" height="78" fill={`url(#new-${uid})`} fillOpacity=".35" />
        <rect x="600" y="150" width="160" height="78" stroke="var(--color-mint)" strokeWidth="1.5" strokeDasharray="5 4" />
        {/* 치수선 */}
        <path d="M600 112 H760 M600 104 V120 M760 104 V120" stroke="var(--color-blue)" strokeWidth="1.25" />
        {labels && (
          <text x="680" y="100" textAnchor="middle" fontSize="13" fill="var(--color-blue)" fontFamily="var(--font-sans)" fontWeight="600">
            {L.open}
          </text>
        )}
      </motion.g>

      {/* 배관 (주연: 스크롤에 들어오면 그려진다) */}
      <motion.path
        d="M0 200 H1100 V100 H1176"
        stroke="var(--color-blue)"
        strokeWidth="7"
        strokeLinejoin="miter"
        variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: t(0, 1.2) } }}
      />
      {/* 이음새 */}
      <motion.rect x="664" y="190" width="32" height="20" fill="var(--color-surface)" stroke="currentColor" strokeWidth="1.5" {...show(1)} />
      {/* 수전 */}
      <motion.path d="M1176 92 V122 M1168 92 H1192" stroke="currentColor" strokeWidth="3" {...show(1.1)} />

      {/* 탐지 센서 + 소리 파형 */}
      <path d="M318 150 A22 14 0 0 1 362 150 Z" fill="currentColor" />
      <motion.g stroke="var(--color-blue)" strokeWidth="1.25" {...show(0.5)}>
        <path d="M326 170 Q340 178 354 170" />
        <path d="M320 180 Q340 192 360 180" strokeOpacity=".6" />
      </motion.g>
      {/* 누수 지점 */}
      <motion.g {...show(0.7)}>
        <circle cx="340" cy="200" r="16" stroke="var(--color-mint)" strokeWidth="2" />
        <circle cx="340" cy="200" r="6" fill="var(--color-mint)" />
        <path d="M340 216 q-4 7 0 10 q4 -3 0 -10Z M352 222 q-3 5 0 7 q3 -2 0 -7Z" fill="var(--color-blue)" />
      </motion.g>

      {/* 번호 마커 + 지시선 */}
      {[
        { x: 340, no: '01', to: 136, label: `${L.sensor} → ${L.leak}`, anchor: 'start' as const, dx: 28 },
        { x: 680, no: '02', to: 92, label: L.mortar, anchor: 'start' as const, dx: 28 },
        { x: 1100, no: '03', to: 84, label: L.faucet, anchor: 'end' as const, dx: -28 },
      ].map((m) => (
        <g key={m.no}>
          <path d={`M${m.x} 62 V${m.to}`} stroke="currentColor" strokeOpacity=".5" strokeDasharray="3 4" />
          <circle cx={m.x} cy="42" r="20" fill="var(--color-ink)" />
          <text x={m.x} y="47.5" textAnchor="middle" fontSize="15" fill="var(--color-surface)" fontFamily="var(--font-mono)" fontWeight="500">
            {m.no}
          </text>
          {labels && (
            <text x={m.x + m.dx} y="47" textAnchor={m.anchor} fontSize="14" fill="currentColor" fontFamily="var(--font-sans)" fontWeight="600">
              {m.label}
            </text>
          )}
        </g>
      ))}
    </motion.svg>
  )
}

const CROPS = ['240 16 220 228', '560 16 240 228', '990 16 210 228']
// 모바일(640 미만)은 넓게 잘라 위에 둔다
const WIDE = ['140 16 420 228', '470 16 420 228', '780 16 420 228']

export function Strengths() {
  const s = STRENGTHS
  const reduce = useReducedMotion()

  return (
    <section aria-labelledby="strengths-title" className="relative bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-10 md:py-32">
        <h2 id="strengths-title" className="text-[clamp(30px,4vw,52px)] leading-[1.22] font-extrabold tracking-[-0.03em] break-keep text-balance">
          {s.title.map((t) => (
            <span key={t} className="block">{t}</span>
          ))}
        </h2>

        {/* 데스크톱: 전체 단면도 1장 */}
        <div className="relative mt-16 hidden border-y border-ink/15 bp-grid py-8 text-ink lg:block">
          <Diagram className="w-full" />
        </div>

        <ol className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-3 lg:gap-10">
          {s.items.map((it, i) => (
            <motion.li
              key={it.no}
              className="grid items-center gap-5 border border-ink/10 bg-surface p-4 sm:grid-cols-[160px_1fr] lg:block lg:border-0 lg:bg-transparent lg:p-0"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={reduce ? { duration: 0 } : { duration: 0.6, delay: 0.1 * i, ease: EASE }}
            >
              {/* 모바일·태블릿: 단면도 일부 */}
              <div className="bp-grid border border-ink/10 bg-paper text-ink lg:hidden">
                <Diagram viewBox={WIDE[i]} labels={false} className="block h-auto w-full sm:hidden" />
                <Diagram viewBox={CROPS[i]} labels={false} className="hidden h-auto w-full sm:block" />
              </div>
              <div className="lg:border-t-2 lg:border-ink lg:pt-6">
                <p className="flex items-center gap-3">
                  <span className="hidden font-mono text-[14px] leading-none text-blue tabular-nums lg:inline">{it.no}</span>
                  <strong className="text-[19px] leading-[1.3] font-bold tracking-[-0.02em] break-keep lg:text-[22px]">{it.title}</strong>
                </p>
                <p className="mt-2 text-[16px] leading-[1.6] text-ink/75 break-keep text-pretty lg:mt-3 lg:text-[17px]">{it.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        {/* 오퍼 띠: 못 찾으면 0원 */}
        <div className="corner-cut mt-16 grid gap-6 bg-ink p-6 text-surface md:p-10 lg:mt-20 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-12">
          <p className="flex items-center gap-3 text-mint">
            <Icon name="zero" size={28} />
            <strong className="text-[28px] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap md:text-[36px]">{s.offer.strong}</strong>
          </p>
          <div>
            <p className="text-[19px] leading-[1.4] font-bold break-keep text-balance md:text-[22px]">{s.offer.title}</p>
            <p className="mt-2 text-[16px] leading-[1.6] text-surface/70 break-keep">{s.offer.text}</p>
          </div>
          <a
            href={SITE.telHref}
            className="group inline-flex h-14 w-full items-center justify-center gap-3 bg-mint px-7 text-[17px] leading-none font-bold whitespace-nowrap text-ink transition-transform duration-250 ease-snap hover:-translate-y-0.5 active:translate-y-0 md:w-auto"
          >
            <Icon name="phone" size={20} className="transition-transform duration-250 ease-snap group-hover:-rotate-12" />
            {s.offer.cta}
          </a>
        </div>
      </div>
    </section>
  )
}

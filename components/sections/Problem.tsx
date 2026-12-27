'use client'

import { motion, useReducedMotion } from 'motion/react'
import { PROBLEM } from '@/lib/content'

const EASE = [0.16, 1, 0.3, 1] as const

function DrawnCheck({ i, reduce }: { i: number; reduce: boolean | null }) {
  const delay = 0.2 + i * 0.18
  return (
    <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0 text-mint" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.5" />
      <motion.path
        d="M7 14.5 L12 19.5 L21.5 8.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={reduce ? { duration: 0 } : { duration: 0.5, delay, ease: EASE }}
      />
    </svg>
  )
}

export function Problem() {
  const reduce = useReducedMotion()
  const p = PROBLEM

  return (
    <section aria-labelledby="problem-title" className="relative isolate overflow-hidden bg-ink text-surface">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {p.ready ? (
          <picture>
            <source media="(max-width: 767px)" srcSet={p.imageMobile} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover object-[60%_center]" />
          </picture>
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.tempStill} alt="" loading="lazy" className="h-full w-full object-cover saturate-[0.5]" />
            <p className="absolute top-4 right-4 border border-dashed border-surface/40 bg-ink/70 px-3 py-2 text-[12px] leading-[1.5] text-surface/80">
              {p.placeholder}
            </p>
          </>
        )}
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bp-grid opacity-30" />
      </div>

      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_minmax(0,560px)] lg:items-center lg:gap-16">
        <div>
          <h2 id="problem-title" className="text-[clamp(32px,4.4vw,56px)] leading-[1.22] font-extrabold tracking-[-0.03em] break-keep text-balance">
            {p.title.map((t) => (
              <span key={t} className="block">{t}{' '}</span>
            ))}
          </h2>
          <p className="mt-6 hidden items-center gap-3 text-[17px] leading-[1.6] text-surface/75 lg:flex">
            <span aria-hidden="true" className="inline-block h-px w-10 bg-mint" />
            {p.note}
          </p>
        </div>

        <div className="border border-surface/15 bg-ink/55 backdrop-blur-sm supports-[not(backdrop-filter:blur(0))]:bg-ink/90">
          <ul>
            {p.items.map((item, i) => (
              <li key={item} className="flex items-center gap-4 border-b border-dashed border-surface/15 px-5 py-5 last:border-b-0 md:gap-5 md:px-8 md:py-6">
                <DrawnCheck i={i} reduce={reduce} />
                <span className="hidden font-mono text-[13px] leading-none tracking-[0.06em] text-surface/45 tabular-nums sm:inline">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[17px] leading-[1.45] font-semibold break-keep text-pretty md:text-[20px]">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="flex items-center gap-3 text-[16px] leading-[1.6] text-surface/75 lg:hidden">
          <span aria-hidden="true" className="inline-block h-px w-8 bg-mint" />
          {p.note}
        </p>
      </div>
    </section>
  )
}

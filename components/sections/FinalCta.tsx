'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { FINAL_CTA, SITE } from '@/lib/content'
import { Icon } from '@/components/ui/Icon'

export function FinalCta() {
  const c = FINAL_CTA
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // 데스크톱에서만 배경이 아주 조금 느리게 움직인다 (모바일은 CSS로 고정)
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section ref={ref} aria-labelledby="final-title" className="relative isolate overflow-hidden bg-ink text-surface">
      <motion.div aria-hidden="true" className="absolute -inset-y-[8%] inset-x-0 -z-10 max-md:!transform-none" style={reduce ? undefined : { y }}>
        {c.ready ? (
          <picture>
            <source media="(max-width: 767px)" srcSet={c.imageMobile} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover object-[70%_center]" />
          </picture>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.tempStill} alt="" loading="lazy" className="h-full w-full object-cover saturate-[0.6]" />
        )}
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/75" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--color-ink)_40%,transparent),transparent_70%)]" />
      {!c.ready && (
        <p className="absolute top-4 right-4 border border-dashed border-surface/40 bg-ink/70 px-3 py-2 text-[12px] leading-[1.5] text-surface/80">
          {c.placeholder}
        </p>
      )}

      <div className="mx-auto flex min-h-[560px] max-w-[1280px] flex-col items-center justify-center px-5 py-28 text-center md:min-h-[640px] md:px-10 md:py-36">
        {/* 누수 지점 표시를 작게 반복해 히어로와 수미상관 */}
        <svg viewBox="0 0 48 48" className="h-12 w-12 text-mint" fill="none" aria-hidden="true">
          <path d="M24 0 V14 M24 34 V48 M0 24 H14 M34 24 H48" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="3" fill="currentColor" />
        </svg>
        <h2 id="final-title" className="mt-8 text-[clamp(34px,5.2vw,68px)] leading-[1.2] font-extrabold tracking-[-0.03em] break-keep">
          {c.title.map((t) => (
            <span key={t} className="block">{t}</span>
          ))}
        </h2>
        <p className="mt-6 text-[16px] leading-[1.6] text-surface/75 md:text-[18px]">{c.meta}</p>
        <div className="mt-10 grid w-full gap-3 md:max-w-[680px] md:grid-cols-2 lg:flex lg:w-auto lg:max-w-none">
          <a
            href={SITE.telHref}
            className="group inline-flex h-16 w-full items-center justify-center gap-3 bg-mint px-8 text-[18px] leading-none font-bold whitespace-nowrap text-ink transition-[transform,box-shadow] duration-250 ease-snap hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-12px_var(--color-mint)] active:translate-y-0  lg:w-auto"
          >
            <Icon name="phone" size={22} className="transition-transform duration-250 ease-snap group-hover:-rotate-12" />
            <span>{c.call}</span>
            <span className="font-mono text-[17px] font-medium tabular-nums">{SITE.phone}</span>
          </a>
          <a
            href={SITE.smsHref}
            className="inline-flex h-16 w-full items-center justify-center gap-3 border border-surface/45 px-8 text-[18px] leading-none font-semibold whitespace-nowrap transition-[background-color,border-color,transform] duration-250 ease-snap hover:-translate-y-0.5 hover:border-surface hover:bg-surface/10 active:translate-y-0  lg:w-auto"
          >
            <Icon name="sms" size={22} />
            {c.sms}
          </a>
        </div>
      </div>
    </section>
  )
}

'use client'

import { useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { REVIEWS } from '@/lib/content'
import { ImageSlot } from '@/components/ui/ImageSlot'

const EASE = [0.16, 1, 0.3, 1] as const

export function Reviews() {
  const r = REVIEWS
  const reduce = useReducedMotion()
  const list = useRef<HTMLUListElement>(null)
  const drag = useRef<{ x: number; left: number } | null>(null)

  const step = (dir: 1 | -1) => {
    const el = list.current
    if (!el) return
    const card = el.querySelector('li')
    const w = card ? card.getBoundingClientRect().width + 16 : 320
    el.scrollBy({ left: dir * w, behavior: reduce ? 'auto' : 'smooth' })
  }

  // 마우스로 끌어서 넘기기 (터치는 기본 스크롤 사용)
  const onDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== 'mouse' || !list.current) return
    drag.current = { x: e.clientX, left: list.current.scrollLeft }
    list.current.setPointerCapture(e.pointerId)
  }
  const onMove = (e: React.PointerEvent<HTMLUListElement>) => {
    if (!drag.current || !list.current) return
    list.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x)
  }
  const onUp = () => {
    drag.current = null
  }

  return (
    <section aria-labelledby="reviews-title" className="overflow-hidden bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 pt-24 pb-8 md:px-10 md:pt-32 md:pb-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <h2 id="reviews-title" className="text-[20px] leading-[1.3] font-bold tracking-[-0.02em] text-ink/70 md:text-[22px]">
              {r.title}
            </h2>
            <motion.figure
              className="mt-8 md:mt-10"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={reduce ? { duration: 0 } : { duration: 0.8, ease: EASE }}
            >
              <svg viewBox="0 0 48 36" className="h-8 w-auto text-mint md:h-10" fill="currentColor" aria-hidden="true">
                <path d="M0 36V20C0 8 6 1.5 18 0l2 5c-6 1.5-9 5-9.5 11H20v20H0Zm28 0V20C28 8 34 1.5 46 0l2 5c-6 1.5-9 5-9.5 11H48v20H28Z" />
              </svg>
              <blockquote className="mt-6 text-[clamp(26px,3.4vw,44px)] leading-[1.35] font-bold tracking-[-0.025em] break-keep text-balance">
                {r.feature.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-[16px] leading-none text-ink/70">
                <span aria-hidden="true" className="h-px w-8 bg-ink/40" />
                {r.feature.platform} · {r.feature.author}
              </figcaption>
            </motion.figure>
          </div>
          <ImageSlot img={r.image} className="aspect-[4/5] w-full max-w-[420px] lg:col-span-5 lg:justify-self-end" />
        </div>

        <div className="mt-16 flex items-center justify-between gap-4 md:mt-20">
          <p className="text-[15px] leading-[1.5] text-ink/60">
            <span className="whitespace-nowrap font-semibold text-ink">
              {r.countLabel} <span className="font-mono tabular-nums">{r.items.length}</span>
            </span>{" · "}
            {r.sourceNote}
          </p>
          <div className="flex gap-2">
            {[
              { dir: -1 as const, label: r.prev, Icon: ChevronLeft },
              { dir: 1 as const, label: r.next, Icon: ChevronRight },
            ].map(({ dir, label, Icon }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => step(dir)}
                className="flex h-11 w-11 items-center justify-center border border-ink/25 text-ink transition-[background-color,color,border-color] duration-250 ease-snap hover:border-ink hover:bg-ink hover:text-surface active:scale-95"
              >
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul
        ref={list}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        aria-label="고객 후기 목록"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-24 select-none [scrollbar-width:none] md:scroll-px-10 md:px-10 md:pb-32 xl:scroll-px-[calc((100vw-1280px)/2+40px)] xl:px-[calc((100vw-1280px)/2+40px)] [&::-webkit-scrollbar]:hidden"
      >
        {r.items.map((it, i) => (
          <li key={i} className="w-[280px] shrink-0 snap-start md:w-[340px]">
            <figure className="corner-cut flex h-full min-h-[240px] flex-col bg-surface p-6 md:p-7">
              <div className="flex items-center justify-between font-mono text-[12px] leading-none tracking-[0.08em]">
                <span className="text-blue">{it.platform}</span>
                <span className="text-ink/35 tabular-nums" aria-hidden="true">
                  R-{String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <blockquote className="mt-5 flex-1 text-[16px] leading-[1.7] text-ink/85 break-keep text-pretty">{it.quote}</blockquote>
              <figcaption className="mt-6 border-t border-dashed border-ink/15 pt-4 text-[14px] leading-none font-semibold text-ink/70">
                {it.author}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

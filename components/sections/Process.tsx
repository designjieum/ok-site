'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { PROCESS } from '@/lib/content'
import { ImageSlot } from '@/components/ui/ImageSlot'

const EASE = [0.16, 1, 0.3, 1] as const

export function Process() {
  const p = PROCESS
  const reduce = useReducedMotion()
  const ref = useRef<HTMLOListElement>(null)
  // 주연: 스크롤 양만큼 배관이 채워진다
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  const scale = reduce ? 1 : fill

  return (
    <section aria-labelledby="process-title" className="relative bg-paper">
      <div aria-hidden="true" className="absolute inset-0 bp-grid text-ink opacity-60" />
      <div className="relative mx-auto max-w-[1280px] px-5 py-24 md:px-10 md:py-32">
        <h2 id="process-title" className="text-[clamp(30px,4vw,52px)] leading-[1.22] font-extrabold tracking-[-0.03em] break-keep text-balance">
          {p.title}
        </h2>

        <ol ref={ref} className="relative mt-12 grid gap-10 pl-12 md:mt-16 xl:grid-cols-4 xl:gap-8 xl:pt-12 xl:pl-0">
          {/* 배관: 모바일은 세로, 데스크톱은 가로 */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[15px] w-[5px] bg-ink/10 xl:top-[13px] xl:right-0 xl:bottom-auto xl:left-0 xl:h-[5px] xl:w-auto" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: scale }}
            className="absolute top-2 bottom-2 left-[15px] w-[5px] origin-top bg-blue xl:hidden"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleX: scale }}
            className="absolute top-[13px] right-0 left-0 hidden h-[5px] origin-left bg-blue xl:block"
          />

          {p.steps.map((s, i) => (
            <motion.li
              key={s.no}
              className="relative md:grid md:grid-cols-[minmax(0,1fr)_280px] md:gap-x-10 xl:block"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={reduce ? { duration: 0 } : { duration: 0.6, delay: i * 0.08, ease: EASE }}
            >
              {/* 이음새 노드 */}
              <span
                aria-hidden="true"
                className={`absolute top-0 -left-12 flex h-[31px] w-[31px] items-center justify-center border-2 xl:-top-12 xl:left-0 ${
                  i === p.steps.length - 1 ? 'border-mint bg-mint' : 'border-blue bg-paper'
                }`}
              >
                <span className={`h-2 w-2 ${i === p.steps.length - 1 ? 'bg-ink' : 'bg-blue'}`} />
              </span>
              <div>
              <p className="flex items-center gap-3 xl:mt-4">
                <span className="font-mono text-[14px] leading-none text-blue tabular-nums">{s.no}</span>
                <strong className="text-[20px] leading-[1.3] font-bold tracking-[-0.02em] break-keep md:text-[21px]">{s.title}</strong>
              </p>
              <p className="mt-3 text-[16px] leading-[1.65] text-ink/75 break-keep text-pretty">{s.text}</p>
              {'note' in s && s.note && <p className="mt-2 text-[14px] leading-[1.5] text-ink/55">{s.note}</p>}
              </div>
              <ImageSlot img={s.image} className="mt-5 aspect-[4/3] md:mt-0 xl:mt-5" delay={i * 0.08} />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

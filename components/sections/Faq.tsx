'use client'

import { useId, useState } from 'react'
import { FAQ, SITE } from '@/lib/content'
import { Icon } from '@/components/ui/Icon'

function Item({ q, a, i, open, onToggle }: { q: string; a: string; i: number; open: boolean; onToggle: () => void }) {
  const id = useId()
  return (
    <li className="border-b border-ink/15">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="group flex w-full items-start gap-4 py-6 text-left md:gap-6 md:py-7"
        >
          <span className="flex h-[1lh] shrink-0 items-center text-[18px] leading-[1.45] md:text-[20px]">
            <span className="w-7 -translate-y-[1.5px] font-mono text-[13px] leading-none text-blue tabular-nums md:w-9 md:-translate-y-px">Q{String(i + 1).padStart(2, '0')}</span>
          </span>
          <span className="flex-1 text-[18px] leading-[1.45] font-semibold tracking-[-0.01em] break-keep text-pretty transition-colors duration-250 ease-snap group-hover:text-blue md:text-[20px]">
            {q}
          </span>
          {/* 열고 닫기: 가로선 + 세로선(열리면 눕는다) */}
          <span aria-hidden="true" className="relative flex h-[1lh] w-5 shrink-0 items-center text-[18px] leading-[1.45] md:text-[20px]">
            <span className="absolute left-0 h-[2px] w-5 bg-ink" />
            <span
              className={`absolute left-0 h-[2px] w-5 bg-ink transition-transform duration-300 ease-snap ${open ? 'rotate-0' : 'rotate-90'}`}
            />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        className={`grid transition-[grid-template-rows] duration-300 ease-snap ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden" inert={!open}>
          <p className="max-w-[40em] pr-9 pb-7 pl-[44px] text-[16px] leading-[1.7] text-ink/75 break-keep text-pretty md:pl-[60px] md:text-[17px]">{a}</p>
        </div>
      </div>
    </li>
  )
}

export function Faq() {
  const f = FAQ
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-surface">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="faq-title" className="text-[clamp(30px,4vw,52px)] leading-[1.22] font-extrabold tracking-[-0.03em] break-keep">
              {f.title}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.65] text-ink/70 break-keep">{f.side}</p>
            <a
              href={SITE.telHref}
              className="group mt-8 inline-flex h-14 w-full items-center justify-center gap-3 bg-ink px-7 text-[17px] leading-none font-semibold whitespace-nowrap text-surface transition-[transform,background-color] duration-250 ease-snap hover:-translate-y-0.5 hover:bg-blue active:translate-y-0 md:w-auto"
            >
              <Icon name="phone" size={20} className="transition-transform duration-250 ease-snap group-hover:-rotate-12" />
              {f.call}
            </a>
          </div>
        </div>
        <ul className="border-t-2 border-ink lg:col-span-8">
          {f.items.map((it, i) => (
            <Item key={it.q} q={it.q} a={it.a} i={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </ul>
      </div>
    </section>
  )
}

import { SITE, STRENGTHS } from '@/lib/content'
import { Icon } from '@/components/ui/Icon'
import { StrengthScene } from '@/components/ui/StrengthScenes'

export function Strengths() {
  const s = STRENGTHS

  return (
    <section aria-labelledby="strengths-title" className="relative bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-10 md:py-32">
        <h2 id="strengths-title" className="text-[clamp(30px,4vw,52px)] leading-[1.22] font-extrabold tracking-[-0.03em] break-keep text-balance">
          {s.title.map((t) => (
            <span key={t} className="block">{t}{' '}</span>
          ))}
        </h2>

        {/* 도면 한 장을 세 칸으로 나눈 구성: 칸마다 장면 하나 */}
        <ol className="mt-12 grid border border-ink/15 bg-surface md:mt-16 lg:grid-cols-3">
          {s.items.map((it, i) => (
            <li
              key={it.no}
              className="grid border-b border-ink/15 last:border-b-0 md:grid-cols-2 md:items-center lg:block lg:border-r lg:border-b-0 lg:last:border-r-0"
            >
              <div className="bp-grid-fine border-b border-ink/10 bg-paper/60 p-4 text-ink md:border-r md:border-b-0 lg:border-r-0 lg:border-b">
                <StrengthScene index={i} className="block h-auto w-full" />
              </div>
              <div className="p-5 pb-8 md:p-8">
                <p className="flex items-center gap-3">
                  <span className="font-mono text-[14px] leading-none text-blue tabular-nums">{it.no}</span>
                  <strong className="text-[20px] leading-[1.3] font-bold tracking-[-0.02em] break-keep xl:text-[22px]">{it.title}</strong>
                </p>
                <p className="mt-3 text-[16px] leading-[1.65] text-ink/75 break-keep text-pretty lg:text-[17px]">{it.text}</p>
              </div>
            </li>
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

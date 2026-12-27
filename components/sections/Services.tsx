import { SERVICES, SITE } from '@/lib/content'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { RevealImage } from '@/components/ui/RevealImage'
import { LineIcon } from '@/components/ui/LineIcons'
import { Icon } from '@/components/ui/Icon'

type Main = (typeof SERVICES.main)[number]
type Leak = (typeof SERVICES.leak.items)[number]

/** 도면 태그 머리: 부품 번호 + 치수선 */
function TagHead({ code }: { code: string }) {
  return (
    <div className="flex items-center gap-3 text-ink/50" aria-hidden="true">
      <span className="font-mono text-[13px] leading-none tracking-[0.08em] text-blue">{code}</span>
      <span className="relative h-px flex-1 bg-current">
        <span className="absolute top-1/2 right-0 h-3 w-px -translate-y-1/2 bg-current" />
      </span>
    </div>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="대표 작업">
      {tags.map((t) => (
        <li key={t} className="border border-ink/20 px-3 py-2 text-[14px] leading-none text-ink/80">
          {t}
        </li>
      ))}
    </ul>
  )
}

/** 증상 카드: 세로 사진 위에 제목과 한 줄 설명 */
function LeakCard({ s, delay }: { s: Leak; delay: number }) {
  return (
    <li className="group corner-cut relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden bg-ink text-surface max-sm:aspect-square">
      <div className="absolute inset-0 -z-10">
        <ImageSlot
          img={s.image}
          tone="dark"
          delay={delay}
          className={`w-full [&_img]:object-top transition-transform duration-500 ease-out-expo group-hover:scale-[1.04] ${s.image.ready ? 'h-full' : 'h-[56%]'}`}
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-ink)_8%,color-mix(in_oklab,var(--color-ink)_82%,transparent)_38%,transparent_72%)]" />
      <div className="p-5 lg:p-6">
        <h4 className="text-[21px] leading-[1.3] font-extrabold tracking-[-0.02em] break-keep xl:text-[23px]">{s.title}</h4>
        <p className="mt-2 text-[16px] leading-[1.55] text-surface/85 break-keep text-pretty">{s.text}</p>
      </div>
    </li>
  )
}

function SideCard({ s, delay }: { s: Main; delay: number }) {
  return (
    <article className="group corner-cut grid h-full gap-5 bg-paper p-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:p-6">
      <RevealImage
        src={s.image}
        alt={s.alt}
        delay={delay}
        className="aspect-[4/3] sm:aspect-auto sm:min-h-[200px]"
        imgClassName="transition-transform duration-500 ease-out-expo group-hover:scale-[1.04]"
      />
      <div className="flex flex-col">
        <TagHead code={s.code} />
        <h3 className="mt-5 text-[22px] leading-[1.3] font-extrabold tracking-[-0.02em] md:text-[24px]">{s.title}</h3>
        <p className="mt-2 text-[16px] leading-[1.65] text-ink/75 break-keep text-balance">{s.text}</p>
        <Tags tags={s.tags} />
      </div>
    </article>
  )
}

export function Services() {
  const s = SERVICES
  const l = s.laundry

  return (
    <section id="services" aria-labelledby="services-title" className="bg-surface">
      <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="services-title" className="text-[clamp(30px,4vw,52px)] leading-[1.22] font-extrabold tracking-[-0.03em] break-keep">
            {s.title}
          </h2>
          <p className="max-w-[28em] text-[17px] leading-[1.65] text-ink/75 break-keep text-pretty lg:justify-self-end">{s.sub}</p>
        </div>

        {/* P-01 누수: 증상별 카드 4장 */}
        <div className="mt-12 md:mt-16">
          <TagHead code={s.leak.code} />
          <div className="mt-6 flex flex-col gap-2 lg:flex-row lg:items-baseline lg:gap-6">
            <h3 className="shrink-0 text-[26px] leading-[1.25] font-extrabold tracking-[-0.02em] md:text-[32px]">{s.leak.title}</h3>
            <p className="text-[17px] leading-[1.65] text-ink/75 break-keep text-pretty">{s.leak.text}</p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.leak.items.map((x, i) => (
              <LeakCard key={x.title} s={x} delay={0.08 * i} />
            ))}
          </ul>
        </div>

        {/* P-02 · P-03 */}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {s.main.map((x, i) => (
            <SideCard key={x.code} s={x} delay={0.1 * i} />
          ))}
        </div>

        {/* 생활 수리: 도면 부품표처럼 */}
        <div className="mt-20 md:mt-24">
          <h3 className="text-[22px] leading-[1.3] font-bold tracking-[-0.02em] md:text-[26px]">{s.extraTitle}</h3>
          <ul className="mt-6 grid grid-cols-12 border-t border-l border-ink/15 lg:grid-cols-7">
            {s.extras.map((e, i) => (
              <li
                key={e.label}
                className="group col-span-3 flex flex-col items-center gap-3 border-r border-b border-ink/15 px-2 nth-[n+5]:col-span-4 lg:col-span-1 lg:nth-[n+5]:col-span-1 py-6 transition-colors duration-250 ease-snap hover:bg-paper md:py-8"
              >
                <span className="font-mono text-[11px] leading-none text-ink/40 tabular-nums" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <LineIcon name={e.icon} className="h-10 w-10 text-ink transition-[color,transform] duration-250 ease-snap group-hover:-translate-y-0.5 group-hover:text-blue md:h-11 md:w-11" />
                <span className="text-[15px] leading-none font-semibold md:text-[16px]">{e.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 빨래장 철거 띠 */}
        <div className="mt-6 grid overflow-hidden bg-ink text-surface md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <RevealImage src={l.image} alt={l.alt} className="aspect-[2/1] md:aspect-auto md:min-h-[240px]" />
          <div className="flex flex-col justify-center gap-6 p-6 md:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-mono text-[13px] leading-none tracking-[0.08em] text-mint">{l.code}</p>
              <h3 className="mt-4 text-[22px] leading-[1.35] font-bold tracking-[-0.02em] break-keep text-balance md:text-[26px]">{l.title}</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-surface/70 break-keep">{l.text}</p>
            </div>
            <a
              href={SITE.telHref}
              className="group inline-flex h-14 w-full shrink-0 items-center justify-center gap-3 border border-surface/40 px-6 text-[16px] leading-none font-semibold whitespace-nowrap transition-[background-color,border-color] duration-250 ease-snap hover:border-mint hover:bg-surface/10 md:w-auto"
            >
              <Icon name="phone" size={18} />
              {l.cta}
            </a>
          </div>
        </div>

        <p className="mt-6 flex flex-wrap items-center justify-end gap-3 text-[15px] leading-none text-ink/70">
          <span className="font-semibold text-ink">{s.price.label}</span>
          <span>{s.price.value}</span>
        </p>
      </div>
    </section>
  )
}

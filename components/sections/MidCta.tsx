import { MID_CTA, SITE } from '@/lib/content'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Icon } from '@/components/ui/Icon'

export function MidCta() {
  const m = MID_CTA
  return (
    <section aria-labelledby="midcta-title" className="border-y border-ink/10 bg-surface">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-24 md:px-10 md:py-28 lg:grid-cols-12 lg:items-center lg:gap-12">
        <ImageSlot img={m.image} className="aspect-[4/3] lg:col-span-5" />

        <div className="lg:col-span-7">
          {/* 치수선 위의 전화번호 */}
          <div className="flex items-center gap-3 text-blue" aria-hidden="true">
            <span className="h-4 w-px bg-current" />
            <span className="h-px flex-1 bg-current" />
            <span className="font-mono text-[12px] leading-none tracking-[0.12em]">{m.label}</span>
            <span className="h-px flex-1 bg-current" />
            <span className="h-4 w-px bg-current" />
          </div>
          <a
            href={SITE.telHref}
            className="mt-3 flex min-h-14 items-center font-mono text-[clamp(34px,5.6vw,72px)] leading-none font-medium tracking-[-0.04em] text-ink tabular-nums transition-colors duration-250 ease-snap hover:text-blue"
          >
            {SITE.phone}
          </a>
          <h2 id="midcta-title" className="mt-8 text-[22px] leading-[1.4] font-bold tracking-[-0.02em] break-keep text-balance md:text-[26px]">
            {m.title.map((t) => (
              <span key={t} className="inline-block">{t}&nbsp;</span>
            ))}
          </h2>
          <p className="mt-2 text-[16px] leading-[1.65] text-ink/70 break-keep text-pretty md:text-[17px]">{m.text}</p>

          <div className="mt-8 flex flex-col gap-3 md:flex-row">
            <a
              href={SITE.telHref}
              className="group inline-flex h-14 w-full items-center justify-center gap-3 bg-mint px-7 text-[17px] leading-none font-bold whitespace-nowrap text-ink transition-transform duration-250 ease-snap hover:-translate-y-0.5 active:translate-y-0 md:flex-1 lg:w-auto lg:flex-none"
            >
              <Icon name="phone" size={20} className="transition-transform duration-250 ease-snap group-hover:-rotate-12" />
              {m.call}
            </a>
            <a
              href={SITE.smsHref}
              className="inline-flex h-14 w-full items-center justify-center gap-3 bg-ink px-7 text-[17px] leading-none font-semibold whitespace-nowrap text-surface transition-[transform,background-color] duration-250 ease-snap hover:-translate-y-0.5 hover:bg-blue active:translate-y-0 md:flex-1 lg:w-auto lg:flex-none"
            >
              <Icon name="sms" size={20} />
              {m.sms}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

import { FINAL_CTA, SITE } from '@/lib/content'
import { Icon } from '@/components/ui/Icon'

export function FinalCta() {
  const c = FINAL_CTA

  return (
    <section aria-labelledby="final-title" className="relative isolate overflow-hidden bg-ink text-surface">
      {/* 사진 맨 위 천장 얼룩이 핵심이라 움직이지 않고 위쪽에 고정한다 */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {c.ready ? (
          <picture>
            <source media="(max-width: 1023px)" srcSet={c.imageMobile} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover object-top lg:object-[92%_top]" />
          </picture>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.tempStill} alt="" loading="lazy" className="h-full w-full object-cover saturate-[0.6]" />
        )}
      </div>
      {/* 글자 쪽만 어둡게: 모바일·태블릿은 아래, 데스크톱은 왼쪽 */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/25 lg:bg-ink/5" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-ink)_30%,color-mix(in_oklab,var(--color-ink)_80%,transparent)_58%,transparent_88%)] lg:bg-[linear-gradient(to_right,var(--color-ink)_8%,color-mix(in_oklab,var(--color-ink)_82%,transparent)_42%,transparent_70%)]" />
      {!c.ready && (
        <p className="absolute top-4 right-4 border border-dashed border-surface/40 bg-ink/70 px-3 py-2 text-[12px] leading-[1.5] text-surface/80">
          {c.placeholder}
        </p>
      )}

      <div className="mx-auto flex min-h-[720px] max-w-[1280px] flex-col justify-end px-5 pt-72 pb-20 md:min-h-[900px] md:px-10 lg:min-h-[640px] lg:justify-center lg:py-32">
        <h2 id="final-title" className="text-[clamp(34px,5.2vw,68px)] leading-[1.2] font-extrabold tracking-[-0.03em] break-keep">
          {c.title.map((t) => (
            <span key={t} className="block">{t}{' '}</span>
          ))}
        </h2>
        <p className="mt-6 text-[17px] leading-[1.6] text-surface/85 break-keep text-balance md:text-[20px]">{c.text}</p>
        <p className="mt-3 text-[15px] leading-[1.6] text-surface/65 md:text-[16px]">{c.meta}</p>
        <div className="mt-10 grid w-full grid-cols-1 gap-3 md:grid-cols-2 lg:flex lg:w-auto lg:max-w-none">
          <a
            href={SITE.telHref}
            className="group inline-flex h-16 w-full items-center justify-center gap-2 bg-mint px-3 text-[clamp(16px,5vw,18px)] sm:gap-3 sm:px-8 leading-none font-bold whitespace-nowrap text-ink transition-[transform,box-shadow] duration-250 ease-snap hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-12px_var(--color-mint)] active:translate-y-0  lg:w-auto"
          >
            <Icon name="phone" size={22} className="transition-transform duration-250 ease-snap group-hover:-rotate-12" />
            <span>{c.call}</span>
            <span className="font-mono text-[clamp(14px,4.7vw,17px)] font-medium tabular-nums">{SITE.phone}</span>
          </a>
          <a
            href={SITE.smsHref}
            className="inline-flex h-16 w-full items-center justify-center gap-2 border border-surface/45 px-3 text-[clamp(16px,5vw,18px)] sm:gap-3 sm:px-8 leading-none font-semibold whitespace-nowrap transition-[background-color,border-color,transform] duration-250 ease-snap hover:-translate-y-0.5 hover:border-surface hover:bg-surface/10 active:translate-y-0  lg:w-auto"
          >
            <Icon name="sms" size={22} />
            {c.sms}
          </a>
        </div>
      </div>
    </section>
  )
}

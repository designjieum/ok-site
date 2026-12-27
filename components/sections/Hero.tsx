import { HERO, SITE } from '@/lib/content'
import { Icon, type IconName } from '@/components/ui/Icon'
import { HeroMedia } from './HeroMedia'

const d = (s: number) => ({ animationDelay: `${s}s` })

// 영상 위에 그려지는 누수 지점 표시 (장식)
function LeakMarker() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[11%] right-[6%] w-[96px] md:top-[20%] md:right-[12%] md:w-[180px]"
    >
      <svg viewBox="0 0 180 180" fill="none" className="w-full overflow-visible text-mint">
        <path d="M90 0 V62 M90 118 V180 M0 90 H62 M118 90 H180" pathLength={1} stroke="currentColor" strokeWidth="1.25" className="draw" style={d(0.45)} />
        <circle cx="90" cy="90" r="28" pathLength={1} stroke="currentColor" strokeWidth="1.5" className="draw" style={d(0.55)} />
        <circle cx="90" cy="90" r="6" fill="currentColor" className="pulse-ring" style={d(1.1)} />
        <circle cx="90" cy="90" r="5" fill="currentColor" className="pin-pop" style={d(0.9)} />
        {/* 치수선 */}
        <path d="M122 90 H180" stroke="currentColor" strokeOpacity=".5" strokeWidth="1" strokeDasharray="2 4" />
      </svg>
      <span className="anim-fade absolute top-[calc(100%+8px)] right-0 md:top-[calc(50%+24px)] md:right-auto md:left-[calc(50%+28px)] font-mono text-[11px] leading-none tracking-[0.12em] whitespace-nowrap text-mint" style={d(1)}>
        {HERO.marker}
      </span>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" aria-label="오케이 누수·배관 소개" className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-ink text-surface md:min-h-[720px] h-[100svh] max-h-[1080px]">
      <HeroMedia />
      {/* 글자 대비용 그라데이션: 아래와 왼쪽을 어둡게 */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_0%,color-mix(in_oklab,var(--color-ink)_88%,transparent)_45%,color-mix(in_oklab,var(--color-ink)_55%,transparent)_68%,color-mix(in_oklab,var(--color-ink)_15%,transparent)_92%)] md:bg-[linear-gradient(to_top,var(--color-ink)_0%,color-mix(in_oklab,var(--color-ink)_75%,transparent)_38%,color-mix(in_oklab,var(--color-ink)_10%,transparent)_75%)]" />
      <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(to_right,color-mix(in_oklab,var(--color-ink)_70%,transparent),transparent_60%)] md:block" />
      <LeakMarker />

      <div className="relative mx-auto mt-auto w-full max-w-[1280px] px-5 pb-8 md:px-10 md:pb-12">
        <h1 aria-label={`${HERO.label}. ${HERO.titlePlain}`} className="max-w-[14em] text-[clamp(34px,5.4vw,72px)] leading-[1.18] font-extrabold tracking-[-0.03em] break-keep text-balance">
          {/* 지역·업종을 제목 태그 안에 넣어 검색엔진이 함께 읽게 한다 */}
          <span aria-hidden="true" className="anim-fade mb-4 flex items-center gap-3 font-mono text-[12px] leading-none font-normal tracking-[0.08em] text-mint md:mb-6 md:text-[13px]" style={d(0)}>
            <span aria-hidden="true" className="inline-block h-px w-8 bg-mint" />
            <span className="font-sans font-semibold tracking-[0.02em]">{HERO.label}</span>
          </span>
          {HERO.titleLines.map((line, i) => (
            <span key={i} aria-hidden="true" className="reveal-line">
              <span style={d(0.05 + i * 0.08)}>
                {'text' in line ? (
                  line.text
                ) : (
                  <>
                    {line.before}
                    <span className="hl hl-anim" style={d(0.45)}>{line.highlight}</span>
                    {line.after}
                  </>
                )}
              </span>
            </span>
          ))}
        </h1>

        <p className="anim-fade mt-5 max-w-[32em] text-[17px] leading-[1.6] text-surface/85 break-keep text-pretty md:mt-6 md:text-[19px]" style={d(0.25)}>
          {HERO.sub}
        </p>

        {/* CTA는 애니메이션 없이 처음부터 보이고 누를 수 있다 */}
        <div id="hero-cta" className="mt-7 flex flex-col gap-3 md:mt-9 md:flex-row lg:max-w-none">
          <a
            href={SITE.telHref}
            className="group inline-flex h-14 w-full items-center justify-center gap-3 bg-mint px-7 text-[17px] leading-none font-bold whitespace-nowrap text-ink transition-[transform,box-shadow] duration-250 ease-snap hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-12px_var(--color-mint)] active:translate-y-0 md:flex-1 lg:w-auto lg:flex-none"
          >
            <Icon name="phone" size={20} className="transition-transform duration-250 ease-snap group-hover:-rotate-12" />
            {HERO.ctaCall}
          </a>
          <a
            href={SITE.smsHref}
            className="group inline-flex h-14 w-full items-center justify-center gap-3 border border-surface/40 bg-ink/30 px-7 text-[17px] leading-none font-semibold whitespace-nowrap text-surface transition-[background-color,border-color,transform] duration-250 ease-snap hover:-translate-y-0.5 hover:border-surface hover:bg-surface/10 active:translate-y-0 md:flex-1 lg:w-auto lg:flex-none"
          >
            <Icon name="sms" size={20} />
            {HERO.ctaSms}
          </a>
        </div>
        <p className="mt-4 text-[14px] leading-[1.5] text-surface/70">{HERO.micro}</p>

        <ul className="anim-fade mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-surface/15 pt-6 md:mt-12 md:grid-cols-4 md:gap-6 md:pt-8" style={d(0.45)}>
          {HERO.band.map((b) => (
            <li key={b.strong} className="flex items-start gap-3">
              <span className="flex h-[17px] shrink-0 -translate-y-px items-center text-mint md:translate-y-0">
                <Icon name={b.icon as IconName} size={18} />
              </span>
              <span className="flex min-w-0 flex-col gap-2">
                <strong className="text-[16px] leading-none font-bold tracking-[-0.01em] md:text-[17px]">{b.strong}</strong>
                <span className="text-[13px] leading-[1.4] text-surface/65 break-keep text-balance">{b.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

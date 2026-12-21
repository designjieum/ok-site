import { FOOTER, SITE } from '@/lib/content'
import { Logo } from '@/components/ui/Logo'

// 출장 지역 4개 시를 배관 도면처럼 이은 간이 지도 (실제 축척 아님)
const CITIES = [
  { name: '동두천', x: 140, y: 56 },
  { name: '포천', x: 316, y: 96 },
  { name: '양주', x: 116, y: 168 },
  { name: '의정부', x: 196, y: 264 },
]

function AreaMap() {
  return (
    <svg viewBox="0 0 400 320" fill="none" className="h-auto w-full text-surface" role="img" aria-label={`출장 지역: ${SITE.areas.join(', ')}`}>
      {/* 배관처럼 직각으로 잇는 선 */}
      <path
        d="M140 56 V120 H116 V168 M116 168 V216 H196 V264 M140 120 H260 V96 H316 M196 216 H316 V96"
        stroke="var(--color-blue)"
        strokeWidth="3"
        strokeLinejoin="miter"
      />
      {/* 치수선 */}
      <path d="M24 300 H376 M24 294 V306 M376 294 V306" stroke="currentColor" strokeOpacity=".3" />
      {CITIES.map((c) => (
        <g key={c.name}>
          <circle cx={c.x} cy={c.y} r="16" stroke="var(--color-mint)" strokeOpacity=".5" />
          <rect x={c.x - 6} y={c.y - 6} width="12" height="12" fill="var(--color-mint)" />
          <text
            x={c.x + 24}
            y={c.y + 6}
            fill="currentColor"
            fontSize="17"
            fontWeight="700"
            fontFamily="var(--font-sans)"
          >
            {c.name}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function Footer() {
  const f = FOOTER
  return (
    <footer className="bg-ink pb-28 text-surface md:pb-12">
      <div className="mx-auto max-w-[1280px] px-5 pt-24 md:px-10 md:pt-32">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <Logo tone="light" />
            <a
              href={SITE.telHref}
              className="mt-10 flex min-h-14 items-center font-mono text-[clamp(34px,5vw,72px)] leading-none whitespace-nowrap font-medium tracking-[-0.04em] text-surface tabular-nums transition-colors duration-250 ease-snap hover:text-mint"
            >
              {SITE.phone}
            </a>
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[16px] leading-[1.5] text-surface/70">
              <span>
                {f.hoursLabel} <span className="font-mono tabular-nums text-surface">{SITE.hours}</span>
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-surface/30" />
              <span>{SITE.open}</span>
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-surface/15 bp-grid p-5 md:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-[18px] leading-none font-bold">{f.areaTitle}</h2>
                <p className="text-[14px] leading-[1.4] text-surface/60 break-keep">{f.areaNote}</p>
              </div>
              <div className="mt-6">
                <AreaMap />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-surface/15 pt-8 text-[14px] leading-[1.6] text-surface/55 md:flex-row md:items-center md:justify-between">
          <p className="break-keep">
            {SITE.legalName} · {f.bizLabel} <span className="font-mono tabular-nums">{SITE.bizNumber}</span>
          </p>
          <div className="flex items-center gap-6">
            <a
              href={SITE.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline decoration-surface/30 underline-offset-4 transition-colors duration-250 ease-snap hover:text-surface hover:decoration-mint"
            >
              {f.blog}
            </a>
            <span>{f.copyright}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

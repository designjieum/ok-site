import { FOOTER, NAV, SITE } from '@/lib/content'
import { AREA_MAP } from '@/lib/area-map'
import { Logo } from '@/components/ui/Logo'

const RISE = 11 // 자주 가는 지역이 솟은 높이
const BASE = 16 // 지도 판의 두께
const steps = (n: number) => Array.from({ length: n }, (_, i) => i)

/** 실제 시·군 경계로 만든 입체 지도. 자주 가는 지역은 한 단 높게 솟는다. */
function AreaMap() {
  const m = AREA_MAP
  const main = (n: string) => SITE.areas.includes(n)
  const small: Record<string, number> = { 구리: 12, 동두천: 14, 의정부: 14 }
  return (
    <svg viewBox={`0 0 ${m.width} ${m.height + 62}`} fill="none" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`출장 지역: ${SITE.region} (${SITE.areas.join(', ')} 중심)`}>
      <defs>
        <linearGradient id="map-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="color-mix(in oklab, var(--color-blue) 88%, var(--color-surface))" />
          <stop offset="1" stopColor="color-mix(in oklab, var(--color-blue) 72%, var(--color-ink))" />
        </linearGradient>
        <linearGradient id="map-main" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="color-mix(in oklab, var(--color-mint) 72%, var(--color-surface))" />
          <stop offset="1" stopColor="var(--color-mint)" />
        </linearGradient>
        <path id="map-outline" d={m.outline} />
      </defs>

      {/* 판의 옆면: 외곽선을 한 칸씩 내려 두께를 만든다 */}
      <g fill="color-mix(in oklab, var(--color-blue) 48%, var(--color-ink))">
        {steps(BASE).map((i) => (
          <use key={i} href="#map-outline" y={BASE - i} />
        ))}
      </g>
      <use href="#map-outline" y={BASE} stroke="var(--color-mint)" strokeOpacity=".35" strokeWidth="1" />

      {/* 서울·경기북부 전체 */}
      {m.regions.map((r) => (
        <path key={r.name} d={r.d} fill="url(#map-top)" stroke="var(--color-surface)" strokeOpacity=".38" strokeWidth="1" strokeLinejoin="round" />
      ))}

      {/* 자주 가는 지역 */}
      {m.regions.filter((r) => main(r.name)).map((r) => (
        <g key={r.name}>
          <g fill="color-mix(in oklab, var(--color-mint) 52%, var(--color-ink))">
            {steps(RISE).map((i) => (
              <path key={i} d={r.d} transform={`translate(0 ${-i})`} />
            ))}
          </g>
          <path d={r.d} transform={`translate(0 ${-RISE})`} fill="url(#map-main)" stroke="var(--color-ink)" strokeOpacity=".55" strokeWidth="1.25" strokeLinejoin="round" />
        </g>
      ))}

      <g textAnchor="middle" fontFamily="var(--font-sans)">
        {m.regions.map((r) => (
          <text
            key={r.name}
            x={r.x}
            y={r.y + 5 - (main(r.name) ? RISE : 0)}
            fontSize={small[r.name] ?? (main(r.name) ? 19 : 16)}
            fontWeight={main(r.name) ? 800 : 600}
            letterSpacing="-.02em"
            fill={main(r.name) ? 'var(--color-ink)' : 'var(--color-surface)'}
          >
            {r.name}
          </text>
        ))}
      </g>

      {/* 방위와 축척 */}
      <g transform="translate(34 40)" stroke="var(--color-surface)" strokeOpacity=".6">
        <circle r="17" />
        <path d="M0 -11 L5 7 L0 3 L-5 7 Z" fill="var(--color-mint)" stroke="none" />
        <text y="-23" textAnchor="middle" fontSize="12" fill="var(--color-surface)" stroke="none" fontFamily="var(--font-mono)">N</text>
      </g>
      <g transform={`translate(${m.width - 12 - m.km20} ${m.height + 48})`} stroke="var(--color-surface)" strokeOpacity=".6">
        <path d={`M0 -5 V5 M${m.km20} -5 V5 M0 0 H${m.km20}`} />
        <text x={m.km20 / 2} y="-9" textAnchor="middle" fontSize="12" fill="var(--color-surface)" fillOpacity=".75" stroke="none" fontFamily="var(--font-mono)">20km</text>
      </g>
    </svg>
  )
}

const LINK =
  'inline-flex min-h-11 min-w-11 items-center text-[16px] leading-none text-surface/80 underline decoration-transparent underline-offset-8 transition-colors duration-250 ease-snap hover:text-surface hover:decoration-mint'

export function Footer() {
  const f = FOOTER
  return (
    <footer className="bg-ink pb-24 text-surface md:pb-10">
      <div className="mx-auto max-w-[1280px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col lg:col-span-6 lg:justify-between">
            <div>
              <Logo tone="light" />
              <p className="mt-10 text-[clamp(28px,3.6vw,46px)] leading-[1.28] font-extrabold tracking-[-0.03em] break-keep">
                {f.line.map((t) => (
                  <span key={t} className="block">{t}</span>
                ))}
              </p>
            </div>
            <a
              href={SITE.telHref}
              className="mt-10 flex min-h-14 items-center font-mono text-[clamp(26px,10vw,34px)] md:text-[clamp(34px,5vw,68px)] leading-none font-medium tracking-[-0.04em] whitespace-nowrap text-mint tabular-nums transition-colors duration-250 ease-snap hover:text-surface"
            >
              {SITE.phone}
            </a>
          </div>

          <div className="lg:col-span-6">
            <AreaMap />
            <div className="mx-auto mt-6 flex max-w-[560px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-[16px] leading-[1.5] font-semibold break-keep">
                <span className="sr-only">{f.mapTitle}: </span>
                {f.mapNote}
              </h2>
              <p className="flex shrink-0 items-center gap-2 text-[14px] leading-none text-surface/70">
                <span aria-hidden="true" className="h-3 w-3 bg-mint" />
                {f.mapLegend}
              </p>
            </div>
          </div>
        </div>

        {/* 도면 표제란 */}
        <dl className="mt-16 grid grid-cols-2 border-t border-l border-surface/20 md:mt-20 lg:grid-cols-4">
          {f.sheet.map((s) => (
            <div key={s.label} className="flex flex-col border-r border-b border-surface/20 px-3 py-4 min-[400px]:px-4 md:p-6">
              <dt className="text-[14px] leading-none text-surface/65">{s.label}</dt>
              <dd className="mt-4 text-[clamp(15px,5.5vw,22px)] md:text-[clamp(22px,2.6vw,34px)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap tabular-nums">{s.value}</dd>
              <dd className="mt-3 text-[14px] leading-[1.4] text-surface/65 break-keep">{s.note}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="하단 메뉴">
            <ul className="flex flex-wrap gap-x-6">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={LINK}>{n.label}</a>
                </li>
              ))}
              <li>
                <a href={SITE.blog} target="_blank" rel="noopener noreferrer" className={LINK}>{f.blog}</a>
              </li>
            </ul>
          </nav>
          <p className="flex flex-col gap-1 text-[14px] leading-[1.6] text-surface/60 sm:flex-row sm:flex-wrap sm:gap-x-4">
            <span>{SITE.legalName}</span>
            <span>
              {f.bizLabel} <span className="font-mono tabular-nums">{SITE.bizNumber}</span>
            </span>
            <span>{f.copyright}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

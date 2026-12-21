import { SITE } from '@/lib/content'

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const light = tone === 'light'
  return (
    <span className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={light ? '/logo-symbol-light.png' : '/logo-symbol.png'}
        alt=""
        width={287}
        height={160}
        className="h-8 w-auto md:h-9"
      />
      <span className="flex flex-col gap-1">
        <span
          className={`text-[17px] leading-none font-extrabold tracking-[-0.02em] md:text-[19px] ${light ? 'text-surface' : 'text-ink'}`}
        >
          {SITE.brand}
        </span>
        <span
          className={`hidden text-[11px] leading-none font-medium tracking-[0.02em] sm:block ${light ? 'text-surface/70' : 'text-ink/60'}`}
        >
          {SITE.brandSub}
        </span>
      </span>
    </span>
  )
}

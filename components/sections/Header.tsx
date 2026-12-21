'use client'

import { useEffect, useState } from 'react'
import { NAV, SITE } from '@/lib/content'
import { Logo } from '@/components/ui/Logo'
import { Icon } from '@/components/ui/Icon'

export function Header() {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ease-snap ${
        solid ? 'bg-surface shadow-[0_1px_0_color-mix(in_oklab,var(--color-ink)_12%,transparent)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 md:h-20 md:px-10">
        <a href="#top" aria-label={`${SITE.brand} 처음으로`} className="flex min-h-11 items-center rounded-sm">
          {/* 두 로고를 겹쳐 두고 투명도만 바꿔 깜빡임 없이 전환 */}
          <span className="relative block">
            <span className={`block transition-opacity duration-300 ease-snap ${solid ? 'opacity-0' : 'opacity-100'}`}>
              <Logo tone="light" />
            </span>
            <span
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-300 ease-snap ${solid ? 'opacity-100' : 'opacity-0'}`}
            >
              <Logo tone="dark" />
            </span>
          </span>
        </a>

        <nav aria-label="주요 메뉴" className="hidden md:block">
          <ul className="flex items-center gap-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={`relative inline-flex h-11 items-center px-4 text-[15px] font-semibold transition-colors duration-250 ease-snap after:absolute after:inset-x-4 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-250 after:ease-snap hover:after:scale-x-100 ${
                    solid ? 'text-ink/80 hover:text-ink' : 'text-surface/85 hover:text-surface'
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={SITE.telHref}
          aria-label={`전화 걸기 ${SITE.phone}`}
          className="group inline-flex h-11 items-center gap-2 bg-mint px-3 text-ink transition-[transform,background-color] duration-250 ease-snap hover:-translate-y-0.5 active:translate-y-0 md:px-5"
        >
          <Icon name="phone" size={18} className="transition-transform duration-250 ease-snap group-hover:-rotate-12" />
          <span className="hidden font-mono text-[15px] leading-none font-medium tabular-nums md:inline">{SITE.phone}</span>
        </a>
      </div>
    </header>
  )
}

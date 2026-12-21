'use client'

import { useEffect, useState } from 'react'
import { MOBILE_BAR, SITE } from '@/lib/content'
import { Icon } from '@/components/ui/Icon'

// 모바일(767px 이하) 하단 고정 바: 히어로 CTA가 화면 밖으로 나가면 나타난다.
export function MobileBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const target = document.getElementById('hero-cta')
    if (!target) return
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0), {
      threshold: 0,
    })
    io.observe(target)
    return () => io.disconnect()
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ink/10 bg-surface/90 p-2 pb-[max(8px,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 ease-out-expo md:hidden supports-[not(backdrop-filter:blur(0))]:bg-surface ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!show}
    >
      <a
        href={SITE.telHref}
        tabIndex={show ? 0 : -1}
        className="flex h-12 items-center justify-center gap-2 bg-mint text-[16px] leading-none font-bold text-ink transition-transform duration-200 ease-snap active:scale-[0.98]"
      >
        <Icon name="phone" size={18} />
        {MOBILE_BAR.call}
      </a>
      <a
        href={SITE.smsHref}
        tabIndex={show ? 0 : -1}
        className="flex h-12 items-center justify-center gap-2 bg-ink text-[16px] leading-none font-semibold text-surface transition-transform duration-200 ease-snap active:scale-[0.98]"
      >
        <Icon name="sms" size={18} />
        {MOBILE_BAR.sms}
      </a>
    </div>
  )
}

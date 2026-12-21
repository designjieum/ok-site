'use client'

import { useReducedMotion } from 'motion/react'
import { HERO } from '@/lib/content'

// 히어로 배경: 포스터 이미지를 먼저 깔고(지연 로딩 없음), 그 위에 영상을 올린다.
// 동작 줄이기 설정이면 영상을 재생하지 않고 포스터만 보여준다.
export function HeroMedia() {
  const reduce = useReducedMotion()
  const v = HERO.video

  if (!HERO.mediaReady) {
    return (
      <div className="absolute inset-0 bg-ink text-surface" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={HERO.tempStill} alt="" loading="eager" className="absolute inset-0 h-full w-full object-cover object-[62%_center] opacity-80 saturate-[0.7]" />
        <div className="absolute inset-0 bp-grid opacity-40" />
        <p className="absolute top-20 left-5 border border-dashed border-surface/40 bg-ink/60 px-3 py-2 max-w-[calc(100%-40px)] text-[12px] leading-[1.5] text-surface/80 md:top-24 md:left-10">
          {HERO.placeholder}
        </p>
      </div>
    )
  }

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <picture>
        <source media="(max-width: 767px)" srcSet={v.posterMobile} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={v.poster}
          alt=""
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-[65%_center]"
        />
      </picture>
      {!reduce && (
        <video
          className="absolute inset-0 h-full w-full object-cover object-[65%_center]"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source media="(max-width: 767px)" src={v.mobile.webm} type="video/webm" />
          <source media="(max-width: 767px)" src={v.mobile.mp4} type="video/mp4" />
          <source src={v.desktop.webm} type="video/webm" />
          <source src={v.desktop.mp4} type="video/mp4" />
        </video>
      )}
    </div>
  )
}

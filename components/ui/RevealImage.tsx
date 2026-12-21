'use client'

import { motion, useReducedMotion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * 커튼이 걷히듯 드러나는 이미지 (clip-path + 내부 scale). 비율은 className으로 정한다.
 * 화면 진입 판단은 잘리지 않은 바깥 틀이 하고, 안쪽은 variants로 따라온다.
 */
export function RevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  const t = reduce ? { duration: 0 } : { duration: 1, delay, ease: EASE }
  return (
    <motion.div className={`relative ${className}`} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.div
        className="absolute inset-0 overflow-hidden"
        variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)', transition: t } }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${imgClassName}`}
          variants={{ hidden: { scale: 1.15 }, show: { scale: 1, transition: t } }}
        />
      </motion.div>
    </motion.div>
  )
}

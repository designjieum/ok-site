import { RevealImage } from './RevealImage'

export type Slot = { ready: boolean; src: string; alt: string; file: string; desc: string }

/** 이미지가 준비되면 리빌 이미지, 아니면 비율이 잡힌 자리표시 박스 */
export function ImageSlot({
  img,
  className = '',
  tone = 'light',
  delay = 0,
}: {
  img: Slot
  className?: string
  tone?: 'light' | 'dark'
  delay?: number
}) {
  if (img.ready) return <RevealImage src={img.src} alt={img.alt} className={className} delay={delay} />
  const dark = tone === 'dark'
  return (
    <div
      role="img"
      aria-label={img.alt}
      className={`relative flex items-center justify-center border border-dashed bp-grid ${
        dark ? 'border-surface/25 text-surface' : 'border-ink/25 bg-paper text-ink'
      } ${className}`}
    >
      <span className="flex flex-col items-center gap-2 px-4 text-center">
        <span className={`text-[13px] leading-[1.4] font-semibold break-keep ${dark ? 'text-surface/70' : 'text-ink/70'}`}>{img.desc}</span>
        <span className={`font-mono text-[11px] leading-none ${dark ? 'text-surface/45' : 'text-ink/45'}`}>{img.file}</span>
      </span>
    </div>
  )
}

import { Clock3, CalendarCheck2, MapPin, ShieldCheck, Phone, MessageSquareText, type LucideProps } from 'lucide-react'

// 사이트 공통 아이콘 세트: lucide, 선 굵기 1.75, 각진 느낌을 위해 linejoin miter
const MAP = {
  clock: Clock3,
  calendar: CalendarCheck2,
  map: MapPin,
  zero: ShieldCheck,
  phone: Phone,
  sms: MessageSquareText,
} as const

export type IconName = keyof typeof MAP

export function Icon({ name, size = 20, ...rest }: { name: IconName } & LucideProps) {
  const C = MAP[name]
  // 말풍선 아이콘은 꼬리 때문에 아래로 무거워 보여 1px 올린다
  const nudge = name === 'sms' ? ' -translate-y-px' : ''
  return <C size={size} strokeWidth={1.75} aria-hidden="true" focusable="false" {...rest} className={(rest.className ?? '') + nudge} />
}

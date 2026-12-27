'use client'

import { motion, useReducedMotion } from 'motion/react'
import { STRENGTHS } from '@/lib/content'

/**
 * 강점 3가지를 등각 투영 도면으로 그린 장면 (탐지 / 복구 / 저녁·주말 출동).
 * 모든 좌표는 (x: 오른쪽 아래, y: 왼쪽 아래, z: 위) 축으로 적고 iso()가 화면 좌표로 바꾼다.
 */
type V3 = [number, number, number]
const iso = (cx: number, cy: number) => {
  const p = ([x, y, z]: V3) => `${(cx + (x - y) * 0.866).toFixed(1)} ${(cy + (x + y) * 0.5 - z).toFixed(1)}`
  const face = (...v: V3[]) => `M${v.map(p).join(' L')} Z`
  const line = (...v: V3[]) => `M${v.map(p).join(' L')}`
  const at = (v: V3) => {
    const [x, y] = p(v).split(' ').map(Number)
    return { x, y }
  }
  return { face, line, at }
}
type Iso = ReturnType<typeof iso>

const INK = 'var(--color-ink)'
const BLUE = 'var(--color-blue)'
const MINT = 'var(--color-mint)'
const WHITE = 'var(--color-surface)'
const tint = (c: string, n: number) => `color-mix(in oklab, ${c} ${n}%, ${WHITE})`

/** 윗면·왼쪽면·오른쪽면의 명암이 다른 상자 */
function Box({ g, o, s, c = INK, t = [4, 14, 24], line = 0.55 }: { g: Iso; o: V3; s: V3; c?: string; t?: number[]; line?: number }) {
  const [x, y, z] = o
  const [X, Y, Z] = [x + s[0], y + s[1], z + s[2]]
  return (
    <g stroke={INK} strokeOpacity={line} strokeWidth="1" strokeLinejoin="round">
      <path d={g.face([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z])} fill={tint(c, t[1])} />
      <path d={g.face([X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z])} fill={tint(c, t[2])} />
      <path d={g.face([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} fill={tint(c, t[0])} />
    </g>
  )
}

/** 바닥 위 타일 줄눈 */
const tileLines = (g: Iso, w: number, d: number, z: number, n: number, x0 = 0, y0 = 0) => {
  const out: string[] = []
  for (let x = n; x < w; x += n) out.push(g.line([x0 + x, y0, z], [x0 + x, y0 + d, z]))
  for (let y = n; y < d; y += n) out.push(g.line([x0, y0 + y, z], [x0 + w, y0 + y, z]))
  return out.join(' ')
}

const EASE = [0.16, 1, 0.3, 1] as const
function useShow() {
  const reduce = useReducedMotion()
  return (delay: number, from: { x?: number; y?: number } = {}) => ({
    variants: {
      hidden: { opacity: 0, ...from },
      show: { opacity: 1, x: 0, y: 0, transition: reduce ? { duration: 0 } : { duration: 0.8, delay, ease: EASE } },
    },
  })
}

function Label({ x, y, to, children, anchor = 'start' }: { x: number; y: number; to: string; children: string; anchor?: 'start' | 'end' }) {
  return (
    <g>
      <path d={to} stroke={INK} strokeOpacity=".45" strokeWidth="1" />
      <text x={x} y={y} textAnchor={anchor} fontSize="14" fontWeight="600" fill={INK} fontFamily="var(--font-sans)">
        {children}
      </text>
    </g>
  )
}

/** 01. 바닥을 뜯지 않고 속을 들여다보듯 새는 지점을 찾는다 */
function Detect() {
  const show = useShow()
  const L = STRENGTHS.sceneLabels
  const g = iso(187, 104)
  const [W, D] = [180, 150]
  const s = g.at([100, 78, 56])
  const leak = g.at([100, 78, 30])
  const end = g.at([W, 78, 32])
  return (
    <>
      {/* 층 구조: 슬래브 · 몰탈 · 마감재 */}
      <Box g={g} o={[0, 0, 0]} s={[W, D, 18]} t={[10, 22, 34]} />
      <Box g={g} o={[0, 0, 18]} s={[W, D, 30]} t={[5, 9, 16]} />
      <Box g={g} o={[0, 0, 48]} s={[W, D, 8]} t={[3, 5, 9]} />
      <path d={tileLines(g, W, D, 56, 30)} stroke={INK} strokeOpacity=".16" />
      {/* 바닥 속 배관 (비쳐 보이게) */}
      <path d={g.line([0, 78, 32], [W, 78, 32])} stroke={BLUE} strokeOpacity=".28" strokeWidth="17" />
      <path d={g.line([0, 78, 32], [W, 78, 32])} stroke={BLUE} strokeWidth="9" />
      <path d={g.line([0, 78, 35], [W, 78, 35])} stroke={WHITE} strokeOpacity=".55" strokeWidth="1.5" />
      <ellipse cx={end.x} cy={end.y} rx="5.5" ry="7" fill={INK} stroke={WHITE} strokeWidth="1.5" />
      {/* 번진 물 */}
      <motion.g {...show(0.3)}>
        <ellipse cx={leak.x} cy={leak.y + 8} rx="40" ry="17" fill={MINT} fillOpacity=".3" />
        <ellipse cx={leak.x + 3} cy={leak.y + 8} rx="24" ry="10" fill={MINT} fillOpacity=".5" />
      </motion.g>
      <circle cx={leak.x} cy={leak.y + 4} r="7" fill={MINT} className="pulse-ring" />
      <circle cx={leak.x} cy={leak.y + 4} r="5.5" fill={MINT} stroke={INK} strokeWidth="1.5" />
      {/* 소리 파장 */}
      <motion.g {...show(0.5)} stroke={BLUE} strokeWidth="1.25">
        {[34, 50, 66].map((r, i) => (
          <ellipse key={r} cx={s.x} cy={s.y} rx={r} ry={r * 0.577} strokeOpacity={0.7 - i * 0.2} strokeDasharray={i ? '4 4' : undefined} />
        ))}
      </motion.g>
      {/* 청음 센서 */}
      <path d={`M${s.x - 20} ${s.y - 9} V${s.y} A20 11.5 0 0 0 ${s.x + 20} ${s.y} V${s.y - 9} Z`} fill={INK} />
      <ellipse cx={s.x} cy={s.y - 9} rx="20" ry="11.5" fill={tint(INK, 82)} stroke={INK} />
      <ellipse cx={s.x} cy={s.y - 9} rx="13" ry="7.5" stroke={MINT} strokeWidth="1.5" />
      <path d={`M${s.x - 5} ${s.y - 34} h10 V${s.y - 10} a5 3 0 0 1 -10 0 Z`} fill={tint(INK, 70)} stroke={INK} />
      <ellipse cx={s.x} cy={s.y - 34} rx="5" ry="3" fill={MINT} stroke={INK} />
      {/* 수신기와 케이블 */}
      <path d={`M${s.x} ${s.y - 35} C${s.x - 10} ${s.y - 74} ${s.x - 78} ${s.y - 60} ${s.x - 84} ${s.y - 14}`} stroke={INK} strokeWidth="2" />
      <Box g={g} o={[22, 100, 56]} s={[36, 24, 24]} t={[70, 86, 94]} line={1} />
      <path d={g.face([26, 124, 62], [48, 124, 62], [48, 124, 76], [26, 124, 76])} fill={MINT} />
      <path d={g.line([28, 124, 68], [32, 124, 68], [35, 124, 74], [39, 124, 63], [42, 124, 68], [46, 124, 68])} stroke={INK} strokeWidth="1.25" />
      <Label x={388} y={52} anchor="end" to={`M330 58 L${s.x + 8} ${s.y - 30}`}>{L.sensor}</Label>
      <Label x={388} y={276} anchor="end" to={`M330 262 L${leak.x + 8} ${leak.y + 8}`}>{L.leak}</Label>
    </>
  )
}

/** 02. 배관을 고친 뒤 미장과 마감재가 차례로 제자리에 덮인다 (분해도) */
function Restore() {
  const show = useShow()
  const L = STRENGTHS.sceneLabels
  const g = iso(168, 126)
  const [W, D, H] = [160, 140, 40]
  const [a, b, c, d] = [50, 115, 40, 105] // 개방 구간 x0 x1 y0 y1
  const mid = g.at([84, 77, 22])
  const guides: [number, number][] = [[a, d], [b, d], [b, c]]
  return (
    <>
      <Box g={g} o={[0, 0, 0]} s={[W, D, 12]} t={[10, 22, 34]} />
      <Box g={g} o={[0, 0, 12]} s={[W, D, 21]} t={[5, 9, 16]} />
      <Box g={g} o={[0, 0, 33]} s={[W, D, 7]} t={[3, 5, 9]} />
      <path d={tileLines(g, W, D, H, 32.5, 0, 0)} stroke={INK} strokeOpacity=".14" />
      {/* 뜯어낸 자리 */}
      <clipPath id="restore-pit">
        <path d={g.face([a, c, H], [b, c, H], [b, d, H], [a, d, H])} />
      </clipPath>
      <g clipPath="url(#restore-pit)">
        <path d={g.face([a, c, 10], [b, c, 10], [b, d, 10], [a, d, 10])} fill={tint(INK, 46)} />
        <path d={g.face([a, c, 10], [a, d, 10], [a, d, H], [a, c, H])} fill={tint(INK, 30)} />
        <path d={g.face([a, c, 10], [b, c, 10], [b, c, H], [a, c, H])} fill={tint(INK, 20)} />
        <path d={g.line([a, 77, 22], [b, 77, 22])} stroke={INK} strokeOpacity=".35" strokeWidth="14" />
        <path d={g.line([a, 77, 24], [b, 77, 24])} stroke={BLUE} strokeWidth="10" />
        <path d={g.line([a, 77, 27], [b, 77, 27])} stroke={WHITE} strokeOpacity=".6" strokeWidth="1.5" />
        <path d={g.line([70, 77, 24], [94, 77, 24])} stroke={INK} strokeWidth="17" />
        <path d={g.line([71.5, 77, 24], [92.5, 77, 24])} stroke={MINT} strokeWidth="14" />
        <path d={g.line([82, 77, 24], [83.5, 77, 24])} stroke={INK} strokeWidth="14" />
      </g>
      <path d={g.face([a, c, H], [b, c, H], [b, d, H], [a, d, H])} stroke={INK} strokeWidth="1.5" />
      {/* 안내선 */}
      <path d={guides.map(([x, y]) => g.line([x, y, H], [x, y, 150])).join(' ')} stroke={BLUE} strokeWidth="1" strokeDasharray="3 4" />
      <motion.g {...show(0.25, { y: -14 })}>
        <Box g={g} o={[a, c, 96]} s={[b - a, d - c, 14]} t={[16, 26, 38]} />
        {/* 흙손 */}
        <path d={g.face([76, 84, 111], [104, 84, 111], [104, 98, 111], [76, 98, 111])} fill={tint(INK, 10)} stroke={INK} />
        <path d={g.line([88, 91, 111], [88, 91, 118], [100, 91, 118])} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d={g.line([92, 91, 119], [110, 91, 119])} stroke={MINT} strokeWidth="6" />
      </motion.g>
      <motion.g {...show(0.45, { y: -24 })}>
        <Box g={g} o={[a, c, 150]} s={[b - a, d - c, 6]} t={[0, 8, 16]} line={0.8} />
        <path d={tileLines(g, b - a, d - c, 156, 32.5, a, c)} stroke={INK} strokeOpacity=".45" />
        <path d={g.face([a, c, 156], [a + 32.5, c, 156], [a + 32.5, c + 32.5, 156], [a, c + 32.5, 156])} fill={MINT} fillOpacity=".28" />
      </motion.g>
      <Label x={388} y={50} anchor="end" to="M314 45 H232">{L.finish}</Label>
      <Label x={388} y={104} anchor="end" to="M352 99 H232">{L.mortar}</Label>
      <Label x={388} y={284} anchor="end" to={`M326 268 L${mid.x + 12} ${mid.y}`}>{L.pipe}</Label>
    </>
  )
}

/** 03. 불 켜진 집 앞으로 저녁에도 출동한다 */
function Night() {
  const show = useShow()
  const L = STRENGTHS.sceneLabels
  const g = iso(166, 125)
  const lit = new Set(['l1-2', 'r0-3', 'r2-1'])
  const [bx, by, bw, bd, bh] = [18, 14, 84, 58, 122]
  const wl = [0, 1, 2].flatMap((c) => [0, 1, 2, 3].map((r) => ({ k: `l${c}-${r}`, d: g.face(...([[bx + 9 + c * 25, by + bd, 14 + r * 27], [bx + 25 + c * 25, by + bd, 14 + r * 27], [bx + 25 + c * 25, by + bd, 31 + r * 27], [bx + 9 + c * 25, by + bd, 31 + r * 27]] as V3[])) })))
  const wr = [0, 1, 2].flatMap((c) => [0, 1, 2, 3].map((r) => ({ k: `r${c}-${r}`, d: g.face(...([[bx + bw, by + 6 + c * 17, 14 + r * 27], [bx + bw, by + 17 + c * 17, 14 + r * 27], [bx + bw, by + 17 + c * 17, 31 + r * 27], [bx + bw, by + 6 + c * 17, 31 + r * 27]] as V3[])) })))
  const wheel = (x: number) => {
    const w = g.at([x, 122, 5])
    return (
      <g key={x}>
        <ellipse cx={w.x} cy={w.y} rx="6" ry="7.5" fill={INK} transform={`rotate(-14 ${w.x} ${w.y})`} />
        <ellipse cx={w.x} cy={w.y} rx="2.4" ry="3" fill={WHITE} />
      </g>
    )
  }
  // 24시간 눈금 위의 운영 시간 (07–22시)
  const [kx, ky, kr] = [330, 66, 36]
  const pt = (h: number, r = kr) => {
    const t = ((h / 24) * 360 - 90) * (Math.PI / 180)
    return `${(kx + r * Math.cos(t)).toFixed(1)} ${(ky + r * Math.sin(t)).toFixed(1)}`
  }
  return (
    <>
      {/* 대지와 도로 */}
      <Box g={g} o={[0, 0, -8]} s={[190, 138, 8]} t={[7, 18, 28]} />
      <path d={g.face([0, 88, 0], [190, 88, 0], [190, 138, 0], [0, 138, 0])} fill={tint(INK, 20)} />
      <path d={g.line([6, 113, 0], [184, 113, 0])} stroke={WHITE} strokeWidth="2" strokeDasharray="12 9" />
      {/* 집 */}
      <Box g={g} o={[bx, by, 0]} s={[bw, bd, bh]} t={[12, 58, 78]} line={0.9} />
      <Box g={g} o={[bx + 12, by + 12, bh]} s={[26, 22, 12]} t={[18, 50, 70]} line={0.9} />
      {[...wl, ...wr].map((w) => (
        <path key={w.k} d={w.d} fill={lit.has(w.k) ? MINT : WHITE} fillOpacity={lit.has(w.k) ? 1 : 0.2} />
      ))}
      {/* 나무 */}
      {[[172, 22], [164, 66]].map(([x, y]) => {
        const t = g.at([x, y, 0])
        return (
          <g key={x} stroke={INK} strokeOpacity=".6">
            <path d={`M${t.x} ${t.y} V${t.y - 18}`} strokeWidth="2" />
            <path d={`M${t.x} ${t.y - 46} L${t.x + 11} ${t.y - 14} Q${t.x} ${t.y - 8} ${t.x - 11} ${t.y - 14} Z`} fill={tint(BLUE, 34)} />
          </g>
        )
      })}
      {/* 출동 차량 */}
      <motion.g {...show(0.3, { x: -28, y: -16 })}>
        <path d={g.face([146, 98, 0.5], [188, 90, 0.5], [188, 128, 0.5], [146, 120, 0.5])} fill={MINT} fillOpacity=".45" />
        <Box g={g} o={[74, 96, 5]} s={[52, 26, 31]} t={[0, 6, 14]} line={0.9} />
        <Box g={g} o={[126, 96, 5]} s={[20, 26, 21]} t={[0, 6, 14]} line={0.9} />
        <path d={g.face([74, 122, 13], [146, 122, 13], [146, 122, 18], [74, 122, 18])} fill={BLUE} />
        <path d={g.face([130, 122, 19], [143, 122, 19], [143, 122, 25], [130, 122, 25])} fill={tint(INK, 60)} />
        <path d={g.face([146, 99, 17], [146, 119, 17], [146, 119, 25], [146, 99, 25])} fill={tint(INK, 72)} />
        <path d={g.face([126, 98, 27], [126, 120, 27], [126, 120, 34], [126, 98, 34])} fill={tint(INK, 72)} />
        <path d={g.face([146, 99, 8], [146, 103, 8], [146, 103, 12], [146, 99, 12])} fill={MINT} />
        <path d={g.face([146, 115, 8], [146, 119, 8], [146, 119, 12], [146, 115, 12])} fill={MINT} />
        {[86, 156].map(wheel)}
      </motion.g>
      {/* 운영 시간 */}
      <circle cx={kx} cy={ky} r={kr} stroke={INK} strokeOpacity=".18" strokeWidth="6" fill={WHITE} />
      <path d={`M${pt(7)} A${kr} ${kr} 0 1 1 ${pt(22)}`} stroke={BLUE} strokeWidth="6" />
      <path d={[0, 6, 12, 18].map((h) => `M${pt(h, 27)} L${pt(h, 23)}`).join(' ')} stroke={INK} strokeOpacity=".5" />
      <path d={`M${kx} ${ky} L${pt(22, 24)}`} stroke={INK} strokeWidth="2" />
      <circle cx={kx} cy={ky} r="3" fill={INK} />
      <text x={kx} y={ky + 60} textAnchor="middle" fontSize="13" fontWeight="500" fill={INK} fontFamily="var(--font-mono)">
        {L.hours}
      </text>
    </>
  )
}

const SCENES = [Detect, Restore, Night]

export function StrengthScene({ index, className = '' }: { index: number; className?: string }) {
  const Scene = SCENES[index]
  return (
    <motion.svg viewBox="0 0 400 300" fill="none" className={className} aria-hidden="true" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      <Scene />
    </motion.svg>
  )
}

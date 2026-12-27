// 받은 원본(_source/images/*.jpg)을 표시 크기의 WebP로 바꿔 public/images에 넣는다.
import sharp from 'sharp'
const LIST = [
  ['leak-ceiling.jpg', 'leak-ceiling.webp', 960, 1200],
  ['leak-buried.jpg', 'leak-buried.webp', 960, 1200],
  ['leak-exterior.jpg', 'leak-exterior.webp', 960, 1200],
  ['leak-frozen.jpg', 'leak-frozen.webp', 960, 1200],
  ['cta-bg.jpg', 'cta-bg.webp', 2560, 1097],
  ['cta-bg-mob.jpg', 'cta-bg-mobile.webp', 1080, 1920],
]
// PC용 CTA 배경: 천장·벽 얼룩이 옅어서 그 자리만 갈색으로 진하게 곱한다 (원본 3061×1312 좌표)
const CEIL = 'M420 184 Q440 160 480 148 Q530 122 575 112 Q625 100 665 103 Q720 90 780 84 Q850 72 918 70 L590 148 Z'
const WALL = 'M425 208 L600 168 L838 122 Q815 158 780 178 Q750 208 715 212 Q685 228 662 250 Q630 288 585 280 Q540 262 505 266 Q455 250 425 208 Z'
// 천장면·벽면을 각각 잘라, 번진 바탕 + 얼룩덜룩한 농담 + 물 자국 테두리 여러 겹으로 만든다
const warp = (id, scale, blur, seed) => `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="5" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="${blur}"/></filter>`
const ring = (d, cx, cy, k, o, w, f) => `<path d="${d}" transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})" filter="url(#${f})" fill="none" stroke="#8a5a2c" stroke-opacity="${o}" stroke-width="${w}"/>`
const side = (d, clip, cx, cy) => `<g clip-path="url(#${clip})"><g mask="url(#mottle)">
<path d="${d}" transform="translate(${cx} ${cy}) scale(1.12) translate(${-cx} ${-cy})" filter="url(#halo)" fill="#c39a68" fill-opacity=".55"/>
<path d="${d}" filter="url(#soft)" fill="#b98a55" fill-opacity=".5"/>
<path d="${d}" transform="translate(${cx} ${cy}) scale(.55) translate(${-cx} ${-cy})" filter="url(#halo)" fill="#8f6235" fill-opacity=".5"/>
${ring(d, cx, cy, 1, 0.5, 6, 'edge')}${ring(d, cx, cy, 0.8, 0.4, 5, 'edge2')}${ring(d, cx, cy, 0.58, 0.35, 6, 'edge2')}</g></g>`
const STAIN = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="3061" height="1312"><defs>
${warp('halo', 50, 16, 3)}${warp('soft', 44, 8, 7)}${warp('edge', 44, 3, 7)}${warp('edge2', 60, 2.6, 11)}
<filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".014 .02" numOctaves="4" seed="21"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -.55"/></filter>
<mask id="mottle" maskUnits="userSpaceOnUse" x="300" y="0" width="800" height="400"><rect x="300" width="800" height="400" fill="#fff" fill-opacity=".45"/><rect x="300" width="800" height="400" filter="url(#n)"/></mask>
<clipPath id="ceil"><path d="M300 0 H1100 V28 L600 143 L300 212 Z"/></clipPath>
<clipPath id="wall"><path d="M300 238 L600 170 L1100 64 V400 H300 Z"/></clipPath></defs>
<rect width="100%" height="100%" fill="#fff"/>
<g transform="translate(1961 0)">${side(CEIL, 'ceil', 640, 135)}${side(WALL, 'wall', 630, 180)}</g></svg>`)

// 현장 기록: 세로 사진을 4:3으로 자른다. 숫자는 작업 부위의 세로 위치(0 위 ~ 1 아래)
const FIELD = [
  ['아래층화장실누수.jpg', 'case-31.webp', 0.6],
  ['단독주택누수.jpg', 'case-32.webp', 0.58],
  ['주방누수탐지.jpg', 'case-33.webp', 0.42],
  ['양변기밸브아래 누수.jpg', 'case-34.webp', 0.45],
  ['온수기설치1.jpg', 'case-35.webp', 0.42],
  ['아래층보이러실누수.jpg', 'case-36.webp', 0.66],
  ['부동전철거.jpg', 'case-37.webp', 0.42],
  ['주방수도배관.jpg', 'case-38.webp', 0.5],
  ['온수기설치2.jpg', 'case-39.webp', 0.42],
  ['수도계량기.jpg', 'case-40.webp', 0.5],
  ['누수.jpg', 'case-42.webp', 0.45],
  ['아래층전등으로누수.jpg', 'case-43.webp', 0.6],
  ['아래층 창틀 누수.jpg', 'case-44.webp', 0.48],
  ['세탁기수전배관누수.jpg', 'case-45.webp', 0.5],
  ['아래층보일러실 누수.jpg', 'case-46.webp', 0.55],
  ['리모델링주택배관.jpg', 'case-47.webp', 0.5],
  ['온냉수배관.jpg', 'case-48.webp', 0.5],
]
await Promise.all(FIELD.map(async ([src, out, cy]) => {
  const { data, info } = await sharp(`_source/images/현장기록/${src}`).rotate().toBuffer({ resolveWithObject: true })
  const h = Math.min(info.height, Math.round(info.width * 0.75))
  const top = Math.round(Math.max(0, Math.min(info.height - h, info.height * cy - h / 2)))
  const r = await sharp(data).extract({ left: 0, top, width: info.width, height: h }).resize(800, 600).webp({ quality: 78 }).toFile(`public/images/${out}`)
  console.log(out, `${Math.round(r.size / 1024)}KB`)
}))

// 사례 전·후 사진 (_source/images/사례)
// 숫자는 세로 사진에서 보여줄 위치 (0 위 ~ 1 아래)
const CASE = [
  ['사례1.jpg', 'case-01-before.webp', 0.5],
  ['사례1-1.jpg', 'case-01-after.webp', 0.5],
  ['사례2.jpg', 'case-02-before.webp', 0.56],
  ['사례2-2.jpg', 'case-02-after.webp', 0.5],
  ['사례3.jpg', 'case-03-before.webp', 0.48],
  ['사례3-3.jpg', 'case-03-after.webp', 0.66],
  ['사례4.jpg', 'case-04-before.webp', 0.54],
  ['사례4-4.jpg', 'case-04-after.webp', 0.48],
]
await Promise.all(CASE.map(async ([src, out, cy]) => {
  const { data, info } = await sharp(`_source/images/사례/${src}`).rotate().toBuffer({ resolveWithObject: true })
  const h = Math.min(info.height, Math.round(info.width * 0.75))
  const top = Math.round(Math.max(0, Math.min(info.height - h, info.height * cy - h / 2)))
  await sharp(data).extract({ left: 0, top, width: info.width, height: h }).resize(960, 720, { withoutEnlargement: true }).webp({ quality: 82 }).toFile(`public/images/${out}`)
}))

await Promise.all(LIST.map(async ([src, out, w, h]) => {
  let img = sharp(`_source/images/${src}`)
  if (src === 'cta-bg.jpg') img = sharp(await img.composite([{ input: STAIN, blend: 'multiply' }]).png().toBuffer())
  const r = await img.resize(w, h, { fit: 'cover' }).webp({ quality: 80 }).toFile(`public/images/${out}`)
  console.log(out, `${r.width}x${r.height}`, `${Math.round(r.size / 1024)}KB`)
}))

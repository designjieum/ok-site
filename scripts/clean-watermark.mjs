// 생성 이미지 워터마크 제거: 워터마크(반짝이·Veo) 영역을 피해 잘라낸 뒤 원래 크기로 확대
// 원본은 _source/images 에 보관, 결과는 public/images 에 덮어쓴다.
import sharp from 'sharp'
const PAD = 0.025
// [이름, 워터마크 왼쪽 끝 x비율, 위쪽 끝 y비율]
const MARKS = [
  ['problem-bg', 0.8875, 0.80],
  ['problem-bg-mobile', 0.80, 0.8875],
  ['service-leak', 0.85, 0.804],
  ['service-heating', 0.849, 0.80],
  ['service-water', 0.85, 0.80],
  ['service-laundry', 0.887, 0.837],
  ['review-explain', 0.80, 0.834],
  ['midcta-photo', 0.85, 0.80],
  ['process-1', 0.849, 0.80],
  ['process-2', 0.85, 0.80],
  ['process-3', 0.85, 0.80],
  ['process-4', 0.85, 0.80],
  ['cta-bg', 0.888, 0.837],
  ['cta-bg-mobile', 0.80, 0.889],
]
// 포스터는 영상과 똑같은 비율로 잘라 첫 프레임과 일치시킨다 (영상 크롭 값과 동일)
const FIXED = [
  ['hero-poster', { x: 72 / 1920, y: 0, w: 1776 / 1920, h: 999 / 1080 }],
  ['hero-poster-mobile', { x: 10 / 1080, y: 40 / 1920, w: 1000 / 1080, h: 1778 / 1920 }],
]
const out = []
for (const [name, x0, y0] of MARKS) {
  const src = `_source/images/${name}.webp`
  const { width: W, height: H } = await sharp(src).metadata()
  const keepX = x0 - PAD, keepY = y0 - PAD
  let r
  if (keepX >= keepY) {
    // 오른쪽을 자르고, 세로는 가운데 기준
    const w = Math.floor(W * keepX), h = Math.floor(w * H / W)
    r = { left: 0, top: Math.floor((H - h) / 2), width: w, height: h }
  } else {
    // 아래를 자르고, 가로는 가운데 기준
    const h = Math.floor(H * keepY), w = Math.floor(h * W / H)
    r = { left: Math.floor((W - w) / 2), top: 0, width: w, height: h }
  }
  // 워터마크가 잘린 영역 밖인지 확인
  const outside = r.left + r.width <= W * x0 || r.top + r.height <= H * y0
  await sharp(src).extract(r).resize(W, H, { kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 82 }).toFile(`public/images/${name}.webp`)
  out.push(`${name} ${W}x${H} crop ${r.left},${r.top} ${r.width}x${r.height} zoom ${(W / r.width).toFixed(2)} ${outside ? 'OK' : 'CHECK'}`)
}
for (const [name, f] of FIXED) {
  const src = `_source/images/${name}.webp`
  const { width: W, height: H } = await sharp(src).metadata()
  const r = { left: Math.round(f.x * W), top: Math.round(f.y * H), width: Math.round(f.w * W), height: Math.round(f.h * H) }
  await sharp(src).extract(r).resize(W, H, { kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 82 }).toFile(`public/images/${name}.webp`)
  out.push(`${name} ${W}x${H} crop ${r.left},${r.top} ${r.width}x${r.height} zoom ${(W / r.width).toFixed(2)} (영상과 동일)`)
}
console.log(out.join('\n'))

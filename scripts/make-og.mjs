// 공유 미리보기 이미지 (cta-bg가 준비되면 BG를 바꿔 다시 실행)
import sharp from 'sharp'
const BG = process.argv[2] || 'public/images/cta-bg.webp'
const W = 1200, H = 630
const text = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g"><stop offset=".3" stop-color="#0e2350"/><stop offset=".56" stop-color="#0e2350" stop-opacity=".8"/><stop offset=".85" stop-color="#0e2350" stop-opacity=".1"/></linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g font-family="Malgun Gothic, Pretendard, sans-serif" letter-spacing="-1.5" fill="#ffffff">
    <text x="72" y="236" font-size="30" font-weight="700">오케이 누수·배관</text>
    <text x="72" y="318" font-size="56" font-weight="800">새는 곳 못 찾으면,</text>
    <text x="72" y="392" font-size="56" font-weight="800">비용은 <tspan fill="#2fdcc7">0원</tspan>입니다.</text>
    <text x="72" y="456" font-size="26" fill-opacity=".85">서울·경기북부 누수탐지 · 출장비 무료</text>
    <text x="72" y="548" font-size="40" font-weight="700" fill="#2fdcc7">0507-1334-2577</text>
  </g>
</svg>`
const logo = await sharp('public/logo-symbol-light.png').resize({ height: 72 }).toBuffer()
await sharp(BG).resize(W, H, { fit: 'cover', position: 'right top' }).modulate({ saturation: 0.85 })
  .composite([{ input: Buffer.from(text) }, { input: logo, left: 72, top: 110 }])
  .jpeg({ quality: 86 }).toFile('public/og-image.jpg')
console.log('og-image.jpg')

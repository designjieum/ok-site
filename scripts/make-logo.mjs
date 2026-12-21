import sharp from 'sharp'
const src = 'new_logo.png'
const box = { left: 600, top: 530, width: 850, height: 490 }
const { data, info } = await sharp(src).extract(box).raw().ensureAlpha().toBuffer({ resolveWithObject: true })
const color = Buffer.from(data), light = Buffer.from(data)
for (let i = 0; i < data.length; i += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2]
  const m = Math.min(r, g, b)
  let a = 1 - m / 255
  if (a < 0.06) a = 0
  for (const buf of [color, light]) {
    for (let c = 0; c < 3; c++) buf[i + c] = a > 0 ? Math.max(0, Math.min(255, Math.round((data[i + c] - 255 * (1 - a)) / a))) : 0
    buf[i + 3] = Math.round(a * 255)
  }
  const R = color[i], G = color[i + 1], B = color[i + 2]
  if (a > 0 && G < 135 && B > 140 && R < 90) { light[i] = 255; light[i + 1] = 255; light[i + 2] = 255 }
}
const mk = (buf) => sharp(buf, { raw: { width: info.width, height: info.height, channels: 4 } }).trim()
await mk(color).resize({ height: 160 }).png().toFile('public/logo-symbol.png')
await mk(light).resize({ height: 160 }).png().toFile('public/logo-symbol-light.png')
const sq = async (size, out, bg) => {
  const inner = await mk(color).resize({ width: Math.round(size * 0.84), height: Math.round(size * 0.84), fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } }).composite([{ input: inner, gravity: 'center' }]).png().toFile(out)
}
await sq(512, 'public/icon-512.png', { r: 255, g: 255, b: 255, alpha: 1 })
await sq(180, 'public/apple-touch-icon.png', { r: 255, g: 255, b: 255, alpha: 1 })
await sq(48, 'app/icon.png', { r: 0, g: 0, b: 0, alpha: 0 })
console.log('ok', info)

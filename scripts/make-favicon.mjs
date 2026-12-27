// 로고 심볼로 파비콘을 만든다: public/favicon.ico (16·32·48), favicon-96.png, favicon-192.png
import sharp from 'sharp'
import { writeFile } from 'node:fs/promises'

const S = 768
const mark = await sharp('public/logo-symbol.png').trim().resize({ width: Math.round(S * 0.9) }).toBuffer()
const base = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}"><rect width="${S}" height="${S}" rx="${S * 0.16}" fill="#fff"/></svg>`))
  .composite([{ input: mark, gravity: 'centre' }]).png().toBuffer()
const png = (n) => sharp(base).resize(n, n).png().toBuffer()

await writeFile('public/favicon-96.png', await png(96))
await writeFile('public/favicon-192.png', await png(192))

const sizes = [16, 32, 48]
const imgs = await Promise.all(sizes.map(png))
const head = Buffer.alloc(6 + 16 * sizes.length)
head.writeUInt16LE(1, 2)
head.writeUInt16LE(sizes.length, 4)
let offset = head.length
imgs.forEach((b, i) => {
  const p = 6 + i * 16
  head.writeUInt8(sizes[i], p)
  head.writeUInt8(sizes[i], p + 1)
  head.writeUInt16LE(1, p + 4)
  head.writeUInt16LE(32, p + 6)
  head.writeUInt32LE(b.length, p + 8)
  head.writeUInt32LE(offset, p + 12)
  offset += b.length
})
await writeFile('public/favicon.ico', Buffer.concat([head, ...imgs]))

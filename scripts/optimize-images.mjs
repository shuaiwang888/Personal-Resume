// 显式更新头像与作品缩略图。构建和启动时不改写已提交的图片。
import { readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const path = (file) => fileURLToPath(new URL('../' + file, import.meta.url))
await sharp(path('assets/avatar.jpg'))
  .rotate()
  .resize(256)
  .webp({ quality: 80 })
  .toFile(path('public/avatar/avatar-256.webp'))
const dir = path('public/screenshots/')
for (const name of await readdir(dir)) {
  if (!name.endsWith('.webp') || name.endsWith('-card.webp')) continue
  const output = name.replace(/\.webp$/, '-card.webp')
  await sharp(dir + name)
    .resize(720, 450, {
      fit: 'contain',
      background: '#ffffff',
      withoutEnlargement: true,
    })
    .webp({ quality: 88 })
    .toFile(dir + output)
  console.log(output)
}

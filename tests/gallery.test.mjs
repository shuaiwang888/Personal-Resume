import assert from 'node:assert/strict'
import test from 'node:test'
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { workFilters, works } from '../src/data/works.ts'

test('每件作品都能通过唯一锚点和类别找到，保留 PDF 中的桌面项目链接', () => {
  const ids = new Set(works.map((work) => work.id))
  assert.equal(ids.size, works.length)
  assert.ok(ids.has('fin-workbuddy'))
  assert.deepEqual(new Set(works.map((work) => work.group)), new Set(workFilters.slice(1)))
  for (const work of works) {
    assert.match(work.id, /^[a-z0-9-]+$/)
    if (work.url) assert.equal(new URL(work.url).protocol, 'https:')
  }
})

test('作品详情按顺序说明个人职责、实施方法和交付成果', () => {
  for (const work of works) {
    assert.deepEqual(Object.keys(work.details), ['负责内容', '具体做法', '交付成果'], work.id)
    for (const text of Object.values(work.details)) assert.ok(text.trim(), work.id)
  }
})

test('每个作品都配有可解码的缩略图与更高分辨率的详情图', async () => {
  for (const work of works) {
    const image = async (suffix) => {
      const path = new URL(`../public/screenshots/${work.id}${suffix}.webp`, import.meta.url)
      const { info } = await sharp(fileURLToPath(path)).raw().toBuffer({ resolveWithObject: true })
      return info
    }
    const thumb = await image('-card')
    const full = await image('')
    assert.ok(full.width > thumb.width && full.height > thumb.height, work.id)
    assert.ok(work.screenshotAlt.trim(), work.id)
  }
})

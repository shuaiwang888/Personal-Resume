import assert from 'node:assert/strict'
import test from 'node:test'
import { observeSection } from '../src/hooks/observeSection.ts'

// 只模拟浏览器的观察器与尺寸，阈值和清理逻辑均使用实际实现。
function fixture(t, height, viewport = 844) {
  const target = { getBoundingClientRect: () => ({ height }) }
  const observers = []
  let reportCount = 0
  let resizeTarget
  globalThis.window = new EventTarget()
  globalThis.document = { documentElement: { clientHeight: viewport } }
  window.ResizeObserver = globalThis.ResizeObserver = class {
    constructor(callback) {
      resizeTarget = callback
    }
    observe(element) {
      assert.equal(element, target)
    }
    disconnect() {
      resizeTarget = undefined
    }
  }
  globalThis.IntersectionObserver = class {
    constructor(callback, { threshold }) {
      this.thresholds = [threshold]
      this.emit = (ratio) => callback([{ isIntersecting: ratio > 0, intersectionRatio: ratio }], this)
      observers.push(this)
    }
    observe(element) {
      assert.equal(element, target)
    }
    disconnect() {
      this.disconnected = true
    }
  }
  const stop = observeSection(target, () => reportCount++)
  t.after(() => {
    stop()
    delete globalThis.window
    delete globalThis.document
    delete globalThis.ResizeObserver
    delete globalThis.IntersectionObserver
  })
  return {
    observers,
    stop,
    get count() {
      return reportCount
    },
    get watchingSize() {
      return !!resizeTarget
    },
    setHeight(h) {
      height = h
      resizeTarget?.()
    },
    setViewport(h) {
      document.documentElement.clientHeight = h
      window.dispatchEvent(new Event('resize'))
    },
  }
}

for (const height of [320, 844, 1983, 2888]) {
  test(`${height}px 区块在 844px 视口中达到可见高度的一半时仅触发一次`, (t) => {
    const page = fixture(t, height)
    const [io] = page.observers
    const expected = Math.fround(Math.min(height, 844) / 2 / height)
    assert.equal(io.thresholds[0], expected)
    io.emit(expected - 0.01)
    assert.equal(page.count, 0)
    io.emit(expected)
    io.emit(expected + 0.01)
    assert.equal(page.count, 1)
    assert.equal(io.disconnected, true)
    assert.equal(page.watchingSize, false)
    page.setViewport(400)
    assert.equal(page.observers.length, 1)
  })
}

test('内容展开和横竖屏切换后重算阈值，忽略旧回调及卸载后的回调', (t) => {
  const page = fixture(t, 0, 800)
  assert.equal(page.observers.length, 0)
  page.setHeight(1600)
  page.setHeight(3200)
  page.setViewport(400)
  const [initial, expanded, rotated] = page.observers
  assert.deepEqual(
    page.observers.map((io) => io.thresholds[0]),
    [0.25, 0.125, 0.0625],
  )
  assert.equal(initial.disconnected, true)
  assert.equal(expanded.disconnected, true)
  initial.emit(0.5)
  expanded.emit(0.25)
  page.stop()
  rotated.emit(0.1)
  assert.equal(page.count, 0)
  assert.equal(rotated.disconnected, true)
  assert.equal(page.watchingSize, false)
})

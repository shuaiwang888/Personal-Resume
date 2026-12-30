/**
 * 短区块露出自身一半，长区块露出半屏时计一次曝光。
 * IntersectionObserver 的阈值以元素面积为分母，单列手机布局下需要折算。
 */
export function observeSection(target: HTMLElement, onVisible: () => void) {
  let observer: IntersectionObserver | undefined
  let stopped = false
  const resize = window.ResizeObserver ? new ResizeObserver(update) : undefined

  function update() {
    if (stopped) return
    const height = target.getBoundingClientRect().height
    const viewport = document.documentElement.clientHeight
    // 浏览器以单精度保存阈值，回调也用同一精度，避免卡在临界值。
    const threshold = height && viewport ? Math.fround(0.5 * Math.min(1, viewport / height)) : 0
    if (observer?.thresholds[0] === threshold) return
    observer?.disconnect()
    observer = undefined
    if (!threshold) return

    observer = new IntersectionObserver(
      (entries, source) => {
        // 替换或断开后，浏览器仍可能派发上一个观察器的已排队事件。
        if (source !== observer) return
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= threshold)) {
          stop()
          onVisible()
        }
      },
      { threshold },
    )
    observer.observe(target)
  }

  function stop() {
    stopped = true
    observer?.disconnect()
    observer = undefined
    resize?.disconnect()
    window.removeEventListener('resize', update)
  }

  resize?.observe(target, { box: 'border-box' })
  window.addEventListener('resize', update)
  update()
  return stop
}

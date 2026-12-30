import { useEffect, useRef } from 'react'
import { trackEvent } from '@/lib/api'
import { observeSection } from './observeSection'

/** 同一页面实例内，每个区块仅上报首次曝光。 */
export function useSectionImpression(sectionId: string, enabled: boolean = true): void {
  const seenRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    if (!enabled || seenRef.current.has(sectionId) || !window.IntersectionObserver) return
    const target = document.getElementById(sectionId)
    if (!target) return

    return observeSection(target, () => {
      seenRef.current.add(sectionId)
      trackEvent({ type: 'section_impression', section: sectionId })
    })
  }, [sectionId, enabled])
}

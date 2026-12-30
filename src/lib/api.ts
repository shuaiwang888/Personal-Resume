// 未设置 VITE_API_BASE 时关闭统计。仅传入固定标签和公开的作品链接。
const API_BASE = (import.meta.env.VITE_API_BASE || '').replace(/\/$/, '')

let _sessionId: string | null = null
function getSessionId(): string {
  if (_sessionId) return _sessionId
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    _sessionId = crypto.randomUUID()
  } else {
    _sessionId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
  }
  return _sessionId
}

export type TrackedEvent = {
  type: 'app_loaded' | 'section_impression' | 'cta_click' | 'outbound_link' | 'page_view'
  section?: string
  label?: string
  work_id?: string
  project_id?: string
  href?: string
  ts?: number
}

const ENABLED = API_BASE.length > 0

if (!ENABLED && import.meta.env.DEV) {
  console.info('[analytics] disabled (VITE_API_BASE not set)')
}

function endpoint(): string {
  return `${API_BASE}/api/events`
}

function headers(): HeadersInit {
  return {
    'Content-Type': 'application/json',
    'X-Session-Id': getSessionId(),
  }
}

/** 事件上报失败时保持页面功能可用。 */
export function trackEvent(event: TrackedEvent): void {
  if (!ENABLED) return
  const body = JSON.stringify({ ...event, ts: event.ts ?? Date.now() })
  try {
    fetch(endpoint(), {
      method: 'POST',
      body,
      headers: headers(),
      credentials: 'omit',
      keepalive: true,
    }).catch(() => {})
  } catch {
    // 浏览器可能限制后台请求。
  }
}

/** 页面可能立即跳转时优先使用 sendBeacon，无法入队时回退到 keepalive。 */
export function trackClick(event: TrackedEvent): void {
  if (!ENABLED) return
  const payload = { ...event, ts: event.ts ?? Date.now() }
  try {
    if (
      navigator.sendBeacon?.(
        endpoint(),
        new Blob([JSON.stringify(payload)], { type: 'application/json' }),
      )
    )
      return
  } catch {
    // 继续尝试 fetch。
  }
  trackEvent(payload)
}

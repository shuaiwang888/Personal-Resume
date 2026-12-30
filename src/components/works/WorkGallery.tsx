import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import { workFilters, works, type Work, type WorkFilter } from '@/data/works'
import { trackClick } from '@/lib/api'
import './gallery.css'

const screenshot = (work: Work, thumbnail = false) =>
  `${import.meta.env.BASE_URL}screenshots/${work.id}${thumbnail ? '-card' : ''}.webp`

function WorkLink({ work }: { work: Work }) {
  if (!work.url) return null
  const label = work.linkLabel ?? '打开作品'
  return (
    <a
      className="work-link"
      href={work.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label} · ${work.title}（新窗口）`}
      onClick={() =>
        trackClick({
          type: 'cta_click',
          section: 'works',
          label: 'try_it',
          work_id: work.id,
          href: work.url,
        })
      }
    >
      {label} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  )
}

function WorkDetails({ work }: { work: Work }) {
  const [zoomed, setZoomed] = useState(false)
  return (
    <div className="work-details">
      <div
        className="work-photo"
        data-zoomed={zoomed}
        onKeyDown={(event) => {
          if (!zoomed || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
          const moves: Record<string, [number, number]> = {
            ArrowLeft: [-90, 0],
            ArrowRight: [90, 0],
            ArrowUp: [0, -90],
            ArrowDown: [0, 90],
          }
          const move = moves[event.key]
          if (!move) return
          event.preventDefault()
          event.stopPropagation()
          event.currentTarget.scrollBy(...move)
        }}
      >
        <button
          type="button"
          aria-label={zoomed ? '缩小截图' : '放大截图'}
          onClick={() => setZoomed(!zoomed)}
        >
          <img src={screenshot(work)} alt={work.screenshotAlt} />
          <span aria-hidden="true">{zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}</span>
        </button>
      </div>
      <div className="work-description">
        <div className="work-meta">
          <strong>{work.category}</strong>
          <WorkLink work={work} />
        </div>
        <dl>
          {Object.entries(work.details).map(([label, text]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <ul aria-label="使用技术">
          {work.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function WorkGallery() {
  const [filter, setFilter] = useState<WorkFilter>('全部')
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const shown = works.filter((work) => filter === '全部' || work.group === filter)
  const active = index === null ? undefined : shown[index]

  // 首次加载的锚点由 App 处理，切换筛选后仍要能通过历史记录回到作品。
  useEffect(() => {
    function revealLinkedWork() {
      dialog.current?.close()
      setIndex(null)
      const id = window.location.hash.slice(1)
      const work = works.find((item) => item.id === id)
      if (!work || filter === '全部' || filter === work.group) return
      setFilter('全部')
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    }
    window.addEventListener('hashchange', revealLinkedWork)
    return () => window.removeEventListener('hashchange', revealLinkedWork)
  }, [filter])

  useEffect(() => {
    if (active && !dialog.current?.open) dialog.current?.showModal()
  }, [active])

  function openWork(position: number) {
    const work = shown[position]
    setIndex(position)
    trackClick({
      type: 'cta_click',
      section: 'works',
      label: 'project_details',
      work_id: work.id,
      href: '#' + work.id,
    })
  }

  function step(direction: number) {
    if (index !== null) openWork((index + direction + shown.length) % shown.length)
  }

  return (
    <section id="works" className="section works">
      <div className="wrap">
        <div className="section-head">
          <h2>
            个人作品<span lang="en">Selected works</span>
          </h2>
          <div className="work-filters" role="group" aria-label="按类别筛选作品">
            {workFilters.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={value === filter}
                onClick={() => setFilter(value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
        <div className="work-grid">
          {shown.map((work, position) => (
            <article key={work.id} id={work.id} className="work-card">
              <div className="work-preview">
                <img
                  src={screenshot(work, true)}
                  alt={work.screenshotAlt}
                  width="720"
                  height="450"
                  decoding="async"
                  loading="lazy"
                />
              </div>
              <div className="work-copy">
                <small>{work.category}</small>
                <h3>{work.title}</h3>
                <p>{work.caption}</p>
                <div className="work-actions">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`查看详情 · ${work.title}`}
                    onClick={() => openWork(position)}
                  >
                    查看详情 <ChevronRight size={16} aria-hidden="true" />
                  </button>
                  <WorkLink work={work} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <dialog
        className="work-dialog"
        ref={dialog}
        aria-labelledby="work-title"
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          // 切换作品会替换详情内容，先把即将消失的焦点移回弹窗。
          if (event.target instanceof Element && event.target.closest('.work-details')) {
            event.currentTarget.focus({ preventScroll: true })
          }
          step(event.key === 'ArrowRight' ? 1 : -1)
        }}
      >
        {active && index !== null && (
          <div className="work-viewer">
            <div className="work-toolbar">
              <h3 id="work-title" aria-live="polite">
                {active.title}
              </h3>
              <button
                type="button"
                aria-label="上一个作品"
                aria-keyshortcuts="ArrowLeft"
                onClick={() => step(-1)}
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span>
                {index + 1} / {shown.length}
              </span>
              <button
                type="button"
                aria-label="下一个作品"
                aria-keyshortcuts="ArrowRight"
                onClick={() => step(1)}
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
              <button type="button" aria-label="关闭作品详情" onClick={() => dialog.current?.close()}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <WorkDetails key={active.id} work={active} />
          </div>
        )}
      </dialog>
    </section>
  )
}

import { useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Maximize2, X } from 'lucide-react'
import { works } from '@/data/works'
import type { Work } from '@/data/types'
import { trackClick } from '@/lib/api'

const screen = (id: string, thumb = false) =>
  import.meta.env.BASE_URL +
  'screenshots/' +
  id +
  (thumb ? '-card.webp' : '.webp')

export function WorkGallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<Work | null>(null)
  const desktop = works.find((work) => work.id === 'fin-workbuddy')!

  function showScreenshot(work: Work) {
    setActive(work)
    dialog.current?.showModal()
  }

  return (
    <section id="works" className="gallery">
      <div className="wrap">
        <div className="heading">
          <div>
            <p className="kicker" lang="en">
              Independent projects
            </p>
            <h2>个人作品选</h2>
          </div>
          <span className="context">桌面应用与网页作品</span>
        </div>
        <div className="project-cards">
          {works.map((work, index) => {
            const onsite = work.url.startsWith('#')
            return (
              <article key={work.id} className="project-card">
                <button
                  className="screen-button"
                  type="button"
                  aria-label={'放大 ' + work.title + ' 界面截图'}
                  onClick={() => showScreenshot(work)}
                >
                  <img
                    src={screen(work.id, true)}
                    alt={work.screenshotAlt}
                    width="720"
                    height="450"
                    decoding="async"
                    loading={index < 3 ? 'eager' : 'lazy'}
                  />
                  <span aria-hidden="true">
                    <Maximize2 size={15} />
                  </span>
                </button>
                <div className="card-copy">
                  <small>{work.category}</small>
                  <h3>{work.title}</h3>
                  <p>{work.caption}</p>
                  <a
                    href={work.url}
                    target={onsite ? undefined : '_blank'}
                    rel="noreferrer"
                    onClick={() =>
                      trackClick({
                        type: 'cta_click',
                        section: 'works',
                        label: onsite ? 'project_details' : 'try_it',
                        work_id: work.id,
                        href: work.url,
                      })
                    }
                  >
                    {onsite
                      ? '查看桌面项目说明'
                      : work.id === 'appstore-blog'
                        ? '打开博客后选「AI 生成」'
                        : '打开作品'}
                    {onsite ? (
                      <ArrowDown size={15} />
                    ) : (
                      <ArrowUpRight size={15} />
                    )}
                  </a>
                </div>
              </article>
            )
          })}
        </div>
        <article id={desktop.id} className="desktop-note">
          <small>{desktop.status}</small>
          <h3>{desktop.title} 项目说明</h3>
          {desktop.highlights.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </article>
      </div>
      <dialog
        className="screen-dialog"
        ref={dialog}
        aria-labelledby="screen-heading"
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        {active && (
          <div className="screen-viewer">
            <header>
              <h3 id="screen-heading">{active.title}</h3>
              <button
                type="button"
                aria-label="关闭截图"
                onClick={() => dialog.current?.close()}
              >
                <X size={21} />
              </button>
            </header>
            <img src={screen(active.id)} alt={active.screenshotAlt} />
          </div>
        )}
      </dialog>
    </section>
  )
}

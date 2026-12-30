import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  ChartNoAxesCombined,
  ChevronDown,
  Database,
  Layers,
  X,
} from 'lucide-react'
import { projects, projectContext, type Project } from '@/data/projects'
import { earlierProjects } from '@/data/earlierProjects'
import { trackClick } from '@/lib/api'
import { QueryArchitecture } from './QueryArchitecture'
import { BenchmarkPreview, EvalsPreview, QueryPreview, SkillPreview } from './ProjectPreview'
import './projects.css'

const icons = { finquery: Database, benchmark: Layers, evals: ChartNoAxesCombined, skillhub: Blocks }
const linkedProject = () => projects.find((p) => '#' + p.id === location.hash)
type View = 'architecture' | 'details'

function ProjectDialog({ project, view, close }: { project: Project; view: View; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    ref.current?.showModal()
  }, [])
  const architecture = view === 'architecture'
  return (
    <dialog
      className={'project-dialog ' + view}
      ref={ref}
      aria-labelledby="dialog-title"
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close()
      }}
    >
      <div>
        <div className="dialog-heading">
          <h2 id="dialog-title">{architecture ? 'FinQuery · 金融查询架构' : project.name}</h2>
          <button aria-label="关闭项目详情" className="icon-btn" onClick={() => ref.current?.close()}>
            <X size={20} />
          </button>
        </div>
        {architecture ? (
          <QueryArchitecture />
        ) : (
          project.details.map(([title, body], index) => (
            <div className="detail-row" key={title}>
              <span>0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </dialog>
  )
}

function History() {
  return (
    <div className="previous">
      <h3>企业产品与研发项目</h3>
      {earlierProjects.map((item) => (
        <details key={item.title}>
          <summary>
            <span>{item.period}</span>
            <strong>{item.title}</strong>
            <small>{item.role}</small>
            <ChevronDown size={19} />
          </summary>
          <div>
            <p>{item.description}</p>
            <p>{item.result}</p>
          </div>
        </details>
      ))}
    </div>
  )
}

export function Projects() {
  const [selected, setSelected] = useState<Project>(() => linkedProject() ?? projects[0])
  const [view, setView] = useState<View | null>(null)
  const { id } = selected
  useEffect(() => {
    function sync() {
      setView(null)
      const link = linkedProject()
      if (link) setSelected(link)
      else if (location.hash === '#projects') setSelected(projects[0])
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  function select(project: Project, viaKeyboard = false) {
    if (id === project.id) return
    setSelected(project)
    const method = viaKeyboard ? 'replaceState' : 'pushState'
    history[method](history.state, '', '#' + project.id)
    trackClick({
      type: 'cta_click',
      section: 'projects',
      project_id: project.id,
      label: 'select_project',
    })
  }
  function open(next: View) {
    setView(next)
    trackClick({ type: 'cta_click', section: 'projects', project_id: id, label: 'view_' + next })
  }

  return (
    <section id="projects" className="section projects">
      <div className="wrap">
        <div className="section-head">
          <h2>
            项目经历<span lang="en">Projects</span>
          </h2>
          <div className="project-tabs" role="tablist" aria-label={projectContext.company + '项目'}>
            {projects.map((item, i) => {
              const Icon = icons[item.id]
              const current = id === item.id
              return (
                <button
                  key={item.id}
                  id={item.id}
                  role="tab"
                  aria-controls="project-panel"
                  aria-selected={current}
                  tabIndex={current ? 0 : -1}
                  onClick={() => select(item)}
                  onKeyDown={(e) => {
                    if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return
                    const positions: Record<string, number> = {
                      ArrowLeft: (i - 1 + projects.length) % projects.length,
                      ArrowRight: (i + 1) % projects.length,
                      Home: 0,
                      End: projects.length - 1,
                    }
                    const next = projects[positions[e.key]]
                    if (!next) return
                    e.preventDefault()
                    select(next, true)
                    document.getElementById(next.id)?.focus()
                  }}
                >
                  <Icon size={18} />
                  {item.tab}
                </button>
              )
            })}
          </div>
        </div>
        <div
          className="project-panel"
          role="tabpanel"
          id="project-panel"
          aria-labelledby={id}
          tabIndex={0}
        >
          <div key={id} className="project-brief">
            <div className="project-type">
              {projectContext.company} <i /> {projectContext.year} <i /> {selected.category}
            </div>
            <h3>{selected.name}</h3>
            <p>{selected.summary}</p>
            <dl className="project-metrics">
              {selected.metrics.map(([value, unit, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    {value}
                    <small>{unit}</small>
                  </dd>
                </div>
              ))}
            </dl>
            <small className="scope">{selected.scope}</small>
            <div className="project-actions">
              <button className="text-link" onClick={() => open('details')} aria-haspopup="dialog">
                {selected.action}
                <ArrowRight size={17} />
              </button>
              {'site' in selected && (
                <a
                  className="text-link"
                  href={selected.site}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackClick({
                      type: 'outbound_link',
                      section: 'projects',
                      label: 'skillhub',
                      href: selected.site,
                    })
                  }
                >
                  访问技能库
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
          {id === 'finquery' && <QueryPreview expand={() => open('architecture')} />}
          {id === 'benchmark' && <BenchmarkPreview />}
          {id === 'evals' && <EvalsPreview />}
          {id === 'skillhub' && <SkillPreview />}
        </div>
        <History />
        {view && <ProjectDialog project={selected} view={view} close={() => setView(null)} />}
      </div>
    </section>
  )
}

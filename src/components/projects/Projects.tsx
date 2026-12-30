import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  ChartNoAxesCombined,
  ChartSpline,
  ChevronDown,
  Database,
  Layers,
  PanelsTopLeft,
  Ship,
  X,
} from 'lucide-react'
import { projects, projectContext, type Project } from '@/data/projects'
import { earlierProjects, enterpriseProjects } from '@/data/earlierProjects'
import { trackClick } from '@/lib/api'
import { QueryArchitecture } from './QueryArchitecture'
import {
  BenchmarkPreview,
  EvalsPreview,
  IndicatorPreview,
  QueryPreview,
  SkillPreview,
} from './ProjectPreview'
import './projects.css'

const icons = {
  finquery: Database,
  benchmark: Layers,
  evals: ChartNoAxesCombined,
  skillhub: Blocks,
  'fin-index': PanelsTopLeft,
}
const enterpriseIcons = { chatbi: ChartSpline, vessel: Ship }
const linkedProject = () => projects.find((p) => '#' + p.id === location.hash)
type View = 'architecture' | 'details'
type EnterpriseProject = (typeof enterpriseProjects)[number]
type ProjectCase = Project | EnterpriseProject
type DialogState = { project: ProjectCase; view: View }

function ProjectDialog({ project, view, close }: DialogState & { close: () => void }) {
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
          <h2 id="dialog-title">{architecture ? 'FinQuery · 金融查询业务逻辑架构' : project.name}</h2>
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

function ProjectFacts({ project }: { project: ProjectCase | (typeof earlierProjects)[number] }) {
  return (
    <div className="project-facts">
      <p>
        <b>负责内容</b>
        {project.responsibility}
      </p>
      <p>
        <b>具体做法</b>
        {project.approach}
      </p>
      {'metrics' in project ? (
        <div className="project-results">
          <b>项目指标</b>
          <dl className="project-metrics">
            {project.metrics.map(([value, unit, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {value}
                  <small>{unit}</small>
                </dd>
              </div>
            ))}
          </dl>
          <small className="scope">{project.scope}</small>
        </div>
      ) : (
        <p>
          <b>项目指标</b>
          {project.result}
        </p>
      )}
    </div>
  )
}

function History({ open }: { open: (project: EnterpriseProject) => void }) {
  return (
    <div className="previous">
      <h3>企业产品与研发项目</h3>
      <div className="enterprise-grid">
        {enterpriseProjects.map((item) => {
          const Icon = enterpriseIcons[item.id]
          return (
            <article key={item.id} id={item.id}>
              <div className="project-type">
                <Icon size={18} />
                {item.role}
                <i />
                {item.period}
              </div>
              <h4>{item.name}</h4>
              <ProjectFacts project={item} />
              <button className="text-link" onClick={() => open(item)} aria-haspopup="dialog">
                {item.action}
                <ArrowRight size={17} />
              </button>
            </article>
          )
        })}
      </div>
      {earlierProjects.map((item) => (
        <details key={item.title}>
          <summary>
            <span>{item.period}</span>
            <strong>{item.title}</strong>
            <small>{item.role}</small>
            <ChevronDown size={19} />
          </summary>
          <ProjectFacts project={item} />
        </details>
      ))}
    </div>
  )
}

export function Projects() {
  const [selected, setSelected] = useState<Project>(() => linkedProject() ?? projects[0])
  const [dialog, setDialog] = useState<DialogState | null>(null)
  const { id } = selected
  useEffect(() => {
    function sync() {
      setDialog(null)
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
  function open(view: View, project: ProjectCase = selected) {
    setDialog({ project, view })
    trackClick({ type: 'cta_click', section: 'projects', project_id: project.id, label: 'view_' + view })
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
            <ProjectFacts project={selected} />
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
          {id === 'fin-index' && <IndicatorPreview />}
        </div>
        <History open={(project) => open('details', project)} />
        {dialog && <ProjectDialog {...dialog} close={() => setDialog(null)} />}
      </div>
    </section>
  )
}

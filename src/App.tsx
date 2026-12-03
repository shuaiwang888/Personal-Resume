import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile, contactChannels } from '@/data/profile'
import { earlierProjects } from '@/data/earlierProjects'
import { works } from '@/data/works'
import { useTrackEvent } from '@/hooks/useTrackEvent'
import { useSectionImpression } from '@/hooks/useSectionImpression'
import { trackClick } from '@/lib/api'

const base = import.meta.env.BASE_URL
const cases = [
  {
    label: '评测标准',
    title: '金融 Benchmark',
    body: '负责业务测试集整合与评分校准。统一四个模型的准确率分母，将失败、待评样本计入总题数，使各模型的正确率可以直接比较。',
    result:
      '交付 16 类、18,264 道题的四模型对比表。一次一致性筛查覆盖 70,632 条评测记录，复核后修订 28 条评分或理由。',
  },
  {
    label: '平台产品',
    title: 'Aime Evals',
    body: '负责国内问财、海外 Aime 的评测工作台设计，把发版测评、模型对比、人工复核和线上抽检接入同一套报告流程。',
    result:
      '产品和算法团队可从版本差异定位到单条问句，回放回答与工具轨迹。多轮抽检可逐项查看意图识别、上下文召回等五个维度的判定理由。',
  },
  {
    label: '技能产品化',
    title: '问财 SkillHub',
    body: '制定业务 Skill 的生产与接入规范，明确适用问句、输入要求及调用示例。参与会员权益、用户与技能两级配额的付费流程验收。',
    result:
      '推动 20 余个金融 Skill 在官方技能库上线，覆盖选股、行情、公告和研报。后续业务可沿用同一套模板接入和测试。',
    url: 'https://www.iwencai.com/skillhub',
  },
]
function PdfLink({ section }: { section: string }) {
  return (
    <a
      className="pdf-link"
      href={base + 'documents/resume.pdf'}
      download="王帅-AI产品经理-简历.pdf"
      onClick={() =>
        trackClick({ type: 'cta_click', section, label: 'resume_pdf' })
      }
    >
      <ArrowDownToLine size={16} />
      下载简历 PDF
    </a>
  )
}

function WorkShelf() {
  return (
    <aside className="featured shelf" aria-label="个人作品选">
      <div className="feature-head">
        <h2>个人作品选</h2>
        <a href="#works">
          查看项目介绍 <ArrowDown size={14} />
        </a>
      </div>
      <div className="shelf-grid">
        {works.map((work) => (
          <a
            key={work.id}
            href={work.url}
            target={work.url.startsWith('#') ? undefined : '_blank'}
            rel="noreferrer"
            onClick={() =>
              trackClick({
                type: 'cta_click',
                section: 'hero',
                label: 'work',
                work_id: work.id,
                href: work.url,
              })
            }
          >
            <small>{work.category}</small>
            <strong>{work.title}</strong>
            {work.url.startsWith('#') ? (
              <ArrowDown size={14} />
            ) : (
              <ArrowUpRight size={14} />
            )}
          </a>
        ))}
      </div>
    </aside>
  )
}

function App() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  useTrackEvent({ type: 'app_loaded' })
  useSectionImpression('hero')
  useSectionImpression('projects')
  useSectionImpression('works')
  useSectionImpression('about')
  useSectionImpression('advantages')
  useSectionImpression('contact')
  const [copied, setCopied] = useState('')
  async function copyValue(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(id)
    } catch {
      setCopied('error')
    }
  }
  return (
    <>
      <a className="skip" href="#main">
        跳到正文
      </a>
      <header className="top">
        <div className="wrap mast">
          <a className="brand" href="#hero" aria-label="王帅，返回首页">
            <b>
              W<span>.</span>
            </b>
            <span>王帅</span>
          </a>
          <nav aria-label="主导航">
            <a href="#about">工作履历</a>
            <a href="#projects">项目经历</a>
            <a href="#works">个人作品</a>
            <a href="#contact">联系</a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section id="hero" className="wrap hero">
          <div className="intro">
            <div className="role">
              <i />
              AI 产品经理<span> / </span>企业智能与金融大模型
            </div>
            <h1>
              王帅<span lang="en">Shuai Wang</span>
            </h1>
            <p>
              我在同花顺负责金融 AI
              的评测标准、评测平台和技能库，帮助团队比较模型版本，把可用的金融能力交付给用户。此前负责企业智能问数产品，从业务指标定义跟到客户交付。
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                查看项目经历 <ArrowDown size={16} />
              </a>
              <PdfLink section="hero" />
            </div>
          </div>
          <WorkShelf />
        </section>
        <section id="projects" className="wrap section">
          <div className="heading">
            <div>
              <p className="kicker" lang="en">
                Selected work
              </p>
              <h2>项目经历</h2>
            </div>
          </div>
          <h3 className="project-group">同花顺 · 金融 AI 项目</h3>
          <div className="cases">
            {cases.map((item) => (
              <article className="case" key={item.title}>
                <span className="discipline">{item.label}</span>
                <h3>{item.title}</h3>
                <p className="responsibility">{item.body}</p>
                <div className="case-bottom">
                  <p className="outcome">
                    <b>交付结果</b>
                    {item.result}
                  </p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="访问问财官方技能库"
                      onClick={() =>
                        trackClick({
                          type: 'outbound_link',
                          section: 'projects',
                          label: 'skillhub',
                          href: item.url,
                        })
                      }
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          <h3 className="project-group">企业产品与研发项目</h3>
          <div className="project-history">
            {earlierProjects
              .filter((project) => !project.compact)
              .map((project) => (
                <article key={project.title}>
                  <div>
                    <small>{project.period}</small>
                    <h4>{project.title}</h4>
                    <b>{project.role}</b>
                  </div>
                  <div>
                    <p>{project.description}</p>
                    <p>{project.result}</p>
                  </div>
                </article>
              ))}
          </div>
          <div className="other-projects">
            {earlierProjects
              .filter((project) => project.compact)
              .map((project) => (
                <details key={project.title}>
                  <summary>
                    {project.title}
                    <span>{project.role}</span>
                  </summary>
                  <p>
                    <small>{project.period}</small> · {project.description}{' '}
                    {project.result}
                  </p>
                </details>
              ))}
          </div>
        </section>
        <section id="works" className="studio">
          <div className="wrap section">
            <div className="heading">
              <div>
                <p className="kicker" lang="en">
                  Independent projects
                </p>
                <h2>个人作品</h2>
              </div>
              <span className="context">
                {works.length} 个项目 ·{' '}
                {works.filter((work) => !work.url.startsWith('#')).length}{' '}
                个在线体验
              </span>
            </div>
            <div className="work-list">
              {works.map((work) => (
                <a
                  className="work"
                  href={work.url}
                  key={work.id}
                  target={work.url.startsWith('#') ? undefined : '_blank'}
                  rel="noreferrer"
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
                  <div>
                    <small>
                      {work.category} ·{' '}
                      {work.url.startsWith('#') ? '桌面原型' : '在线体验'}
                    </small>
                    <h3>{work.title}</h3>
                  </div>
                  <p>{work.description}</p>
                  <span className="open-icon">
                    <ArrowUpRight size={20} />
                  </span>
                </a>
              ))}
            </div>
            {works
              .filter((work) => work.url.startsWith('#'))
              .map((work) => (
                <article className="desktop-note" id={work.id} key={work.id}>
                  <small>{work.status}</small>
                  <h3>{work.title} 项目说明</h3>
                  {work.highlights.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </article>
              ))}
          </div>
        </section>
        <section id="about" className="wrap section biography">
          <aside>
            <p className="kicker" lang="en">
              Background
            </p>
            <h2>个人履历</h2>
            <img
              className="portrait"
              src={base + 'avatar/avatar-256.webp'}
              alt="王帅证件照"
              width="92"
              height="126"
              loading="lazy"
            />
            <div className="place">
              <MapPin size={15} />
              杭州
            </div>
          </aside>
          <div>
            <h3 className="minor">工作经历</h3>
            {profile.experiences.map((job) => (
              <article className="job" key={job.company}>
                <small>
                  {job.period} · {job.location}
                </small>
                <h4>{job.company}</h4>
                <b>{job.role}</b>
                <ul className="job-duties">
                  {job.bullets.map((duty) => (
                    <li key={duty}>{duty}</li>
                  ))}
                </ul>
              </article>
            ))}
            <h3 className="minor">教育背景</h3>
            {profile.education.map((school) => (
              <div className="school" key={school.school}>
                <b>{school.school}</b>
                <span>
                  {school.major} · {school.degree}
                </span>
                <small>{school.period}</small>
              </div>
            ))}
            <div id="advantages">
              <h3 className="minor">个人优势</h3>
              <p>
                从需求、原型和 PRD 跟到研发交付，做过
                ChatBI、知识库问答和智慧航运产品。熟悉
                RAG、模型微调、知识图谱和多智能体设计，能用 n8n、Dify、MCP
                搭建工作流，验证模型在实际业务中的表现。
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap foot">
          <div>
            <p className="kicker" lang="en">
              Contact
            </p>
            <h2>联系我</h2>
            <PdfLink section="contact" />
            <a
              className="pdf-link archive-download"
              href={base + 'documents/resume-20250709.pdf'}
              download="王帅-AI产品经理-20250709.pdf"
            >
              2025 年 7 月原版 PDF
            </a>
          </div>
          <div className="channels">
            {contactChannels
              .filter((c) => c.id !== 'location' && !c.value.startsWith('['))
              .map((c) => (
                <div className="channel" key={c.id}>
                  <small>{c.label}</small>
                  <a
                    href={c.href}
                    onClick={() =>
                      trackClick({
                        type: 'cta_click',
                        section: 'contact',
                        label: c.id,
                      })
                    }
                  >
                    {c.value}
                  </a>
                  <button
                    type="button"
                    aria-label={'复制' + c.label}
                    onClick={() => copyValue(c.id, c.value)}
                  >
                    {copied === c.id ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              ))}
            <span className="announce" role="status">
              {copied === 'error'
                ? '请选中联系方式后复制。'
                : copied
                  ? '已复制'
                  : ''}
            </span>
          </div>
          <div className="colophon">
            <span>© 2026 王帅</span>
            <a href="#hero">
              返回顶部 <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
export default App

import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
} from 'lucide-react'
import { useState } from 'react'
import { profile, contactChannels } from '@/data/profile'
import { earlierProjects } from '@/data/earlierProjects'
import { works } from '@/data/works'
import { useTrackEvent } from '@/hooks/useTrackEvent'
import { useSectionImpression } from '@/hooks/useSectionImpression'
import { trackClick } from '@/lib/api'

const base = import.meta.env.BASE_URL
const cases = [
  {
    label: '模型评测',
    title: '金融 Benchmark',
    body: '整理取数、分析、多模态等 16 类业务题目。比较四个模型时统一准确率分母，保留失败与待评样本，复核评分与理由矛盾的记录。',
    figure: '18,264',
    unit: '道评测题',
  },
  {
    label: '平台产品',
    title: 'Aime Evals',
    body: '为国内问财和海外 Aime 设计版本评测与线上抽检流程。产品和算法同事可以从版本差异下钻到单条问句，查看回答、工具轨迹与人工复核记录。',
    figure: '问财 / Aime',
    unit: '两条产品线',
  },
  {
    label: '技能生态',
    title: '问财 SkillHub',
    body: '制定金融 Skill 的生产规范和业务接入流程，把选股、行情、公告、研报等能力发布到官方技能库。参与会员权益、调用配额和付费流程验收。',
    figure: '20+',
    unit: '个金融 Skill',
    url: 'https://www.iwencai.com/skillhub',
  },
  {
    label: '问句解析',
    title: '金融 NL2SQL',
    body: '负责中文金融长问句拆解。针对多标的、多条件和时间省略设计 7 类逻辑算子规则，生产训练语料，并用泛化测试集检查新句式的拆解效果。',
    figure: '50 万+',
    unit: '条训练语料',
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

function WorkLink({ id }: { id: string }) {
  const work = works.find((item) => item.id === id)!
  return (
    <a
      className="featured"
      href={work.url}
      target="_blank"
      rel="noreferrer"
      aria-label={'打开个人作品 ' + work.title}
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
      <div className="feature-head">
        <span>个人作品选</span>
        <ArrowUpRight size={22} />
      </div>
      <div className="feature-screen">
        <img
          src={base + work.coverImage + '-768.webp'}
          alt="FinDataPilot 工作台中的金融问句、执行步骤与分析结果"
          width="768"
          height="432"
        />
      </div>
      <div className="feature-foot">
        <strong>FinDataPilot</strong>
        <span>金融数据智能体</span>
      </div>
    </a>
  )
}

function App() {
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
              我从后端和车机开发走向 AI
              产品，在航天恒星做企业问数、知识库问答与智慧航运。现在在同花顺，负责金融问句解析、模型评测和问财技能库。
            </p>
            <div className="actions">
              <a className="primary" href="#about">
                查看履历 <ArrowDown size={16} />
              </a>
              <PdfLink section="hero" />
            </div>
          </div>
          <WorkLink id="findatapilot" />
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
                <p>{item.body}</p>
                <div className="case-bottom">
                  <div>
                    <strong>{item.figure}</strong>
                    <small>{item.unit}</small>
                  </div>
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
              <span className="context">5 个已部署项目</span>
            </div>
            <div className="work-list">
              {works.map((work) => (
                <a
                  className="work"
                  href={work.url}
                  key={work.id}
                  target="_blank"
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
                    <small>{work.tech.slice(0, 2).join(' / ')}</small>
                    <h3>{work.title}</h3>
                  </div>
                  <p>{work.description}</p>
                  <span className="open-icon">
                    <ArrowUpRight size={20} />
                  </span>
                </a>
              ))}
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

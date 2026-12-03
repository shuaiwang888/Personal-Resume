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
const careerNotes = [
  '负责金融问句解析、模型评测与问财技能库建设。',
  '负责生成式商业智能和知识库问答产品。为 ChatBI 设计指标语义层，把业务问题转成可执行的查询，推动平台向 SaaS 模式转型。',
  '参与快手商城、食堂及物联网中台的后端开发，负责模块实现、联调和上线。',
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
            <a href="#projects">工作项目</a>
            <a href="#works">个人作品</a>
            <a href="#about">履历</a>
            <a href="#contact">联系</a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section id="hero" className="wrap hero">
          <div className="intro">
            <div className="role">
              <i />
              AI 产品经理<span> / </span>金融大模型
            </div>
            <h1>
              王帅<span lang="en">Shuai Wang</span>
            </h1>
            <p>
              我在同花顺做金融 AI
              产品，研究怎样让模型读懂复杂问句，也为团队设计评测工具，判断一次更新究竟好在哪里。
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                看工作项目 <ArrowDown size={16} />
              </a>
              <PdfLink section="hero" />
            </div>
          </div>
          <WorkLink id="findatapilot" />
        </section>
        <section id="projects" className="wrap section">
          <div className="heading">
            <div>
              <p className="kicker" lang="en">
                Selected work
              </p>
              <h2>工作项目</h2>
            </div>
            <span className="context">同花顺 · 2025.09 至今</span>
          </div>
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
            {profile.experiences.map((job, i) => (
              <article className="job" key={job.company}>
                <small>
                  {job.period} · {job.location}
                </small>
                <h4>{job.company}</h4>
                <b>{job.role}</b>
                <p>{careerNotes[i]}</p>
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
              <h3 className="minor">专业方向</h3>
              <p>
                金融问句解析、Agent
                产品设计、评测集建设与人工复核、检索增强生成（RAG）。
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

import type { Profile, ContactChannel } from './types'

// 联系方式从环境变量读取（build-time 注入），避免明文 PII 出现在公开仓库源码中
// 本地 dev：复制 .env.example 为 .env.local 填入真实值
// CI：GitHub Actions secrets 注入
// 占位符保证 dev 不会因为缺 env 而失败
const PUBLIC_EMAIL =
  import.meta.env.VITE_PUBLIC_EMAIL || '[邮箱待配置]'
const PUBLIC_PHONE =
  import.meta.env.VITE_PUBLIC_PHONE || '[电话待配置]'

export const profile: Profile = {
  name: '王帅',
  initial: 'W',
  title: 'AI 产品经理 · 金融大模型方向',
  tagline: '从后端架构到 AI 产品落地，把工程深度转化为金融智能的产品价值',
  location: '杭州 / 远程',
  status: '求职意向 · AI 产品经理',
  email: PUBLIC_EMAIL,
  phone: PUBLIC_PHONE,
  intro: [
    '具备从后端、算法到 AI 产品搭建的全链路经验，深刻理解 RAG、大模型微调、AI Agent、LLM 开发框架及知识图谱等核心技术原理与边界。当前在同花顺主导金融 NL2SQL 解析、长问句拆解、Agent 评测与 Skill 生产，能基于业务目标选择最优技术路径，主导从 0 到 1 的产品规划、架构设计与迭代优化。',
    '拥有生成式商业智能（AIGC+BI）、军事情报问答与决策支持、金融 NL2SQL 智能体等大型 AI 产品的成功落地经验。擅长将前沿 AI 技术与复杂行业场景深度融合：把一句中文金融问句解析为可执行取数条件、评测、训练语料工程全链路打通。',
    '主导问财 × OpenClaw 官方技能库建设（20+ 金融 Skill），熟悉大模型产品本地化部署；熟练运用 n8n、Dify 等低代码平台快速搭建和测试大模型应用工作流。成功推动产品由项目制向 SaaS 模式转型，制定 API 授权等多元化商业策略。',
  ],
  metrics: [
    { value: 4, suffix: '款', label: '主导 AI 产品', description: '从 0 到 1 全流程孵化' },
    { value: 96, suffix: '%+', label: 'ChatBI 准确率', description: 'NoETL 语义层数据问答' },
    { value: 93, suffix: '%+', label: '军事情报准确率', description: 'RAG 智能问答系统' },
    { value: 50, suffix: '万+', label: '训练语料生产', description: '中文金融长问句拆解数据集' },
  ],
  experiences: [
    {
      company: '同花顺网络科技股份有限公司',
      role: 'AI 产品 / 解析算法工程师',
      period: '2025.09 – 至今',
      location: '杭州',
      bullets: [
        '负责金融问句解析、业务 Benchmark 和 Aime Evals 平台，将多模型评测、人工复核和线上抽检纳入版本评估流程。',
        '制定问财 SkillHub 的金融技能生产规范，推进选股、行情、公告、研报等技能接入。',
      ],
    },
    {
      company: '航天恒星科技有限公司四川（中国空间技术研究院 503 所）',
      role: '产品、应用软件设计师',
      period: '2023.06 – 2025.09',
      location: '成都',
      bullets: [
        '负责部门 AI 产品线规划、需求调研、产品架构和原型设计。编写 PRD，与研发负责人制定开发计划，跟进测试、质量和交付。',
        '主导设计并参与开发三款大模型应用，面向政企客户提供数据分析和报表生成。规划多租户权限与资源隔离，推动项目制交付转向 SaaS 订阅及 API 授权。',
      ],
    },
    {
      company: '重庆梧桐车联科技有限公司（实习）',
      role: 'Android 开发工程师',
      period: '2023.03 – 2023.05',
      location: '重庆',
      bullets: [
        '开发车机 Android 应用，负责界面交互、跨车型适配及上线后的性能优化。',
      ],
    },
    {
      company: '北京快手科技有限公司（实习）',
      role: '后端开发工程师',
      period: '2021.12 – 2022.06',
      location: '北京',
      bullets: [
        '参与商城、食堂及物联网中台后端开发，独立完成业务模块的开发、联调和上线。',
      ],
    },
  ],
  education: [
    {
      school: '重庆大学',
      degree: '硕士',
      major: '电子信息工程',
      period: '2020 - 2023',
      tag: '985',
    },
    {
      school: '重庆理工大学',
      degree: '本科',
      major: '电气工程及其自动化',
      period: '2016 - 2020',
    },
  ],
}

export const contactChannels: ContactChannel[] = [
  {
    id: 'email',
    label: '邮箱',
    value: PUBLIC_EMAIL,
    href: `mailto:${PUBLIC_EMAIL}`,
    icon: 'Mail',
  },
  {
    id: 'phone',
    label: '电话',
    value: PUBLIC_PHONE,
    href: `tel:${PUBLIC_PHONE}`,
    icon: 'Phone',
  },
  {
    id: 'location',
    label: '所在地',
    value: '杭州 / 远程',
    href: '#',
    icon: 'MapPin',
  },
]

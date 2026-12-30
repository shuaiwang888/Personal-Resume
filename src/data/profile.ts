export const profile = {
  name: '王帅',
  englishName: 'Shuai Wang',
  role: 'AI 产品经理',
  field: '金融大模型与企业智能',
  country: '中国',
  location: '杭州',
  intro:
    '我在同花顺负责金融查询、模型评测和问财技能库建设。此前主导企业智能问数产品，帮助业务团队用自然语言查数据、做分析。',
  strengths: [
    ['产品设计', '从用户原问中识别业务需求，定义指标、设计交互，跟进研发与客户验收。'],
    ['模型评测', '建设专项测试集，沿着问句、工具调用、取数结果和回答逐步定位问题。'],
    ['工程实践', '有后端与算法研发经历，能用 RAG、智能体和工作流搭建原型并完成联调。'],
  ],
  experiences: [
    {
      company: '同花顺网络科技股份有限公司',
      role: 'AI 产品 / 解析算法工程师',
      period: '2025.09 – 至今',
      location: '杭州',
      bullets: [
        '负责 FinQuery 复杂问句解析、金融 Benchmark 和问财 SkillHub，参与国内外 Aime Evals 评测平台建设。设计 7 类长问句逻辑算子规则，生产 50 万余条训练语料。',
      ],
    },
    {
      company: '航天恒星科技有限公司四川（中国空间技术研究院 503 所）',
      role: '产品、应用软件设计师',
      period: '2023.06 – 2025.09',
      location: '成都',
      bullets: [
        '主导设计并参与开发三款大模型应用，负责需求、原型、产品架构与交付。推动政企项目从定制交付拓展到 SaaS 订阅和 API 授权。',
      ],
    },
    {
      company: '重庆梧桐车联科技有限公司（实习）',
      role: 'Android 开发工程师',
      period: '2023.03 – 2023.05',
      location: '重庆',
      bullets: ['开发车机 Android 应用，负责界面交互、跨车型适配及上线后的性能优化。'],
    },
    {
      company: '北京快手科技有限公司（实习）',
      role: '后端开发工程师',
      period: '2021.12 – 2022.06',
      location: '北京',
      bullets: ['参与商城、食堂及物联网中台后端开发，独立完成业务模块的开发、联调和上线。'],
    },
  ],
  education: [
    {
      school: '重庆大学',
      degree: '硕士',
      major: '电子信息工程',
      period: '2020 - 2023',
    },
    {
      school: '重庆理工大学',
      degree: '本科',
      major: '电气工程及其自动化',
      period: '2016 - 2020',
    },
  ],
}

export const documents = [
  { file: 'resume.pdf', label: '下载简历', name: '王帅-AI产品经理-简历.pdf' },
  { file: 'resume-20250709.pdf', label: '2025 年 7 月原版 PDF', name: '王帅-AI产品经理-20250709.pdf' },
]

export const contactChannels = [
  {
    id: 'email',
    label: '邮箱',
    value: (import.meta.env.VITE_PUBLIC_EMAIL || '').trim(),
    scheme: 'mailto:',
  },
  {
    id: 'phone',
    label: '电话',
    value: (import.meta.env.VITE_PUBLIC_PHONE || '').trim(),
    scheme: 'tel:',
  },
].filter(({ value }) => value && !value.startsWith('['))

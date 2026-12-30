export const workFilters = ['全部', '金融工具', 'AI 应用'] as const
export type WorkFilter = (typeof workFilters)[number]

export interface Work {
  id: string
  title: string
  group: Exclude<WorkFilter, '全部'>
  category: string
  caption: string
  screenshotAlt: string
  highlights: string[]
  tech: string[]
  url?: string
  linkLabel?: string
}

export const works: Work[] = [
  {
    id: 'fin-workbuddy',
    title: 'Fin-WorkBuddy',
    group: '金融工具',
    category: 'macOS 桌面原型',
    caption: '在 Mac 上跟踪自选行情、回测策略，把投研过程存成一份研究笔记。',
    screenshotAlt: '桌面投研助手的应用市场，列出行情、研究、回测和自动化工具',
    highlights: [
      '行情与自选共用一份股票列表。界面分别标明报价、披露和读取时间，刷新失败时保留上次结果并提示。',
      '用前一段行情选择参数，再用后一段行情检验策略。对话、回测结果和定时生成的自选快照都可归档，研究笔记可导出为 Markdown。',
    ],
    tech: ['Tauri', 'Rust', 'Markdown'],
  },
  {
    id: 'quant-backtest',
    title: 'A 股量化回测平台',
    group: '金融工具',
    category: '策略回测',
    caption: '在同一段历史行情中比较不同策略的收益和回撤，查看参数变化的影响。',
    screenshotAlt: '策略对照、上证指数基准、回撤曲线与回测参数设置',
    highlights: [
      '对单只股票或股票池运行 8 套策略，包括动量、均线等 5 套自研策略和 3 套因子策略。',
      '用热力图查看不同参数下的夏普比率与卡玛比率，再结合 AI 生成的复盘报告分析表现差异。',
    ],
    tech: ['Python', 'React', 'MySQL'],
    url: 'https://github.wsllm.top/Quantitative-Backtesting/',
  },
  {
    id: 'findatapilot',
    title: 'FinDataPilot',
    group: '金融工具',
    category: '金融取数',
    caption: '用中文提出研究问题，跟踪取数过程，在分析结果中核对来源和时间。',
    screenshotAlt: '金融研究工作台的公司研究、行业筛选和研究问题输入框',
    highlights: [
      '智能体把问题拆成取数任务，确定字段和统计口径。用户可以逐步查看每个任务的执行状态。',
      '根据数据特征选择表格、柱状图或折线图。保留查询记录，支持导出 CSV 和 Parquet 供后续分析。',
    ],
    tech: ['FastAPI', 'pandas', 'MySQL', 'React'],
    url: 'https://github.wsllm.top/Fin-DataPilot/',
  },
  {
    id: 'fin-evalops',
    title: 'Fin-EvalOps',
    group: 'AI 应用',
    category: '智能体评测',
    caption: '用统一标准比较金融智能体的回答，从评分趋势追查到单题扣分原因。',
    screenshotAlt: '评测平台的测试集管理界面，展示样本筛选、难度标签和批量评测入口',
    highlights: [
      '按任务类型为 65 个金融问句匹配 13 类评测技能，让多个模型分别评分，便于检查判定分歧。',
      '从得分趋势和能力雷达图进入单条回答，核对分项得分、评分上限和错误归因。',
    ],
    tech: ['FastAPI', 'SQLite', 'React', 'ECharts'],
    url: 'https://github.wsllm.top/Fin-EvalOps/',
  },
  {
    id: 'ai-chatbot',
    title: 'AI-Chatbot',
    group: 'AI 应用',
    category: '文档问答',
    caption: '围绕自己的资料连续提问，点击回答中的引用即可回到原文和对应页码。',
    screenshotAlt: '文档问答工作台，左侧管理资料，中央提问，右侧展示引用上下文',
    highlights: [
      '支持 PDF、Word、PPT、Excel 和图片，识别中英文扫描件，解析文档层级和跨页表格。',
      '结合关键词与语义检索，对候选段落重新排序。每次回答都附上文档、标题、页码和相关片段。',
    ],
    tech: ['LangGraph', 'Docling', 'BGE-M3', 'ChromaDB'],
    url: 'https://github.wsllm.top/AI-Chatbot/#/chat',
  },
  {
    id: 'appstore-blog',
    title: 'appStore-Blog',
    group: 'AI 应用',
    category: '技术写作',
    caption: '从选题和参考资料起草技术文章，边编辑 Markdown 边预览排版。',
    screenshotAlt: 'AI 写作台，左侧输入主题和参考资料，右侧预览文章',
    highlights: [
      '在博客中选择「AI 生成」，输入主题和参考资料，生成可继续编辑的初稿。',
      '在编辑器里插入代码和 Mermaid 图表，预览文章。意外退出时可恢复本地草稿。',
    ],
    tech: ['Markdown', 'Mermaid'],
    url: 'https://github.wsllm.top/appStore-Blog/',
    linkLabel: '打开博客',
  },
]

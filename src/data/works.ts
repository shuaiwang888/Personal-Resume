export const workFilters = ['全部', '金融工具', 'AI 应用'] as const
export type WorkFilter = (typeof workFilters)[number]

export interface Work {
  id: string
  title: string
  group: Exclude<WorkFilter, '全部'>
  category: string
  caption: string
  screenshotAlt: string
  details: Record<'负责内容' | '具体做法' | '交付成果', string>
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
    details: {
      负责内容: '设计并开发 Mac 投研工作台，把自选行情、策略回测和研究笔记放在同一工作区。',
      具体做法: '让行情与自选共用一份股票列表，区分报价、披露和读取时间。回测时先用前一段行情选参数，再固定参数，用后一段行情验证。',
      交付成果: '桌面原型整合了 16 个功能入口。图表快照保留当时的画线和出处，表格快照保留筛选和排序，方便回看研究依据。',
    },
    tech: ['Tauri', 'Rust', 'Markdown'],
  },
  {
    id: 'quant-backtest',
    title: 'A 股量化回测平台',
    group: '金融工具',
    category: '策略回测',
    caption: '在同一段历史行情中比较不同策略的收益和回撤，查看参数变化的影响。',
    screenshotAlt: '策略对照、上证指数基准、回撤曲线与回测参数设置',
    details: {
      负责内容: '设计从自然语言选股到策略回测、参数对比和 AI 复盘的研究流程。',
      具体做法: '统一 K 线和基准收益的计算口径，按当时可见的行情计算交易信号。用热力图对比不同参数下的夏普比率和卡玛比率。',
      交付成果: '实现单股、指数和股票池 3 种回测，内置 9 套策略。每批最多回测 100 只股票，逐只展示收益、回撤和交易记录。',
    },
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
    details: {
      负责内容: '设计金融研究智能体的取数流程，让用户能核对答案中的数字来自哪里、何时查询。',
      具体做法: '将问题拆成取数任务，确定查询对象、字段和统计口径。遇到同名公司先确认对象，结果为空时重新查询，证据不足时补充检索。',
      交付成果: '工作台实时展示执行进度、引用来源与查询时间。每次回答最多生成 3 张可切换的对比图，支持导出 Markdown 研究记录。',
    },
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
    details: {
      负责内容: '设计金融智能体测试集、评分规则和结果看板，支持对比不同模型的判定。',
      具体做法: '按金融任务类型匹配评测技能，让多个模型独立打分。为各项评分设置等级和得分上限，记录扣分依据与错误原因。',
      交付成果: '用 65 个金融问句和 13 类评测技能开展批量评测。支持从得分趋势、能力雷达图追查到单条回答的分项得分与判定分歧。',
    },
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
    details: {
      负责内容: '搭建个人知识库，负责文档解析、检索排序、多轮问答和原文引用。',
      具体做法: '解析文档层级和跨页表格，识别中英文扫描件。结合关键词与语义检索，对候选段落重新排序，保留片段对应的文档和页码。',
      交付成果: '支持 Markdown、PDF、Word、PPT、Excel、HTML 和图片 7 类资料。用户可连续追问，点击引用核对原文。',
    },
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
    details: {
      负责内容: '设计并开发技术博客的 AI 起草、Markdown 编辑、图表预览和草稿恢复功能。',
      具体做法: '在「AI 生成」中接收选题和参考资料，把生成的初稿放入编辑器。编辑时同步渲染代码块和 Mermaid 图表，并将草稿保存在本地。',
      交付成果: '作者可以在同一页面修改初稿、检查代码排版和流程图，意外退出后可恢复本地草稿继续写作。',
    },
    tech: ['Markdown', 'Mermaid'],
    url: 'https://github.wsllm.top/appStore-Blog/',
    linkLabel: '打开博客',
  },
]

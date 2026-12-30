import {
  Activity,
  BookOpenCheck,
  Bot,
  Braces,
  ChartNoAxesCombined,
  ClipboardCheck,
  Database,
  DatabaseZap,
  FileClock,
  GitFork,
  GitMerge,
  Layers,
  ListFilter,
  ListTree,
  Orbit,
  PackageCheck,
  Plug,
  ScanText,
  SearchCheck,
  Tags,
  Wrench,
  Zap,
} from 'lucide-react'

export const exampleQuestion = '近 5 个交易日，沪深 300 成分股中涨幅前三的股票，日均成交额分别是多少？'
export const queryLanes = ['查询支持', '在线查询', '评测与迭代']

// 每个节点的短标签仅用于窄屏，辅助技术和说明区始终使用全名。
export const queryNodes = {
  agent: {
    label: 'Agent 理解问句',
    short: '理解问句',
    icon: Bot,
    detail:
      '结合已识别的实体，把用户的描述整理成可执行的查询需求。保留候选范围、排序条件和最终要展示的指标。',
    example: '在沪深 300 成分股中按涨幅排名，最后展示前三名的日均成交额。',
  },
  split: {
    label: '长问句语义拆解',
    short: '语义拆解',
    icon: GitFork,
    detail: '根据子句关系决定是否拆分任务。前一项的输出可以作为后一项的查询范围。',
    example: '先按近 5 个交易日的区间涨幅选出 3 只股票，再算这 3 只股票同期的日均成交额。',
  },
  context: {
    label: '召回查询上下文',
    short: '上下文',
    icon: Layers,
    detail: '把候选指标、实体、数据视图和相似问法整合成生成 SQL 所需的上下文。',
    example: '同时提供成分股范围、区间涨幅和成交额的定义，避免把指数本身作为排名对象。',
  },
  generate: {
    label: '生成模型 SQL',
    short: '生成 SQL',
    icon: Braces,
    detail: '依据查询意图和候选字段生成逻辑查询，明确计算、排序与截取结果的顺序。',
    example: '按区间涨幅降序取前 3 名。日均成交额只用于展示，不参与排名。',
  },
  translate: {
    label: '翻译与后置 Linking',
    short: '翻译绑定',
    icon: GitMerge,
    detail:
      '后置 Schema Linking 将生成的字段绑定到实际指标，按市场和数据源配置，把模型 SQL 翻译为可执行的取数 SQL。',
    example: '把“近 5 个交易日”映射到交易日历，绑定成分股、区间涨幅和成交额对应的取数接口。',
  },
  execute: {
    label: '执行 SQL 取数',
    short: '执行取数',
    icon: DatabaseZap,
    detail: '调用指标服务或数据源，处理交易时间偏移、重复记录和跨表匹配，再按查询规则计算。',
    example: '核对每只股票的交易日期，按股票和日期去重，避免同日记录被重复计入均值。',
  },
  result: {
    label: '交付与展示结果',
    short: '交付结果',
    icon: ChartNoAxesCombined,
    detail: '返回结构化结果，供下游应用继续加工或直接渲染成表格、图表。',
    example: '表格依次列出排名、股票、区间涨幅和日均成交额，并注明日期范围与金额单位。',
  },
  log: {
    label: '记录查询日志',
    short: '查询日志',
    icon: FileClock,
    detail: '关联查询需求、生成的 SQL 和执行结果，供后续抽检回放，定位哪一步偏离了要求。',
    example: '如果用户反馈排名错误，可以回看排序字段和实际取数日期。',
  },
  entity: {
    label: '词表匹配与 NER',
    short: '实体识别',
    icon: ScanText,
    detail: '结合词典、模型和规则做命名实体识别（NER）。合并同义表达，消除歧义后得到明确的金融标的。',
    example: '识别“沪深 300”为指数，再结合“成分股”确定候选股票范围。',
  },
  linking: {
    label: '前置 Schema Linking',
    short: '字段召回',
    icon: ListFilter,
    detail: '生成 SQL 前，结合词典、文档与向量检索召回候选表和字段，合并、筛选并排序。',
    example: '匹配区间涨幅和日成交额，排除单日涨幅、成交量等相近指标。',
  },
  shortcut: {
    label: '缓存、干预与高频入口',
    short: '快捷入口',
    icon: Zap,
    detail:
      '命中缓存或已配置的问句、句式干预时，已有 SQL 可直接进入翻译。高频业务也能从统一入口进入这一步。',
    example: '若已配置同类排名句式，可复用查询结构，再按本次的指数、时间和名次取数。',
  },
  source: {
    label: '行情、财报与特色数据',
    short: '数据来源',
    icon: Database,
    detail: '按业务所需接入行情、财报、公告等数据。不同来源的更新频率和统计单位需要分别确认。',
    example: '这次查询需要指数成分股名单和股票行情。',
  },
  ingest: {
    label: '接口接入与离线加工',
    short: '数据接入',
    icon: Plug,
    detail: '核对数据格式和调用方式。符合规范的接口直接配置，需要存储、清洗或再计算的数据先做接入开发。',
    example: '统一成分股名单与行情表中的证券标识，核对成交额的计量单位。',
  },
  view: {
    label: '指标配置与 SQL 视图',
    short: '配置视图',
    icon: ListTree,
    detail: '把数据来源、指标和计算规则映射到标准 SQL 视图，提供可稳定调用的取数能力。',
    example: '给区间涨幅和成交额配置明确的时间参数、计算口径与返回单位。',
  },
  sample: {
    label: '线上抽样与基准题',
    short: '抽样建集',
    icon: BookOpenCheck,
    detail: '按流量抽取线上问句与实际回答，同时把代表性需求改写成带参考答案的基准题。',
    example: '把相对日期改为固定的交易区间，保留选股范围、排序方式和待核验指标。',
  },
  judge: {
    label: '逐题判卷与统计',
    short: '逐题判卷',
    icon: ClipboardCheck,
    detail: '对照要求逐题核验，统计已判题中的正确比例，保留错题用于定位原因。',
    example: '既核对入选股票和顺序，也核对每只股票的日均成交额及单位。',
  },
  cause: {
    label: '六层错误归因',
    short: '六层归因',
    icon: SearchCheck,
    detail: '按首个匹配原因分流，依次核对产品范围、数据覆盖、问句理解、加工转换、服务调用和结果质量。',
    example: '若模型把成交额当作排名依据，归入问句理解。若模型排序正确但翻译时改错字段，归入加工转换。',
  },
  repair: {
    label: '环节修复与复测',
    short: '修复复测',
    icon: Wrench,
    detail: '问题分派给对应环节，修复上线后按原有抽样和判卷标准复测。共性需求再进入产品与模型迭代。',
    example: '复测同一道固定日期的排名题，再替换指数或排名数量，检查相近问法是否也能答对。',
  },
  plan: {
    label: '能力规划与指标补齐',
    short: '能力规划',
    icon: Orbit,
    detail: '结合线上反馈与评测归因，区分数据缺口和语义理解问题，规划指标、视图与拆解能力。',
    example: '缺少区间涨幅时补齐指标。混淆排序与展示条件时，优先改进子句关系识别。',
  },
  label: {
    label: '样本标注与合成',
    short: '标注合成',
    icon: Tags,
    detail: '筛选有代表性的样本，标注目标字段和逻辑关系，再补充容易混淆的变体。',
    example: '对照“按涨幅排名看成交额”和“按成交额排名看涨幅”，明确两种问法的差异。',
  },
  train: {
    label: '模型训练与评估',
    short: '训练评估',
    icon: Activity,
    detail: '对拆解和解析能力分别训练与评估，比较不同版本的表现，并关注已有能力是否退化。',
    example: '检查新版本能否正确区分排序与展示指标，同时保留简单行情查询能力。',
  },
  deploy: {
    label: '拆解与解析模型发布',
    short: '模型发布',
    icon: PackageCheck,
    detail: '把通过评测的拆解或解析模型应用到线上查询，再从真实需求中持续发现问题。',
    example: '新模型用于解析此类复合筛选需求，上线后通过抽检追踪效果。',
  },
}

export type QueryNode = keyof typeof queryNodes

export const queryGuide = {
  question: '示例问句',
  hint: '点击节点查看流程',
  feedback: '问题回流到能力规划',
  example: '本例',
}

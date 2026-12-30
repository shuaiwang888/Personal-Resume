import { useState } from 'react'
import {
  ArrowRight,
  Braces,
  ChartColumn,
  Database,
  Maximize2,
  MessagesSquare,
  Quote,
} from 'lucide-react'
import {
  benchmarkSets,
  evaluationReports,
  queryComparisons,
  querySteps,
  skillExamples,
} from '@/data/projects'
import { exampleQuestion, queryNodes } from '@/data/architecture'

type OptionsProps = {
  label: string
  options: readonly { label: string }[]
  index: number
  select: (n: number) => void
}

function Options({ label, options, index, select }: OptionsProps) {
  return (
    <div className="switch" role="group" aria-label={label}>
      {options.map(({ label }, n) => (
        <button key={label} onClick={() => select(n)} aria-pressed={n === index}>
          {label}
        </button>
      ))}
    </div>
  )
}

const stepIcons = [MessagesSquare, Braces, Database, ChartColumn]

export function QueryPreview({ expand }: { expand: () => void }) {
  const [step, setStep] = useState(0)
  return (
    <div className="figure query-preview">
      <div className="figure-head">
        <h4>金融查询流程</h4>
        <button className="text-link" onClick={expand} aria-haspopup="dialog">
          <Maximize2 size={14} />
          完整架构图
        </button>
      </div>
      <p className="question">
        <Quote size={17} fill="currentColor" />
        {exampleQuestion}
      </p>
      <div className="query-steps">
        {querySteps.map(([label, subtitle], i) => {
          const Icon = stepIcons[i]
          return (
            <button key={label} aria-pressed={step === i} onClick={() => setStep(i)}>
              <span className="step-block">
                <Icon size={26} strokeWidth={1.75} />
              </span>
              <b>{label}</b>
              <small>{subtitle}</small>
              {i !== querySteps.length - 1 && (
                <span className="connector">
                  <ArrowRight size={14} />
                </span>
              )}
            </button>
          )
        })}
      </div>
      <p className="explain" aria-live="polite">
        {queryNodes[querySteps[step][2]].example}
      </p>
      <table className="rates comparisons">
        <caption>端到端准确率对比</caption>
        <thead>
          <tr>
            <th>专项与范围</th>
            <th>起始</th>
            <th>最新</th>
          </tr>
        </thead>
        <tbody>
          {queryComparisons.map(([name, sample, first, last]) => (
            <tr key={name}>
              <th scope="row">
                {name}
                <small>{sample}</small>
              </th>
              <td>{first}</td>
              <td>{last}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function BenchmarkPreview() {
  const [set, selectSet] = useState(0)
  const [topic, selectTopic] = useState(0)
  const { rows, note, unit } = benchmarkSets[set]
  const max = Math.max(...rows.map((row) => row[1]))
  return (
    <div className="figure">
      <div className="figure-head">
        <h4>测试集构成</h4>
        <Options
          label="题量口径"
          index={set}
          options={benchmarkSets}
          select={(n) => {
            selectSet(n)
            selectTopic(0)
          }}
        />
      </div>
      <p className="chart-note">{note}</p>
      <div className="bar-chart" role="group" aria-label="选择专项查看考点">
        {rows.map(([label, count], i) => (
          <button key={label} aria-pressed={topic === i} onClick={() => selectTopic(i)}>
            {label}
            <span className="bar">
              <i style={{ width: (count / max) * 100 + '%' }} />
            </span>
            <b>
              {count.toLocaleString('en-US')} {unit}
            </b>
          </button>
        ))}
      </div>
      <p className="explain" aria-live="polite">
        <b>{rows[topic][0]}</b>
        {rows[topic][2]}
      </p>
    </div>
  )
}

export function EvalsPreview() {
  const [index, select] = useState(0)
  const report = evaluationReports[index]
  return (
    <div className="figure">
      <div className="figure-head">
        <h4>取数工具评测</h4>
        <Options label="评测市场" index={index} options={evaluationReports} select={select} />
      </div>
      <div aria-live="polite">
        <p className="chart-note">{report.summary}</p>
        <table className="rates">
          <thead>
            <tr>
              <th>评测方向</th>
              <th>起始</th>
              <th>年末</th>
            </tr>
          </thead>
          <tbody>
            {report.rates.map(([name, first, last]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{first}%</td>
                <td>{last}%</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="explain">{report.note}</p>
      </div>
    </div>
  )
}

export function SkillPreview() {
  const [index, select] = useState(0)
  const example = skillExamples[index]
  return (
    <div className="figure">
      <div className="figure-head">
        <h4>技能调用示例</h4>
        <Options label="技能类型" index={index} options={skillExamples} select={select} />
      </div>
      <div className="skill-example" aria-live="polite">
        <p className="question">
          <Quote size={17} fill="currentColor" />
          {example.question}
        </p>
        <p>
          <Braces size={18} />
          <b>输入参数</b>
          {example.inputs}
        </p>
        <p>
          <Database size={18} />
          <b>返回字段</b>
          {example.outputs}
        </p>
      </div>
    </div>
  )
}

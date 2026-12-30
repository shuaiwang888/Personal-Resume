import { useState } from 'react'
import { MessageCircle, MousePointerClick } from 'lucide-react'
import { exampleQuestion, queryGuide, queryLanes, queryNodes, type QueryNode } from '@/data/architecture'
import './architecture.css'

// 同一行中的支线直接连到对应的查询节点，右侧从下往上回流。
const rows: [QueryNode | null, QueryNode, QueryNode][] = [
  ['entity', 'agent', 'plan'],
  [null, 'split', 'label'],
  ['linking', 'context', 'train'],
  [null, 'generate', 'deploy'],
  ['shortcut', 'translate', 'repair'],
  ['view', 'execute', 'cause'],
  ['ingest', 'result', 'judge'],
  ['source', 'log', 'sample'],
]

const incoming = new Set<QueryNode>(['entity', 'linking', 'shortcut', 'view'])
const ascending = new Set<QueryNode>(['source', 'ingest', 'sample', 'judge', 'cause'])

export function QueryArchitecture() {
  const [selected, select] = useState<QueryNode>('agent')
  const current = queryNodes[selected]

  return (
    <div className="qa-flow">
      <div className="qa-question">
        <MessageCircle aria-hidden="true" size={18} />
        <p>
          <strong>{queryGuide.question}</strong>
          {exampleQuestion}
        </p>
      </div>
      <div className="qa-board">
        {queryLanes.map((lane) => (
          <div key={lane} className="qa-lane">
            {lane}
          </div>
        ))}
        {rows.map((row, index) =>
          row.map((id, lane) => {
            if (!id) return null
            const node = queryNodes[id]
            const down = lane === 1 ? id !== 'log' : lane === 2 && index < 3
            return (
              <div
                key={id}
                className="qa-cell"
                style={{ gridColumn: lane + 1, gridRow: index + 2 }}
                data-main={lane === 1}
              >
                <button
                  type="button"
                  aria-label={node.label}
                  aria-pressed={selected === id}
                  onClick={() => select(id)}
                >
                  <node.icon size={16} aria-hidden="true" />
                  <span className="qa-full">{node.label}</span>
                  <span className="qa-short">{node.short}</span>
                </button>
                {down && <i className="qa-edge qa-down" aria-hidden="true" />}
                {ascending.has(id) && <i className="qa-edge qa-up" aria-hidden="true" />}
                {(incoming.has(id) || id === 'log') && (
                  <i className="qa-edge qa-right" aria-hidden="true" />
                )}
                {id === 'deploy' && <i className="qa-edge qa-left" aria-hidden="true" />}
                {id === 'entity' && <i className="qa-edge qa-optional" aria-hidden="true" />}
                {id === 'cause' && (
                  <i className="qa-return" role="img" aria-label={queryGuide.feedback} />
                )}
              </div>
            )
          }),
        )}
      </div>
      <div className="qa-inspector">
        <div className="qa-inspector-title">
          <h3>
            <current.icon size={17} aria-hidden="true" />
            {current.label}
          </h3>
          <span>
            <MousePointerClick size={15} aria-hidden="true" />
            {queryGuide.hint}
          </span>
        </div>
        <div className="qa-reading" aria-live="polite" aria-atomic="true">
          <p>{current.detail}</p>
          <p>
            <b>{queryGuide.example}</b>
            {current.example}
          </p>
        </div>
      </div>
    </div>
  )
}

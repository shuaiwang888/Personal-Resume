import { useId, useLayoutEffect, useRef, useState } from 'react'
import { Maximize2, ZoomIn, ZoomOut } from 'lucide-react'
import {
  exampleQuestion,
  queryCaptions,
  queryCauses,
  queryLegend,
  queryNodes,
  queryWires,
  queryZones,
  wireColors,
  type QueryBox,
  type QueryNode,
} from '@/data/architecture'
import './architecture.css'

const nodeIds = Object.keys(queryNodes) as QueryNode[]
const position = ([left, top, width, height]: QueryBox) => ({ left, top, width, height })

function Wires() {
  // 缩略图和展开图会同时存在，箭头标记仅供当前 SVG 使用。
  const prefix = useId()
  return (
    <svg className="fq-wires" width="1120" height="480" viewBox="0 0 1120 480" aria-hidden="true">
      <defs>
        {Object.entries(wireColors).map(([tone, color]) => (
          <marker
            key={tone}
            id={prefix + tone}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill={color} />
          </marker>
        ))}
      </defs>
      {queryWires.map(([tone, path, dashed, arrow]) => (
        <path
          key={path}
          d={path}
          fill="none"
          stroke={wireColors[tone]}
          strokeWidth={tone === 'main' ? 1.95 : 1.22}
          strokeDasharray={dashed ? '4 4' : undefined}
          markerEnd={arrow ? 'url(#' + prefix + tone + ')' : undefined}
        />
      ))}
    </svg>
  )
}

function Legend() {
  return (
    <ul className="fq-legend" aria-label="图例">
      {Object.entries(queryLegend).map(([tone, label]) => (
        <li data-tone={tone} key={tone}>
          {label}
        </li>
      ))}
    </ul>
  )
}

type BoardProps = { selected?: QueryNode; select?: (id: QueryNode) => void }

function Board({ selected, select }: BoardProps) {
  const frame = useRef<HTMLDivElement>(null)
  const Card = select ? 'button' : 'div'
  useLayoutEffect(() => {
    const target = frame.current!
    const resize = () =>
      target.style.setProperty('--fq-scale', String(target.getBoundingClientRect().width / 1120))
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(target)
    return () => observer.disconnect()
  }, [])
  return (
    <div className="fq-frame" ref={frame} aria-hidden={!select}>
      <div className="fq-board">
        {queryZones.map(([tone, name, box]) => (
          <div key={name} className="fq-zone" data-tone={tone} style={position(box)}>
            {name}
          </div>
        ))}
        <Wires />
        {nodeIds.map((id) => {
          const node = queryNodes[id]
          return (
            <Card
              key={id}
              className="fq-node"
              data-node={id}
              data-tone={node.tone}
              style={position(node.box)}
              aria-pressed={select && selected === id}
              aria-label={node.label}
              onClick={select && (() => select(id))}
            >
              <strong>{node.label}</strong>
              {id === 'cause' ? (
                <span className="fq-causes">
                  {queryCauses.map(([reason, action], i) => (
                    <span key={reason}>
                      <b>{i + 1}.</b>
                      <span>{reason}</span> → <span>{action}</span>
                    </span>
                  ))}
                </span>
              ) : (
                <span className="fq-brief">{node.brief}</span>
              )}
            </Card>
          )
        })}
        {queryCaptions.map(([tone, label, left, top]) => (
          <span key={label} className="fq-caption" data-tone={tone} style={{ left, top }}>
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

export function ArchitecturePreview({ expand }: { expand: () => void }) {
  return (
    <>
      <div className="figure-head">
        <h4>金融查询业务逻辑架构</h4>
        <button className="text-link" onClick={expand} aria-haspopup="dialog">
          <Maximize2 size={14} />
          完整架构图
        </button>
      </div>
      <div className="fq-preview">
        <Legend />
        <Board />
        <button aria-label="放大金融查询业务逻辑架构" aria-haspopup="dialog" onClick={expand} />
      </div>
    </>
  )
}

export function QueryArchitecture() {
  const [selected, select] = useState<QueryNode>('agent')
  const [zoom, setZoom] = useState<'auto' | 'fit' | 'large'>('auto')
  const viewport = useRef<HTMLDivElement>(null)
  const current = queryNodes[selected]

  // 手机上先显示在线主线，放大后保留选中节点在视野内。
  useLayoutEffect(() => {
    const el = viewport.current!
    const center = () => {
      const active = el.querySelector<HTMLElement>('[aria-pressed="true"]')
      if (!active) return
      const bounds = active.getBoundingClientRect()
      el.scrollLeft +=
        bounds.left - el.getBoundingClientRect().left + (bounds.width - el.clientWidth) / 2
    }
    const observer = new ResizeObserver(center)
    observer.observe(el)
    observer.observe(el.firstElementChild!)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="fq-interactive">
      <div className="fq-tools">
        <Legend />
        <div role="group" aria-label="架构图缩放">
          <button
            aria-label="缩小"
            disabled={zoom === 'fit'}
            onClick={() => setZoom(zoom === 'large' ? 'auto' : 'fit')}
          >
            <ZoomOut size={17} />
          </button>
          <button onClick={() => setZoom(zoom === 'fit' ? 'auto' : 'fit')}>
            {zoom === 'fit' ? '还原' : '全图'}
          </button>
          <button
            aria-label="放大"
            disabled={zoom === 'large'}
            onClick={() => setZoom(zoom === 'fit' ? 'auto' : 'large')}
          >
            <ZoomIn size={17} />
          </button>
        </div>
      </div>
      <div
        className="fq-viewport"
        data-zoom={zoom}
        ref={viewport}
        role="region"
        aria-label="金融查询业务逻辑架构，可横向滚动"
        tabIndex={0}
      >
        <Board
          selected={selected}
          select={(id) => {
            select(id)
            if (zoom === 'fit') setZoom('auto')
          }}
        />
      </div>
      <div className="fq-inspector">
        <div className="fq-prompt">
          <b>示例问句</b>
          {exampleQuestion}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h3>{current.label}</h3>
          <p>{current.detail}</p>
          <p>
            <b>本例</b>
            {current.example}
          </p>
        </div>
        <span className="fq-hint">点击图中节点查看说明</span>
      </div>
    </div>
  )
}

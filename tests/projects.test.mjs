import assert from 'node:assert/strict'
import test from 'node:test'
import {
  projects,
  benchmarkSets,
  evaluationReports,
  indicatorReports,
  queryComparisons,
} from '../src/data/projects.ts'
import { earlierProjects, enterpriseProjects } from '../src/data/earlierProjects.ts'
import { queryNodes, queryZones, queryCauses, queryWires, wireColors } from '../src/data/architecture.ts'
import { works } from '../src/data/works.ts'
import { navLinks } from '../src/data/nav.ts'

test('项目、作品与导航锚点唯一', () => {
  const links = [...projects, ...enterpriseProjects, ...works, ...navLinks].map(({ id }) => id)
  assert.equal(new Set(links).size, links.length)
})

test('金融查询保留互动版分区、节点、六层归因和两条模型回流路径', () => {
  assert.equal(queryZones.length, 6)
  assert.equal(queryCauses.length, 6)
  assert.equal(Object.keys(queryNodes).length, 29)
  for (const {
    label,
    tone,
    box: [x, y, w, h],
    detail,
    example,
  } of Object.values(queryNodes)) {
    assert.ok(label && detail && example)
    assert.ok(
      queryZones.some(
        ([t, , [left, top, width, height]]) =>
          t === tone && x >= left && y >= top && x + w <= left + width && y + h <= top + height,
      ),
      label,
    )
  }
  assert.equal(queryWires.length, 35)
  for (const [tone] of queryWires) assert.ok(wireColors[tone])
  for (const {
    box: [x, y, w, h],
  } of [queryNodes.split, queryNodes.generate]) {
    assert.ok(
      queryWires.some(
        ([tone, path, dashed, arrow]) =>
          tone === 'feedback' && dashed && arrow && path.endsWith('V' + (y + h / 2) + ' H' + (x + w)),
      ),
    )
  }
})

test('指标运营按字段与抽检指标分别计算，保留各自的分母', () => {
  const item = projects.find((p) => p.id === 'fin-index')
  assert.deepEqual(
    item.metrics.map(([value]) => value),
    ['61,809', '539', '73,360'],
  )
  assert.deepEqual(
    indicatorReports.map((r) => [
      r.label,
      r.denominator,
      ((r.numerator / r.denominator) * 100).toFixed(2),
    ]),
    [
      ['字段实测', 73360, '75.50'],
      ['线上调用', 73360, '19.18'],
      ['需求缺口', 6151, '10.65'],
    ],
  )
  assert.equal(
    indicatorReports[1].numerator + indicatorReports[1].supplement[1],
    indicatorReports[1].denominator,
  )
})

test('同花顺、企业和早期项目均区分职责、做法和结果', () => {
  for (const item of [...projects, ...enterpriseProjects, ...earlierProjects]) {
    assert.ok(item.responsibility.trim() && item.approach.trim())
    if ('metrics' in item) {
      assert.ok(item.scope.trim() && item.metrics.length)
      for (const row of item.metrics) {
        assert.equal(row.length, 3)
        assert.ok(row.every((field) => field.trim()))
      }
      assert.ok(item.details.every(([title, body]) => title.trim() && body.trim()))
    } else {
      assert.ok(item.result.trim())
    }
  }
  assert.deepEqual(
    enterpriseProjects.map(({ id }) => id),
    ['chatbi', 'vessel'],
  )
  assert.ok(enterpriseProjects.every((item) => item.details.length >= 4))
})

test('FinQuery 展示请求量、两条链路的耗时与国内线上抽检准确率', () => {
  const { metrics } = projects.find((p) => p.id === 'finquery')
  assert.deepEqual(
    metrics.map(([value, unit]) => value + unit),
    ['2,292.48万/日', '1.31秒', '215毫秒', '75.47%'],
  )
  const domestic = evaluationReports.find((report) => report.label === '国内问财')
  const [, , latest] = domestic.rates.find(([label]) => label === '线上抽检')
  assert.equal(metrics[3][0], latest)
  const [, start, end] = domestic.rates.find(([label]) => label === '拆解模型')
  assert.deepEqual(queryComparisons[0].slice(2), [start + '%', end + '%'])
  assert.deepEqual(queryComparisons[1].slice(1), ['13 个版本', '68.54%', '87.94%'])
})

test('个人贡献、年度题库分别与各自的项目指标一致', () => {
  const { metrics } = projects.find((p) => p.id === 'benchmark')
  const totals = benchmarkSets.map(({ rows }) => rows.reduce((total, [, n]) => total + n, 0))
  assert.deepEqual(totals, [2096, 9172])
  totals.forEach((total, i) => assert.equal(metrics[i][0], total.toLocaleString('en-US')))
})

test('评测报告区分市场，并保持起始与年末两列有效的百分数', () => {
  const { metrics } = projects.find((p) => p.id === 'evals')
  evaluationReports.forEach(({ summary }, i) => assert.ok(summary.includes(metrics[i + 1][0] + ' 题')))
  assert.deepEqual(
    evaluationReports.map((report) => report.label),
    ['国内问财', '海外 Aime'],
  )
  for (const { rates } of evaluationReports) {
    for (const [, start, end] of rates) {
      for (const rate of [start, end]) {
        assert.match(rate, /^\d+\.\d{2}$/)
        assert.ok(Number(rate) <= 100)
      }
    }
  }
})

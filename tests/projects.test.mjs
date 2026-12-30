import assert from 'node:assert/strict'
import test from 'node:test'
import { projects, benchmarkSets, evaluationReports, querySteps } from '../src/data/projects.ts'
import { queryNodes } from '../src/data/architecture.ts'
import { works } from '../src/data/works.ts'
import { navLinks } from '../src/data/nav.ts'

test('项目、作品与导航锚点唯一，查询示例引用实际架构节点', () => {
  const links = [...projects, ...works, ...navLinks].map(({ id }) => id)
  assert.equal(new Set(links).size, links.length)
  for (const [, , id] of querySteps) assert.ok(queryNodes[id]?.example)
  assert.equal(Object.keys(queryNodes).length, 22)
})

test('FinQuery 展示请求量、两条链路的耗时与国内线上抽检准确率', () => {
  const { metrics } = projects.find((p) => p.id === 'finquery')
  assert.deepEqual(metrics.map(([value, unit]) => value + unit), ['2,292.48万/日', '1.31秒', '215毫秒', '75.47%'])
  const domestic = evaluationReports.find((report) => report.label === '国内问财')
  const [, , latest] = domestic.rates.find(([label]) => label === '线上抽检')
  assert.equal(metrics[3][0], latest)
})

test('个人贡献、年度题库分别与各自的项目指标一致', () => {
  const { metrics } = projects.find((p) => p.id === 'benchmark')
  const totals = benchmarkSets.map(({ rows }) => rows.reduce((total, [, n]) => total + n, 0))
  assert.deepEqual(totals, [2096, 9172])
  totals.forEach((total, i) => assert.equal(metrics[i][0], total.toLocaleString('en-US')))
})

test('评测报告区分市场，并保持起始与年末两列有效的百分数', () => {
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

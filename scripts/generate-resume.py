# /// script
# requires-python = ">=3.10"
# dependencies = ["reportlab==4.4.10"]
# ///
"""Generate the two-page A4 resume on macOS. Only the current PDF is replaced."""

import json
import re
import subprocess
from io import BytesIO
from pathlib import Path

from reportlab.graphics import renderPDF
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://github.wsllm.top/Personal-Resume/'

# Read the same public data as the site without copying contact information into source.
data = json.loads(
    subprocess.check_output(
        [
            'node',
            '--input-type=module',
            '-e',
            """
import {createServer} from 'vite'
import {projects, benchmarkSets, evaluationReports, queryComparisons, indicatorReports} from './src/data/projects.ts'
import {enterpriseProjects, earlierProjects} from './src/data/earlierProjects.ts'
import {works} from './src/data/works.ts'
const server = await createServer({configFile: false, logLevel:'error', appType:'custom',
  optimizeDeps:{noDiscovery:true},server:{middlewareMode:true,hmr:false,watch:null}})
try {
  const {profile,contactChannels,documents} = await server.ssrLoadModule('/src/data/profile.ts')
  process.stdout.write(JSON.stringify({profile,contactChannels,projects,benchmarkSets,evaluationReports,
    queryComparisons,indicatorReports,enterpriseProjects,earlierProjects,works,file:documents[0].file}))
} finally {await server.close()}
""",
        ],
        cwd=ROOT,
    )
)
profile = data['profile']
contacts = {c['id']: c['value'] for c in data['contactChannels']}
if not all(contacts.get(k) for k in ('email', 'phone')):
    raise ValueError('请在 .env.local 配置网页使用的公开联系电话和邮箱。')
jobs = profile['experiences']
projects = {p['id']: p for p in data['projects']}
work = {w['id']: w for w in data['works']}

for alias, file, index in [
    ('zh', 'STHeiti Light', 1),
    ('zhb', 'STHeiti Medium', 1),
    ('en', 'HelveticaNeue', 0),
    ('enb', 'HelveticaNeue', 1),
]:
    pdfmetrics.registerFont(TTFont(alias, f'/System/Library/Fonts/{file}.ttc', subfontIndex=index))

W, H = A4
L = 37
R = W - L
INK, BODY, QUIET = '#10243E', '#2C4058', '#4C627B'
BLUE, LINE = '#1556C2', '#CBD8E8'
product = BytesIO()
pdf = Canvas(product, pagesize=A4, pageCompression=1)
pdf.setTitle(profile['name'] + ' · ' + profile['role'])
pdf.setAuthor(profile['name'])
pdf.setCreator('Personal Resume')
pdf.setSubject(profile['field'])


# All positions in points from the top of the page. Each line is typeset separately
# to keep technical terms, numbers, punctuation and units together.
def text(x, y, value, size=10.35, color=BODY, bold=False, align='left', right=R, link=None):
    runs = []
    for i, block in enumerate(value.split('**')):
        emphasis = bold or i % 2
        for chunk in re.findall(r'[ -~]+|[^ -~]+', block):
            latin = chunk.isascii()
            face = ('en' if latin else 'zh') + ('b' if emphasis else '')
            if any(ord(c) not in pdfmetrics.getFont(face).face.charToGlyph for c in chunk):
                raise ValueError(f'缺字，检查第 {pdf.getPageNumber()} 页纵坐标 {y}')
            width = pdfmetrics.stringWidth(chunk, face, size)
            runs.append((chunk, face, width, INK if i % 2 else color, latin))
    width = sum(run[2] for run in runs)
    x -= width * {'left': 0, 'right': 1, 'center': 0.5}[align]
    if x < L - 0.2 or x + width > right + 0.2:
        raise ValueError(f'第 {pdf.getPageNumber()} 页 y={y} 行超出边界 {x + width - right:.1f} pt')
    if link:
        pdf.linkURL(link, (x, H - y - 3, x + width, H - y + size), relative=0, thickness=0)
    for chunk, face, advance, ink, latin in runs:
        pdf.setFillColor(HexColor(ink))
        pdf.setFont(face, size)
        pdf.drawString(x, H - y - (0 if latin else size * 0.035), chunk)
        x += advance
    return x


def rule(y, x=L, end=R, color=LINE, thickness=0.55):
    pdf.setStrokeColor(HexColor(color))
    pdf.setLineWidth(thickness)
    pdf.line(x, H - y, end, H - y)


def arrow(x, y):
    pdf.setStrokeColor(HexColor(BLUE))
    pdf.setLineWidth(0.95)
    pdf.lines(
        [
            (x, H - y, x + 6, H - y + 6),
            (x + 1, H - y + 6, x + 6, H - y + 6),
            (x + 6, H - y + 6, x + 6, H - y + 1),
        ]
    )


def footer(page):
    rule(799)
    text(L, 817, profile['name'] + '   /   ' + profile['role'], 8.75, QUIET)
    text(W / 2, 817, SITE.removeprefix('https://'), 9, BLUE, align='center', link=SITE)
    text(R, 817, f'0{page}   /   02', 9, QUIET, True, 'right')
    pdf.showPage()


def contact_icon(kind, x, y):
    pdf.saveState()
    pdf.translate(x, H - y)
    pdf.setStrokeColor(HexColor(BLUE))
    pdf.setLineWidth(0.85)
    if kind == 'email':
        pdf.roundRect(0, 0, 11, 8, 1)
        pdf.lines([(0, 7.4, 5.5, 3), (5.5, 3, 11, 7.4)])
    elif kind == 'phone':
        pdf.roundRect(1, -1.5, 6.6, 11, 1.3)
        pdf.line(3.3, 0.2, 5.3, 0.2)
    else:
        p = pdf.beginPath()
        p.moveTo(4.5, -1.5)
        p.curveTo(3, 0.4, 0.4, 3, 0.4, 5.5)
        p.curveTo(0.4, 11, 8.6, 11, 8.6, 5.5)
        p.curveTo(8.6, 3, 6, 0.4, 4.5, -1.5)
        pdf.drawPath(p)
        pdf.circle(4.5, 5.5, 1.35)
    pdf.restoreState()


def section(y, title):
    end = text(L, y, title, 14.2, INK, True)
    rule(y - 5, end + 12)


def heading(y, number, key, action):
    project = projects[key]
    url = SITE + '#' + key
    pdf.bookmarkHorizontalAbsolute(key, H - y + 18)
    pdf.addOutlineEntry(project['name'], key, level=1)
    text(L, y, f'{number:02d}', 11, BLUE, True)
    end = text(L + 23, y, project['name'], 12.9, INK, True, link=url)
    if key in ('finquery', 'fin-index'):
        text(end + 9, y, project['category'], 9.4, QUIET)
    text(R - 12, y, action, 9, BLUE, align='right', link=url)
    arrow(R - 7, y)
    pdf.linkURL(url, (R - 11, H - y - 3, R + 2, H - y + 10), thickness=0)
    return [v for v, _, _ in project['metrics']]


def rows(y, lines, leading=17.4):
    for i, value in enumerate(lines):
        text(L + 23, y + leading * i, value)


def period(job):
    return job['period'].replace('–', '-') + '   ·   ' + job['location']


def top_rule(y):
    rule(y, color='#93ABCC', thickness=0.8)
    rule(y, end=L + 46, color=BLUE, thickness=2.0)


def page_one():
    pdf.bookmarkPage('current')
    pdf.addOutlineEntry('同花顺 · 金融大模型项目', 'current')
    text(L, 55, profile['name'], 29, INK, True)
    text(L + 78, 54, profile['role'], 16.4, BLUE, True)
    text(L + 185, 53.5, profile['field'], 11.3, QUIET)
    x = L
    for kind, value, scheme in [
        ('city', profile['location'], ''),
        ('phone', contacts['phone'], 'tel:'),
        ('email', contacts['email'], 'mailto:'),
    ]:
        contact_icon(kind, x, 80)
        x = text(x + 16, 80, value, 10.25, BODY, right=R - 70, link=scheme + value if scheme else None) + 23
    qr = Drawing(52, 52)
    qr.add(
        QrCodeWidget(SITE, barWidth=52, barHeight=52, barBorder=1, barLevel='M', barFillColor=HexColor(INK))
    )
    renderPDF.draw(qr, pdf, R - 52, H - 73)
    text(R - 26, 85, '在线简历', 8.2, BLUE, align='center')
    pdf.linkURL(SITE, (R - 54, H - 88, R, H - 20), thickness=0)
    top_rule(99)

    job = jobs[0]
    x = text(L, 127, job['company'], 14.7, INK, True)
    text(x + 14, 126, job['role'], 10.45, QUIET)
    text(R, 126, period(job), 9.7, QUIET, align='right')
    text(L, 148, '面向国内问财和海外 Aime，负责金融查询、指标运营和技能库建设，参与金融大模型评测平台设计。')

    heading(179, 1, 'finquery', '查看交互架构图')
    rows(
        200,
        [
            '负责复杂问句拆解、跨市场指标规划和版本评测。设计 **7 类逻辑算子**，生产 **50 万余条训练语料**。',
            '逐句核对拆解树、SQL 和取数结果，把漏条件、查错标的等问题转为回归题，对比新旧模型。',
        ],
    )
    pdf.setFillColor(HexColor('#EFF5FD'))
    pdf.roundRect(L + 23, H - 284, R - L - 23, 54, 4, stroke=0, fill=1)
    for i, (value, unit, label) in enumerate(projects['finquery']['metrics']):
        cx = L + 23 + (i + 0.5) * (R - L - 23) / 4
        text(cx, 252, value + ('' if unit == '%' else ' ') + unit, 14.2, BLUE, True, 'center')
        text(cx, 271, label, 8.95, BODY, align='center')
    start, end = data['evaluationReports'][0]['rates'][0][1:]
    parts, full = data['queryComparisons']
    delta = float(end) - float(start)
    rows(
        304,
        [
            f'国内线上抽检 4,967 题，剔除产品规划问题后，准确率从 {start}% 升至 **{end}%**，提高 **{delta:.2f} 个百分点**。',
            f'端到端准确率对比    拆解模型（{parts[1]}）{parts[2]} → **{parts[3]}**，深度模型（13 版）{full[2]} → **{full[3]}**。',
        ],
    )

    rule(338)
    total, team, versions = heading(361, 2, 'benchmark', '查看题库分布')
    counts = [f'{row[1]:,}' for row in data['benchmarkSets'][0]['rows']]
    rows(
        382,
        [
            '建设金融查询、取数计算和多跳推理测试集。编写参考答案，核对筛选条件、计算中间值和推理依据。',
            '统一 4 个模型的评分口径，筛查 70,632 条评测记录，复核并修订 28 条评分或理由。',
            f'个人贡献 **{total} 条**评测记录，其中金融查询 {counts[0]} 条、取数计算 {counts[1]} 条、多跳推理取数 {counts[2]} 条。',
            f'团队全年建设 5 套测试集，共 **{team} 题**。其中金融查询覆盖 15 个领域，跟踪 **{versions} 个版本**。',
        ],
    )
    rule(451)
    tasks, domestic, overseas = heading(474, 3, 'evals', '查看分市场评测')
    rows(
        495,
        [
            '参与国内问财与海外 Aime 评测平台建设，负责取数工具评测、版本对比、人工复核和抽检工作台设计。',
            '按领域和难度筛出旧版答对、新版答错的题，回放原问、回答与工具调用，定位召回、解析或执行问题。',
            '为多轮抽检设计五项判定依据，分别检查意图、上下文、历史信息、本轮新增信息和任务完成情况。',
            f'平台覆盖 **{tasks} 个业务专项**。取数工具发版评测涵盖国内 **7 套 {domestic} 题**、海外 **6 套 {overseas} 题**。',
        ],
    )
    rule(564)
    authored, live, visits = heading(587, 4, 'skillhub', '查看技能示例')
    rows(
        608,
        [
            '将选股、基金、期货和期权查询封装为智能体可调用的技能，制定接入规范，参与会员权益验收。',
            '为每个技能定义适用问法、必填参数和返回示例，在 OpenClaw 中核对技能选择、参数传递和取数结果。',
            f'按会员等级验证总额度、单技能额度及次日重置。个人编写 **{authored} 个**金融查询技能，**{live} 个已上线**。',
            f'技能广场单日浏览量 **{visits} 万+**，访客约 3,000 人，详情转化率 **95.60%**。',
        ],
    )
    rule(677)
    configs, views, fields = heading(700, 5, 'fin-index', '查看运营看板')
    rows(
        721,
        [
            '负责需求梳理、前端开发、接口联调与发布。关联指标配置、字段实测、线上调用和抽检问句。',
            f'运营版纳入 **{configs} 条指标配置**、{views} 张标准 SQL 视图和 **{fields} 个字段**，逐字段生成 ModelSQL 实测。',
            '修正相同问句误合并的问题，按抽检记录逐条保留标注，恢复 **816 组**问句与缺失指标的关联。',
            f'核查 13 批共 123,250 条抽检问句，归并出 **{data["indicatorReports"][2]["numerator"]} 个缺失指标**，按涉及问句数确定补齐顺序。',
        ],
    )
    footer(1)


def experience(y, name, role, date, key=None):
    url = SITE + '#' + key if key else None
    edge = text(L, y, name, 11.6, INK, True, link=url)
    if key:
        arrow(edge + 5, y)
        pdf.linkURL(url, (edge, H - y - 3, edge + 13, H - y + 10), thickness=0)
        edge += 12
    stop = text(edge + 10, y, role, 9.65, QUIET)
    assert stop + 10 < R - pdfmetrics.stringWidth(date, 'en', 9.45), '经历和日期需要重新排版'
    text(R, y, date, 9.45, QUIET, align='right')


def page_two():
    pdf.bookmarkPage('experience')
    pdf.addOutlineEntry('企业项目与研发经历', 'experience')
    text(L, 48, '企业项目与研发经历', 18.5, INK, True)
    text(R, 47, profile['name'] + '    /    ' + profile['role'], 10.35, BLUE, True, 'right')
    top_rule(63)

    job = jobs[1]
    text(L, 87, job['company'], 12.4, INK, True)
    text(R, 87, period(job), 9.5, QUIET, align='right')
    text(
        L,
        107,
        job['role'] + '    ·    主导设计并参与开发三款大模型应用，负责需求调研、原型、产品架构与客户交付。',
    )

    chat, ship = data['enterpriseProjects']
    drone, knowledge, _ = data['earlierProjects']
    experience(136, chat['name'], chat['role'], chat['period'], chat['id'])
    text(L, 156, '统一指标、维度和业务算子的定义。模型把自然语言转为指标查询语言（MQL），平台再生成 SQL。')
    text(
        L, 173, '支持从汇总图表追问到产品明细，统一报表口径。问答准确率**超过 96%**，已交付中石油、中国广电。'
    )

    experience(201, ship['name'], ship['role'], ship['period'], ship['id'])
    text(L, 221, '融合 AIS 航迹、目的地、风速与海流，用 Transformer 预测航线，按海况调整偏航预警阈值。')
    text(
        L,
        238,
        '预警准确率 **96.5%**，预测误差**小于 2 海里**。推动 SaaS 订阅和 API 授权，促成与东南亚两家航运公司合作。',
    )

    experience(266, knowledge['title'], knowledge['role'], knowledge['period'].replace('–', '-'))
    text(L, 286, '设计知识库、专有词库与分级权限，结合关键词和向量检索生成有依据的回答。')
    text(L, 303, '知识问答准确率**超过 93%**，高并发查询响应时间控制在 **3 秒内**。')

    section(338, '实习与科研经历')
    for i, job in enumerate(jobs[2:]):
        y = 364 + i * 46
        experience(y, job['company'], job['role'], period(job))
        text(
            L,
            y + 18,
            job['bullets'][0]
            if not i
            else '开发快手商城与核销平台的商品、活动和库存缓存，参与混合压力测试。活动期间系统处理 **4 万余单**。',
        )
    experience(456, drone['title'], drone['role'], drone['period'])
    text(
        L,
        474,
        '参与巡检任务设计与轨迹规划，融合视觉、雷达与点云地图。团队申请 **4 项发明专利**，发表 **7 篇 SCI 论文**。',
    )

    pdf.bookmarkHorizontalAbsolute('works', H - 490)
    pdf.addOutlineEntry('个人作品', 'works')
    section(509, '个人作品')
    summaries = {
        'fin-workbuddy': (
            '在 Mac 上整合行情、自选股、策略回测和研究笔记等 16 个功能入口。',
            '保留图表画线、数据来源和筛选条件，用后续行情验证选定的策略参数。',
        ),
        'quant-backtest': (
            '支持单股、指数与股票池回测，内置 9 套策略，单批最多回测 100 只股票。',
            '用热力图比较不同参数下的夏普比率和卡玛比率。',
        ),
        'findatapilot': (
            '将研究问题拆成取数任务，显示执行进度、查询时间和引用来源。',
            '每次回答最多生成 3 张可切换的对比图，支持导出 Markdown 研究记录。',
        ),
        'fin-evalops': (
            '用 65 个金融问句和 13 类评测技能对比多个模型的表现。',
            '从评分趋势追查单条回答的扣分依据，复核模型之间的判分分歧。',
        ),
        'ai-chatbot': (
            '解析 PDF、Word、图片等 7 类资料，结合混合检索和重排支持多轮问答。',
            '点击回答中的引用可定位到原文及对应页码。',
        ),
    }
    if set(summaries) != set(work):
        raise ValueError('请根据网页作品列表更新 PDF 的作品摘要。')
    for i, (key, item) in enumerate(work.items()):
        y = 535 + 39 * i
        url = item.get('url') or SITE + '#' + key
        end = text(L, y, item['title'], 10.65, BLUE, True, link=url, right=L + 101)
        arrow(end + 5, y)
        pdf.linkURL(url, (end, H - y - 2, end + 14, H - y + 10), thickness=0)
        for j, content in enumerate(summaries[key]):
            text(L + 115, y + 15.6 * j, content, 10.1)

    section(739, '教育背景')
    for i, school in enumerate(profile['education']):
        y = 763 + 19 * i
        text(L, y, school['school'], 10.55, INK, True)
        text(L + 115, y, school['major'] + '   ·   ' + school['degree'], 10.35)
        text(R, y, school['period'], 9.55, QUIET, align='right')
    footer(2)


if __name__ == '__main__':
    page_one()
    page_two()
    pdf.save()
    (ROOT / 'public' / 'documents' / data['file']).write_bytes(product.getvalue())

# 王帅 · AI 产品经理

个人简历与作品集，聚焦金融大模型与企业智能。网页是 React 19、TypeScript 6 和 Vite 8 构建的单页应用，使用原生 CSS、Lucide 图标和浏览器自带的对话框。支持手机、平板、桌面与深浅色切换。

[访问线上简历](https://github.wsllm.top/Personal-Resume/)

## 本地开发

使用 Node.js 22.18 或更新版本。项目测试直接读取 TypeScript 数据文件。

```sh
npm ci
npm run dev
```

开发地址为 http://localhost:5173/ 。本地不需要统计服务。需要联系方式时，参考 [.env.example](.env.example) 在本机创建 `.env.local`。

| 变量 | 用途 |
| --- | --- |
| `VITE_PUBLIC_EMAIL`、`VITE_PUBLIC_PHONE` | 分别控制邮箱和电话，未配置的渠道会隐藏 |
| `VITE_API_BASE` | 事件服务地址，留空即关闭统计。更换域名时同步检查 `index.html` 中的 `connect-src` |
| `VITE_BASE` | Vite 进程的站点子路径，默认 `/`。GitHub Pages 工作流注入 `/Personal-Resume/` |

只有可公开的信息适合放入网页。构建时注入的联系方式会出现在页面和 JavaScript 中，PDF 里的文字也能直接下载。发布前请核对项目指标、图片与两份 PDF 的公开范围。

## 页面与内容维护

[App.tsx](src/App.tsx) 负责页面组装、首次锚点定位和曝光统计。简历内容集中在 [src/data](src/data)。改动个人介绍、工作经历或项目数字时，先修改对应数据文件。

| 数据入口 | 页面用途 |
| --- | --- |
| [profile.ts](src/data/profile.ts) | 首屏、工作与教育经历、个人优势、联系方式与 PDF 下载 |
| [projects.ts](src/data/projects.ts) | 同花顺 5 个项目的职责、做法、指标、评测、技能示例和指标运营统计 |
| [architecture.ts](src/data/architecture.ts) | FinQuery 互动版的分区、节点、连线、六层归因和示例问句 |
| [earlierProjects.ts](src/data/earlierProjects.ts) | 2 个企业项目的卡片与案例详情，3 个可展开的早期项目 |
| [works.ts](src/data/works.ts) | 5 个个人作品、筛选类别、负责内容、做法、交付成果和外链 |
| [nav.ts](src/data/nav.ts) | 导航顺序与锚点 |

- **在岗项目**支持鼠标、触屏和键盘操作。使用左右方向键切换，Home 和 End 跳到首项和末项。可直接分享 `#finquery`、`#benchmark`、`#evals`、`#skillhub`、`#fin-index`。
- **企业案例**可通过 `#chatbi` 和 `#vessel` 直达。卡片常驻展示职责、做法与指标，详情用具体业务问题说明从设计到交付的过程。
- **金融查询**的缩略图与完整架构共用 [QueryArchitecture.tsx](src/components/projects/QueryArchitecture.tsx)。沿用年度合并版总览的 1120 × 480 画布。点击缩略图可放大，手机上可左右滑动，点击任一节点可查看对应环节的示例。
- **问财指标运营平台**的字段实测和周调用覆盖率使用运营版字段清单，缺失率按抽检中涉及的指标去重计算。网页只展示汇总信息，不包含内部网址或原始问句。
- **统计口径**要保留个人贡献、团队年度建设与单次实际参测的区别。不同市场的线上抽检、基准答案和模型专项分别列示。更换年度数据时，同步更新口径、日期和 [数据测试](tests/projects.test.mjs)。
- **个人作品**可按类别筛选。打开详情后用方向键切换作品，放大截图时方向键平移图片，Esc 关闭。保留现有 PDF 指向的 `#fin-workbuddy` 锚点。
- **主题**和公共布局在 [index.css](src/index.css)，项目、架构和作品样式与各自组件同目录。浏览器仅在本地保存主题偏好。
- **资源**使用 `import.meta.env.BASE_URL` 定位。首屏插画为 `public/landscape.webp`。更换 `assets/avatar.jpg` 或 `public/screenshots/<作品 id>.webp` 后，运行 `npm run optimize:images` 生成头像和 `-card.webp` 缩略图，将变更一起提交。构建不会重写图片。
- **简历下载**首屏和页尾共用 `public/documents/resume.pdf`，构建时根据文件内容生成下载地址的版本号。2025 年存档 `resume-20250709.pdf` 单独保留。

### 更新两页 A4 简历

在 macOS 上安装网页依赖并配置 `.env.local` 中的公开电话、邮箱后，运行 `uv run scripts/generate-resume.py`。脚本使用系统字体 STHeiti 和 Helvetica Neue，读取网页的公司、项目名、主要指标、作品和链接。精简版正文与版式在 [generate-resume.py](scripts/generate-resume.py) 中维护。更新前请核对正文涉及的样本数量和时间范围。脚本会检查缺字与行宽，生成后请复核两页的打印效果，再提交当前 PDF。常规网页构建不需要 Python。

## 访问统计

前端通过 [api.ts](src/lib/api.ts) 将事件发送至独立的 Personal-Resume-Analytics 服务。只向事件传递标签、区块 ID、项目 ID 或公开的作品地址。联系渠道的点击只带渠道名。

| 事件 | 规则 |
| --- | --- |
| `app_loaded` | 页面首次挂载 |
| `section_impression` | 可见高度达到区块高度与视口高度中较小值的 50% 时上报，每次页面加载每个区块最多一次 |
| `cta_click` | 切换案例、打开详情或架构、访问作品、下载 PDF、使用联系链接 |
| `outbound_link` | 访问问财官方技能库 |

在 [observeSection.ts](src/hooks/observeSection.ts) 中，IntersectionObserver 负责判定可见比例，ResizeObserver 和窗口尺寸事件负责重算阈值。手机旋转、切换项目或筛选作品导致区块高度变化时也会生效。已上报区块会停止观察。

## 验证和发布

```sh
npm test
npm run build
npm run preview
```

测试覆盖长短区块曝光、动态尺寸、重复上报、图像解码、项目锚点和指标口径。构建先运行 TypeScript 检查，再生成 `dist/`。本地预览默认地址为 http://localhost:4173/ 。

模拟 Pages 子路径时，构建与预览需传入相同的路径。

```sh
VITE_BASE=/Personal-Resume/ npm run build
VITE_BASE=/Personal-Resume/ npm run preview
```

[部署工作流](.github/workflows/deploy.yml) 在推送至 main 或手动触发时执行安装、测试和构建，并将静态产物发布到 gh-pages 分支。联系方式和统计地址来自同名仓库 Secrets。

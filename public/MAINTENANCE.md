# 工业4.0 全栈工程记事本 // 维护与 AI 协作手册 (MAINTENANCE.md)

> 本手册详细阐述如何通过 AI 编程智能体（Cursor, Windsurf, Claude Code, Cline, Roo Code, Aider, Copilot 等）对本项目进行高效、低风险的日常维护，包括 **UI 精准调整与常见 CSS 选择器建议**、**系统化 Bug 排查修复流程** 以及 **新增数据条目（手记、术语、导航等）的标准模板与数据契约**。

---

## 目录
1. [项目架构与技术栈全览](#1-项目架构与技术栈全览)
2. [UI 调整与常见 CSS 选择器对照表](#2-ui-调整与常见-css-选择器对照表)
3. [Bug 诊断与系统化修复流程](#3-bug-诊断与系统化修复流程)
4. [新增数据条目标准规范与模板](#4-新增数据条目标准规范与模板)
   - [4.1 新增技术手记文章 (Articles)](#41-新增技术手记文章-articles)
   - [4.2 新增核心通识术语 (Terminology Guide)](#42-新增核心通识术语-terminology-guide)
   - [4.3 同步更新 AI 知识图谱 (server.ts)](#43-同步更新-ai-知识图谱-serverts)
   - [4.4 新增工控导航与开源资源 (Navigation)](#44-新增工控导航与开源资源-navigation)
5. [常用本地 Agent 提示词 (Prompt) 模板库](#5-常用本地-agent-提示词-prompt-模板库)

---

## 1. 项目架构与技术栈全览

```
├── public/                     # 静态资源与运维文档
│   └── MAINTENANCE.md          # 📍 本手册
├── src/
│   ├── components/             # 功能视图与交互组件
│   │   ├── Navbar.tsx          # 顶部全局导航栏
│   │   ├── HomeOverview.tsx    # 首页分类全景与核心入口矩阵
│   │   ├── AiAssistantBubble.tsx # 侧边悬浮 AI 对话与检索助手
│   │   ├── TerminologyGuide.tsx# 5步递进工业4.0通识工作台
│   │   ├── ArticlesArchiveHub.tsx # 技术手记独立归档与多维检索
│   │   ├── ArticleModal.tsx    # 手记全屏深度阅读器与代码块
│   │   ├── PlcOpennessHub.tsx  # PLC & Openness 自动化实操
│   │   ├── ScadaPipelineDemo.tsx # SCADA 实时链路与三级闭环
│   │   ├── DigitalTwinHub.tsx  # 物理机理数字孪生与辨析
│   │   ├── ErpCloudHub.tsx     # ERP / MES / ISA-95 协同
│   │   ├── MesAiInsights.tsx   # MES 质量追溯与图纸 RAG
│   │   ├── EmbeddedHardwareHub.tsx # 自研隔离硬件板卡全案
│   │   ├── NavigationDirectory.tsx # 工控协议与开源资源导航
│   │   └── IntelligenceHub.tsx # 资讯集散地与 LLM 图谱
│   ├── data/
│   │   ├── initialData.ts      # 技术手记全量数据源 (Article[])
│   │   └── terminologyData.ts  # 工业4.0通识术语数据源 (GuidedTerm[])
│   ├── types.ts                # TypeScript 类型与接口契约
│   ├── App.tsx                 # 主应用入口与全局状态分发
│   └── index.css               # Tailwind CSS v4 样式入口
├── server.ts                   # Express.js + Gemini 3.7 Flash 全栈服务端
├── AGENTS.md                   # 根目录 Agent 协作规范
├── package.json                # 依赖包与构建脚本
└── vite.config.ts              # Vite 打包配置
```

---

## 2. UI 调整与常见 CSS 选择器对照表

本项目采用 **Tailwind CSS (v4)** 工具类开发，并为关键交互容器注入了语义化 `id` 属性，便于本地 Agent 或自动化测试脚本精准定位元素。

### 2.1 核心组件与 CSS/ID 选择器速查

| 功能组件 | 关键选择器 (ID / Class) | 文件位置 | 常见调整场景 |
| :--- | :--- | :--- | :--- |
| **顶部导航栏** | `#global-navbar` / `nav` | `src/components/Navbar.tsx` | 调整 Logo 间距、切换深浅色模式按钮、角色筛选器切换 |
| **角色切换按钮** | `#role-toggle-all`, `#role-toggle-business`, `#role-toggle-engineer` | `src/components/Navbar.tsx` | 修改受众（决策层 / 工程师）标签样式与激活高亮颜色 |
| **首页分类筛选 Tab** | `#domain-group-tab-*` (如 `#domain-group-tab-all`) | `src/components/HomeOverview.tsx` | 增减首页架构大类、调整选项卡圆角与背景间距 |
| **术语引导卡片 (首张)** | `#nav-card-terminology` | `src/components/HomeOverview.tsx` | 修改通识科普第一站的高亮描边、动效与标题排版 |
| **手记归档卡片 (第二张)**| `#nav-card-articles_archive` | `src/components/HomeOverview.tsx` | 调整技术手记入口卡片的统计指标徽标与三维价值标签 |
| **侧边 AI 悬浮泡泡** | `#ai-assistant-bubble-trigger` | `src/components/AiAssistantBubble.tsx` | 调整悬浮球右下角偏移距离 (`bottom-5 right-5`)、脉冲动效 |
| **AI 问答输入框** | `#ai-assistant-input` | `src/components/AiAssistantBubble.tsx` | 调整输入框内边距、字体大小与暗黑模式边框色 |
| **AI 发送按钮** | `#ai-assistant-send-btn` | `src/components/AiAssistantBubble.tsx` | 修改发送图标色彩或添加快捷键提示 |
| **手记阅读弹窗** | `#article-detail-modal` | `src/components/ArticleModal.tsx` | 调整 Markdown 排版宽度 (`max-w-4xl`)、代码高亮背景 |
| **三维价值标签容器** | `.value-triad-badge-group` / `.value-triad-pill` | `ArticlesArchiveHub.tsx` & `ArticleModal.tsx` | 调整视觉美观度、效率提升、质量规范三维卡片的配色方案 |
| **术语 5 步递进工作台** | `#terminology-stepper-container` | `src/components/TerminologyGuide.tsx` | 调整 1~5 步阶段指示条样式、折叠面板与技能树气泡 |

### 2.2 UI 调整最佳实践准则

1. **响应式必须保留 `sm:`, `md:`, `lg:` 断点**：
   - 移动端默认单列 (`grid-cols-1`)，平板端双列 (`md:grid-cols-2`)，宽屏三列 (`lg:grid-cols-3` 或 `xl:grid-cols-4`)。
   - 触摸热区最小保持 `44px` 高度。
2. **双语适配原则**：
   - 文本类内容优先使用三元表达式：`{isZh ? '中文说明' : 'English Description'}`。
   - 容器宽度切勿写死固定像素宽度（如 `w-[80px]`），避免英文单词溢出换行，推荐使用 `whitespace-nowrap` 或弹性伸缩 `flex-1`。
3. **深浅色主题兼容 (`dark:`)**：
   - 背景色：浅色 `bg-white` / `bg-zinc-50`，深色 `dark:bg-zinc-900` / `dark:bg-zinc-950`。
   - 边框色：浅色 `border-zinc-200`，深色 `dark:border-zinc-800`。
   - 文字色：浅色 `text-zinc-900`（正文 `text-zinc-600`），深色 `dark:text-zinc-100`（正文 `dark:text-zinc-400`）。
4. **图标规范**：
   - 严禁手写或复制 `<svg>`，所有图标一律从 `lucide-react` 导入（如 `import { Cpu, Layers } from 'lucide-react'`）。

---

## 3. Bug 诊断与系统化修复流程

当遇到报错或需要修复功能缺陷时，请指导 AI Agent 遵循以下 4 步修复法：

```mermaid
graph TD
    A[1. 运行类型检查 npm run lint] --> B{是否存在类型报错?}
    B -- 是 --> C[修复 types.ts 或组件 Prop 契约]
    B -- 否 --> D[2. 检查控制台网络请求 /api/*]
    D --> E{API 请求异常?}
    E -- 是 --> F[检查 server.ts 路由与 Gemini API 秘钥]
    E -- 否 --> G[3. 检查组件状态与闭包依赖]
    G --> H[4. 生产打包验证 npm run build]
```

### 3.1 常见 Bug 快速自愈方案

- **Bug 1：`Uncaught TypeError: Cannot read properties of undefined (reading 'visualAesthetics')`**
  - **原因**：新增的某些手记缺少 `valueTriad` 三维价值字段。
  - **修复**：检查 `src/data/initialData.ts` 中对应的 `Article` 对象，补充完整的 `valueTriad` 属性对象。
- **Bug 2：AI 对话助手提示 `Server returned 500` 或始终走本地兜底**
  - **原因**：本地未配置 `GEMINI_API_KEY` 或 API Key 配额受限。
  - **排查**：在 `.env` 中确认 `GEMINI_API_KEY=AIzaSy...` 是否存在；`server.ts` 会自动捕获异常并无缝回退至本地语义匹配引擎，保证 UI 不会崩溃。
- **Bug 3：构建打包失败 `esbuild: command not found` 或编译报错**
  - **修复**：运行 `npm install` 确保 `esbuild` 与 `tsx` 安装完整，然后执行 `npm run build`。

---

## 4. 新增数据条目标准规范与模板

### 4.1 新增技术手记文章 (Articles)
打开 `src/data/initialData.ts`，在 `INITIAL_ARTICLES` 数组中添加新的文章对象。

```typescript
// 模板：添加新文章至 src/data/initialData.ts
{
  id: 'plc-3', // 唯一ID，命名规则：[领域分类]-[序号]
  title: '基于 PROFINET IRT 的多轴伺服同步与时钟抖动纳秒级测试',
  titleEn: 'Multi-Axis Servo Sync via PROFINET IRT & Nanosecond Jitter Testing',
  category: 'plc', // 可选: 'plc' | 'scada' | 'digital_twin' | 'erp_cloud' | 'mes' | 'embedded'
  tags: ['PROFINET-IRT', '伺服同步', '时钟抖动', 'Wireshark分析', '实时以太网'],
  summary: '详述在 100μs 发送周期下，如何通过硬件捕获示波器测量 PLC 抖动，并排查拓扑阻抗不匹配。',
  summaryEn: 'Covers 100μs PROFINET IRT jitter measurements using hardware oscilloscopes.',
  content: `## 1. 工程背景与挑战\n\n在高速包装机多轴凸轮同步场景中...\n\n\`\`\`scl\n// SCL 同步控制代码\n"Axis_Master".Sync := TRUE;\n\`\`\``,
  date: '2026-08-26',
  readTime: '12 min',
  author: 'Lee',
  isFeatured: true,
  // 必须包含三维价值体系定义
  valueTriad: {
    visualAesthetics: '示波器波形与网络拓扑时序图毫秒级对齐，多轴跟随曲线实时可视化',
    efficiencyGains: '总线级抖动排查时间由传统 3 天缩短至 2 小时，一次通过率提升 80%',
    standardsCompliance: '严格遵循 IEC 61784-2 PROFINET Class C 同步实时规范与抗干扰接地标准'
  }
}
```

### 4.2 新增核心通识术语 (Terminology Guide)
打开 `src/data/terminologyData.ts`，在 `GUIDED_TERMS` 数组中添加新的术语对象，严格遵守 **5 步通识模型**：

```typescript
// 模板：添加新术语至 src/data/terminologyData.ts
{
  id: 'term-tsn-network',
  name: 'TSN (时间敏感网络)',
  nameEn: 'Time-Sensitive Networking (IEEE 802.1Q)',
  category: 'ot_control',
  briefZh: '在标准以太网物理层上实现微秒级确定性时延与音视频/工控流量共网传输。',
  briefEn: 'Deterministic low-latency Ethernet bridging standard for mixed-traffic convergence.',
  iconName: 'Network', // 对应的 Lucide 图标名称
  
  // 步骤 1: 通俗生活比喻
  metaphor: {
    titleZh: '生活比喻：救护车专用的“绿波带潮汐车道”',
    titleEn: 'Metaphor: Dedicated Green-Wave Lane for Ambulances',
    descriptionZh: '就像在早高峰拥堵的城市主干道上，给救护车（实时控制数据包）开辟了一条红绿灯全部放行的专用车道，普通私家车（普通办公视频数据）绝不会堵住救护车。',
    descriptionEn: 'Like reserving a dedicated express lane on congested highways where emergency packets always get absolute priority.'
  },
  
  // 步骤 2: 运营痛点与落地收益
  businessPainsAndGains: {
    painsZh: ['传统现场总线各家私有不互通，线缆繁杂', 'IT与OT两张网物理隔离，交换机硬件成本高'],
    painsEn: ['Proprietary fieldbus silos causing cable clutter', 'High costs of maintaining dual isolated IT/OT networks'],
    gainsZh: ['一网到底：视频监控、ERP数据与PLC实时控制跑在同一根光纤上', '纳秒级时钟同步，大幅降低线缆敷设成本'],
    gainsEn: ['Single unified cable infrastructure', 'Nanosecond clock sync with lower total cost of ownership']
  },
  
  // 步骤 3: 落地实施工序流程
  implementationSteps: [
    { step: 1, titleZh: '网络拓扑勘测与流量规划', titleEn: 'Traffic Planning & Topology Survey', descZh: '区分周期性循环流量与突发异步流量。', descEn: 'Classify cyclic streams vs asynchronous best-effort traffic.' },
    { step: 2, titleZh: '部署支持 IEEE 802.1AS 的 TSN 交换机', titleEn: 'Deploy TSN Bridges', descZh: '完成时钟主从源选举与纳秒同步。', descEn: 'Configure grandmaster clock and synchronization.' }
  ],
  
  // 步骤 4: 必备前置知识技能树
  requiredSkills: [
    { name: 'IEEE 802.1Qbv / 802.1AS 协议栈', level: 'Core', domain: 'IT-OT Network' },
    { name: 'Wireshark 工控报文抓包分析', level: 'Essential', domain: 'OT Engineering' }
  ],
  
  // 步骤 5: 三维价值量化体现
  valueTriad: {
    visualAesthetics: '统一拓扑结构图，告别杂乱的异构现场总线线缆',
    efficiencyGains: '跨系统数据吞吐量提升 300%，布线与维护工时降低 50%',
    standardsCompliance: '符合 IEEE 国际开放网络演进标准，彻底破除厂商技术锁定'
  }
}
```

### 4.3 同步更新 AI 知识图谱 (server.ts)
新增文章或术语后，打开 `server.ts`，在 `SITE_KNOWLEDGE_SUMMARY` 字符串中追加一两行摘要，并在 `checkMatchingResources` 函数中添加关键词匹配规则，这样全站侧边 AI 助手就能立即精准索引到新内容。

### 4.4 新增工控导航与开源资源 (Navigation)
打开 `src/data/initialData.ts`，在 `INITIAL_NAV_CATEGORIES` 中找到对应的类目（如 `ot_hardware`、`protocols_libs`、`cloud_iot`），在 `items` 列表中直接追加条目即可。

---

## 5. 常用本地 Agent 提示词 (Prompt) 模板库

复制以下提示词给您的本地 AI 编程 Agent，即可实现精准高效的自动化运维：

### 🎯 模板 A：让 AI 新增一篇技术手记
> “请阅读 `public/MAINTENANCE.md` 的规范，在 `src/data/initialData.ts` 中新增一篇关于【西门子 S7-1500R 冗余 PLC 双机热备心跳与无扰切换】的实战手记。必须包含完整代码片段与三维价值（visualAesthetics, efficiencyGains, standardsCompliance），并在 `server.ts` 知识库中同步追加索引条目。完成后运行 `npm run lint` 验证类型安全。”

### 🎯 模板 B：让 AI 调整界面样式与动效
> “请检查 `src/components/HomeOverview.tsx`。我想将第一张【工业4.0核心通识引导】卡片的渐变背景调整得更具工业科技感，在深色模式下强化蓝色呼吸光效，并保证在手机端（`sm:` 断点）内边距为 `p-4`，桌面端为 `p-6`。请使用 Tailwind 类名实现。”

### 🎯 模板 C：让 AI 排查修复 Bug
> “当前页面在点击某个分类标签时报错或无响应，请按照 `public/MAINTENANCE.md` 中的 4 步诊断流程：1. 先运行 `npm run lint`；2. 检查对应组件中的 `onClick` 事件处理函数与 TypeScript 类型；3. 确认没有直接变异 state 并修复该问题。”

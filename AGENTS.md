# AGENTS.md - 本地 AI Agent 协作与工程维护指南

> 本指南专为各类本地/云端 AI 编程智能体（如 Cursor, Windsurf, Claude Code, Cline, Roo Code, Aider, Copilot 等）编写。当你在本地 IDE 中打开本项目时，AI Agent 可直接读取此文件以快速理解架构、遵守规范并高效执行日常运维。

---

## 1. 项目核心技术栈与架构全景

- **前端架构**: React 18 + TypeScript + Vite + Tailwind CSS (v4)
- **动效库**: `motion` (即 `motion/react`)
- **图标库**: `lucide-react`（禁止手写 SVG，全部从 `lucide-react` 命名导入）
- **服务端架构**: Express.js + `@google/genai` (Gemini 3.7 Flash) 全栈代理
- **单体打包模式**: `esbuild` 将 `server.ts` 编译打包为 `dist/server.cjs`

---

## 2. 常用开发与构建命令

```bash
# 安装依赖
npm install

# 启动开发服务器 (监听 0.0.0.0:3000)
npm run dev

# 类型检查与语法校验
npm run lint

# 生产环境编译构建 (生成 dist/ 静态资源及 dist/server.cjs)
npm run build

# 生产环境启动
npm start
```

---

## 3. 日常维护四大常见场景与操作指引

### 场景 A：添加 / 更新技术手记文章 (Articles)
- **核心数据文件**: `src/data/initialData.ts`
- **数据结构**: `Article` 接口（定义于 `src/types.ts`）
- **三维价值体系要求**：每篇新手记必须包含完整的三维价值量化说明：
  ```typescript
  valueTriad: {
    visualAesthetics: "视觉美观与直观呈现 (如 SCADA 扁平化状态渲染、SCL 统一行距规范)",
    efficiencyGains: "效率飞跃与自动化提速 (如 批量代码生成提升 90%、虚拟调试缩短 60% 现场周期)",
    standardsCompliance: "管理规范与质量防错 (如 Git-Ops 行级审查、IEC 62443 网络分区隔离)"
  }
  ```
- **同步更新**: 在 `server.ts` 中的 `SITE_KNOWLEDGE_SUMMARY` 追加简要索引，以便 AI 检索助手能够实时命中新收录的手记。

---

### 场景 B：添加 / 修改工业4.0 核心术语 (Terminology Guide)
- **核心数据文件**: `src/data/terminologyData.ts`
- **数据结构**: `GuidedTerm` 接口
- **5步递进通识模型**：
  1. `metaphor`: 通俗生活比喻（让非工控人员秒懂）
  2. `businessPainsAndGains`: 运营痛点与落地收益
  3. `implementationSteps`: 落地实施 4~5 步工序流程
  4. `requiredSkills`: 必备前置知识技能树（OT-IT 跨界）
  5. `valueTriad`: 三维价值量化体现

---

### 场景 C：UI 视觉与组件布局调整
- **组件目录**: `src/components/`
- **布局规范**:
  - 核心入口导航：`HomeOverview.tsx`（第一张卡片固定为术语通识引导，第二张为手记归档）
  - AI 悬浮检索助手：`AiAssistantBubble.tsx`
  - 术语引导工作台：`TerminologyGuide.tsx`
  - 手记归档与检索：`ArticlesArchiveHub.tsx`
  - 各技术专区：`PlcOpennessHub.tsx`, `ScadaPipelineDemo.tsx`, `DigitalTwinHub.tsx`, `ErpCloudHub.tsx`, `MesAiInsights.tsx`, `EmbeddedHardwareHub.tsx`, `FutureLab.tsx`
- **样式规范**: 纯 Tailwind CSS 类名，适配深色/浅色模式 (`dark:`)，支持中英文双语 (`isZh ? ... : ...`)。

---

### 场景 D：BUG 修复与依赖升级
1. 修改前必须先运行 `npm run lint` 验证类型安全。
2. 涉及服务端接口修改时，统一在 `server.ts` 中维护 `/api/*` 路由。
3. 保证所有 API Key（如 `GEMINI_API_KEY`）只在 `server.ts` 服务端读取，严禁在客户端代码中泄露。

---

## 4. 环境变量配置 (.env)

```env
# Google Gemini API 密钥（用于驱动侧边 AI 检索对话助手）
GEMINI_API_KEY=your_gemini_api_key_here
```

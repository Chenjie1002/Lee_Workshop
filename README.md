# Lee的工坊 // 工业4.0 全栈工程记事本

> 专为工业自动化工程师、智能制造系统架构师与 OT-IT 跨界开发者打造的现代化技术手记与实战演示平台。

---

## 🌟 核心模块

1. **💡 工业4.0 核心通识与术语引导**（5步递进通识体系：通俗比喻、痛点收益、落地路径、技能清单、三维价值）
2. **📚 精选工程手记独立归档**（注入视觉美观、效率飞跃、规范质量三维价值体系）
3. **🤖 侧边 AI 智能检索助手**（接入 Gemini 3.7 Flash，支持模糊相关度评估与 Issue 工单提交闭环）
4. **⚙️ PLC & Openness 自动化实操**（C# SCL 批量生成、SimaticML XML Git-Ops 对比）
5. **📈 SCADA 实时链路与三级联动**（OPC UA 毫秒级采集、InfluxDB 时序存储与波形图）
6. **🌐 物理机理数字孪生与辨析**（SIMIT / NX MCD 虚拟调试 vs 商业 3D 概念辨析）
7. **☁️ ERP 工业云与 ISA-95 协同**（SAP/用友工单反冲、IEC 62443 DMZ 隔离防御）
8. **🏭 MES 制造执行与工业大模型**（数字出生证明质量追溯、电气图纸 RAG 排障）
9. **🔌 嵌入式硬件工坊**（自研 8 通道热电偶 2500V 磁隔离板卡全案）

---

## 🚀 本地快速启动

```bash
# 1. 克隆代码或下载 ZIP 后进入项目目录
cd industrial-iot-notebook

# 2. 安装依赖
npm install

# 3. 配置环境变量 (可选，若配置则开启 Gemini 3.7 Flash 实时检索)
cp .env.example .env
# 在 .env 中填入 GEMINI_API_KEY=your_key

# 4. 启动本地开发服务
npm run dev

# 浏览器访问 http://localhost:3000
```

---

## 🛠️ 后续维护与部署指南

### 1. 部署方式

- **方式 A：一键部署到 Cloud Run / Google Cloud**：在 AI Studio 顶部直接点击 `Deploy`。
- **方式 B：导出 GitHub 部署到 Vercel / Railway / Docker / 本地服务器**：
  - 点击 AI Studio 右上角 `Export to GitHub` 或 `Download ZIP`。
  - 构建镜像：
    ```bash
    npm run build
    npm start
    ```

### 2. 交给本地 AI Agent（Cursor / Claude Code / Windsurf）维护
项目根目录下已自动内置 **`AGENTS.md`** 规则指引。本地 Agent 会自动读取该文件，即可直接下达类似以下自然语言指令：
- *“在 PLC 专区新增一篇关于西门子 S7-1500R 冗余控制器的心跳检测手记，并补充三维价值”*
- *“在术语引导中新增‘TSN 时间敏感网络’概念，按照 5 步递进模型生成”*
- *“调整首页深色模式下的对比度与间距”*

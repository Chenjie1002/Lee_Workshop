import { 
  Article, 
  PlcCommit, 
  PlcBlock, 
  HardwareProject, 
  FutureCard, 
  InfoClip, 
  NavBookmark, 
  DigitalTwinComparisonItem, 
  ErpMesFlowStep 
} from '../types';

export const INITIAL_ARTICLES: Article[] = [
  // 1. Office & Daily AI Productivity Hacks
  {
    id: 'prod-ai-1',
    title: 'Excel 表格一键转高颜值 HTML 交互式报告：利用 AI 提示词与响应式模板',
    titleEn: 'Convert Excel Sheets to Sleek Interactive HTML Web Reports via AI',
    category: 'productivity_ai',
    categoryEn: 'Office AI & Productivity',
    tags: ['Excel提效', 'HTML报表', 'AI提示词', '数据可视化', '办公自动化'],
    tagsEn: ['Excel-Hacks', 'HTML-Report', 'AI-Prompt', 'DataViz', 'Productivity'],
    date: '2025-06-10',
    readTime: '4 min',
    readTimeEn: '4 min read',
    author: 'Lee',
    authorEn: 'Lee',
    starred: true,
    cover: {
      src: '/images/article-covers/prod-ai-1.webp',
      altZh: '电子表格数据转为响应式报告卡片的编辑工作台',
      altEn: 'An editorial workspace turning spreadsheet data into responsive report cards'
    },
    valueOutcomes: {
      visualAesthetic: '告别死板黑白表格，自动生成卡片流、高亮 badge 与自适应移动端排版',
      visualAestheticEn: 'Replaces raw boring spreadsheets with responsive cards, badges and sleek dark/light layout',
      efficiencyGain: '日常周报与项目统计整理从 2 小时缩短至 3 分钟一键导出',
      efficiencyGainEn: 'Reduces weekly reporting collation from 2 hours to 3 minutes one-click generation',
      managementRigor: '规范数据字段校验与状态分类，避免手动格式不一致引发统计歧义',
      managementRigorEn: 'Standardizes taxonomy and status badges to eliminate manual formatting discrepancies'
    },
    summary: '日常办公中我们经常面对大量枯燥的 Excel 数据表。本文分享如何通过一段结构化 Prompt 引导 AI，直接将 Excel 复制的数据转换为自带搜索、排序与现代化卡片式排版的独立 HTML 网页报告。',
    summaryEn: 'A pragmatic office AI workflow: transforming raw Excel rows and columns into clean, interactive, searchable HTML web pages without writing tedious frontend code from scratch.',
    content: `### 1. 痛点：为什么不要直接把原始 Excel 发给领导或客户？
日常办公中，我们经常需要汇报项目进度、设备巡检清单、生产良品率统计等。
如果直接把密密麻麻的 Excel 发给领导或跨部门同事：
- **手机端排版灾难**：表格横向超出屏幕，滑动极其困难。
- **信息没有重点**：异常点位、滞后项目无法第一时间引起注意。
- **缺乏交互性**：无法随时根据关键字快速过滤。

### 2. 核心思路：让 AI 成为你的“前端排版工程师”
只需要将 Excel 中的数据复制为 Markdown 表格，然后喂给 AI 如下标准化提示词模板：

\`\`\`markdown
你是一名资深前端与 UI 设计师。请将以下 Markdown 表格数据，生成一个单文件 HTML 网页。
要求：
1. 采用现代极简设计（Tailwind CSS CDN 或纯 CSS 变量）。
2. 支持浅色/深色主题，顶部提供实时关键词过滤检索框。
3. 状态列（如“进行中”、“已延期”、“已完成”）用不同色彩的优雅圆角 Badge 展示。
4. 移动端自适应（小屏幕下自动折叠为卡片流）。
\`\`\`

### 3. 一键生成的效果与代码骨架
AI 会输出一个独立的 \`report.html\` 文件，双击即可在浏览器中打开，甚至可以直接嵌入邮件：

\`\`\`html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <script src="https://cdn.tailwindcss.com"></script>
  <title>设备巡检与项目进度月报</title>
</head>
<body class="bg-zinc-50 text-zinc-900 p-6">
  <div class="max-w-4xl mx-auto space-y-4">
    <header class="flex justify-between items-center pb-4 border-b">
      <h1 class="text-xl font-bold">产线维保与关键指标统计</h1>
      <input id="search" placeholder="输入关键字搜索..." class="px-3 py-1.5 border rounded-lg text-sm" />
    </header>
    <!-- 动态渲染数据卡片 -->
  </div>
</body>
</html>
\`\`\`

### 4. 延伸收益
配合企业微信或钉钉群通知，将 HTML 报告上传到内网服务器或静态托管，汇报质量与专业度瞬间脱颖而出！`,
    contentEn: `### 1. The Problem with Raw Spreadsheets
Sending raw dense Excel spreadsheets to managers or clients often leads to poor readability on mobile screens and buried critical alerts.

### 2. The Solution: AI Prompt-Powered HTML Exporters
By prompting LLMs to convert Markdown tables into single-file responsive HTML with search filters, CSS variables and badge styling, reporting becomes effortless and executive-ready.`,
    codeSnippet: {
      language: 'html',
      filename: 'excel_to_report.html',
      code: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>智能设备状态看板</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 text-slate-800 p-4 sm:p-8">
  <div class="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border p-6">
    <h2 class="text-xl font-bold mb-4">关键产线设备实时状态汇总</h2>
    <input type="text" id="filter" placeholder="搜索设备/责任人..." class="mb-4 px-4 py-2 border rounded-lg w-full text-sm">
    <table class="w-full text-left text-sm border-collapse">
      <thead>
        <tr class="border-b bg-slate-100/80">
          <th class="p-3">设备编号</th>
          <th class="p-3">当前状态</th>
          <th class="p-3">健康度</th>
          <th class="p-3">负责人</th>
        </tr>
      </thead>
      <tbody id="table-body">
        <tr class="border-b hover:bg-slate-50">
          <td class="p-3 font-mono font-medium">EQ-ROBOT-01</td>
          <td class="p-3"><span class="px-2 py-0.5 rounded text-xs bg-emerald-100 text-emerald-700 font-bold">运行中</span></td>
          <td class="p-3">98.5%</td>
          <td class="p-3">李工</td>
        </tr>
      </tbody>
    </table>
  </div>
</body>
</html>`
    }
  },
  {
    id: 'prod-ai-2',
    title: '融入 Echarts 打造动态汇报看板：让普通业务数据秒变科技大屏',
    titleEn: 'Crafting Dynamic Echarts Presentation Dashboards from Daily Business Data',
    category: 'productivity_ai',
    categoryEn: 'Office AI & Productivity',
    tags: ['Echarts', '大屏看板', '数据大屏', '日常汇报', '图表交互'],
    tagsEn: ['Echarts', 'Dashboard', 'DataViz', 'Presentation', 'Charts'],
    date: '2025-06-20',
    readTime: '5 min',
    readTimeEn: '5 min read',
    author: 'Lee',
    authorEn: 'Lee',
    starred: true,
    cover: {
      src: '/images/article-covers/prod-ai-2.webp',
      altZh: '业务数据汇入多层动态图表看板的抽象构图',
      altEn: 'An abstract composition of business data flowing into layered dashboard charts'
    },
    valueOutcomes: {
      visualAesthetic: '动态折线图、平滑面积图、雷达多维评估与暗黑科技风配色',
      visualAestheticEn: 'Smooth area charts, interactive radar graphs and dark cyber aesthetic',
      efficiencyGain: '零门槛复用图表模版，5 分钟内完成高规格技术汇报展示',
      efficiencyGainEn: 'Zero-threshold reuse of templates, crafting high-spec presentation in 5 mins',
      managementRigor: '多指标联动交叉对比，直观暴露运营异常瓶颈点',
      managementRigorEn: 'Cross-dimensional drill-down metrics exposing operational bottlenecks'
    },
    summary: '如何将平常手头的良品率、能耗数据、人员工时，用 Apache Echarts 打造成酷炫又实用的交互式可视化大屏？本文提供开箱即用的 HTML 模板与提示词秘籍。',
    summaryEn: 'Step-by-step guide to assembling interactive Apache Echarts charts for daily operational analytics, energy monitoring, and yield tracking.',
    content: `### 1. 为什么选择 Apache Echarts？
在众多图表库中，百度开源并捐赠给 Apache 的 Echarts 是最适合中国工程师与办公人员的利器：
- **无需复杂构建工具**：直接通过 CDN 引入，一个单文件 HTML 就能跑。
- **图表类型极其丰富**：柱状图、折线图、南丁格尔玫瑰图、热力图、仪表盘一应俱全。
- **天然支持交互与动画**：鼠标悬停 Tooltip 自动浮现、图例一键过滤、数据区域缩放 (dataZoom)。

### 2. 常用 Prompt 咒语
你可以将你的 Excel 数据粘给 AI，并附上这段指令：
\`\`\`text
请使用 Apache Echarts (通过 CDN 引入) 编写一个独立的 HTML 页面。
要求：
1. 顶部展示 3 个关键指标 KPI 卡片（产出总量、综合良品率、OEE）。
2. 中间左侧展示近 30 天良品率趋势折线图（平滑曲线、渐变面积填充）。
3. 中间右侧展示设备故障类型分布（南丁格尔环形图）。
4. 整体风格采用优雅的暗黑科技风（背景色 #0f172a，文字 #e2e8f0，线条明快）。
\`\`\`

### 3. 实战关键代码片段
\`\`\`javascript
const chart = echarts.init(document.getElementById('yield-chart'));
chart.setOption({
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
  yAxis: { type: 'value', min: 90, max: 100 },
  series: [{
    data: [98.2, 97.8, 99.1, 98.6, 99.4, 98.9, 99.5],
    type: 'line',
    smooth: true,
    areaStyle: {
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: 'rgba(59, 130, 246, 0.5)' },
        { offset: 1, color: 'rgba(59, 130, 246, 0.02)' }
      ])
    }
  }]
});
\`\`\``,
    contentEn: `### 1. Why Echarts for Everyday Engineering?
Lightweight CDN integration, comprehensive chart catalog, smooth animations, and intuitive tooltips.

### 2. Ready-to-use Prompting Recipes
Converting Excel data into rich KPI counters, smooth area trends, and breakdown donut charts.`
  },

  // 2. Edge AI & STMicroelectronics MCU TinyML
  {
    id: 'edge-st-1',
    title: '意法半导体 STM32Cube.AI 实战：如何在单片机 MCU 上部署神经网络小模型',
    titleEn: 'STM32Cube.AI in Action: Deploying Lightweight Neural Networks on MCUs',
    category: 'edge_ai',
    categoryEn: 'Edge AI & ST TinyML',
    tags: ['STM32', 'Cube.AI', 'TinyML', '意法半导体', '小模型部署', 'MCU推理'],
    tagsEn: ['STM32', 'Cube.AI', 'TinyML', 'STMicroelectronics', 'MCU-Inference'],
    date: '2025-07-05',
    readTime: '7 min',
    readTimeEn: '7 min read',
    author: 'Lee',
    authorEn: 'Lee',
    starred: true,
    cover: {
      src: '/images/article-covers/edge-st-1.webp',
      altZh: '微控制器、振动传感器与神经网络信号路径的工业构图',
      altEn: 'An industrial composition of a microcontroller, vibration sensor and neural signal paths'
    },
    valueOutcomes: {
      visualAesthetic: 'Cube.AI 自动生成模型 Flash/RAM 占用饼图与逐层耗时分析报表',
      visualAestheticEn: 'Visual model memory footprint breakdown and layer-by-layer latency profiling',
      efficiencyGain: '原本需上万元工业 IPC 的振动辨识，在十几元 STM32 上 5ms 内跑完推理',
      efficiencyGainEn: 'Executes inference in 5ms on a cost-effective STM32 MCU vs expensive industrial IPCs',
      managementRigor: '无需持续连接外网，核心知识产权算法与现场私有数据 100% 物理留存本地',
      managementRigorEn: 'Zero cloud dependency, 100% on-premise data privacy and zero recurring bandwidth costs'
    },
    summary: 'ST 官方的 X-CUBE-AI 生态为嵌入式工程师打开了通往 AI 的大门。本文深入剖析如何使用 STM32Cube.AI 将 TensorFlow Lite / ONNX 训练好的轻量模型（如 1D-CNN 振动识别）自动转为优化优化的 C 语言源码。',
    summaryEn: 'Deep dive into STMicroelectronics X-CUBE-AI toolchain: converting TensorFlow Lite / ONNX models into ultra-compact optimized C code running on Cortex-M MCUs.',
    content: `### 1. 为什么工业现场需要 MCU 边缘智能 (TinyML)？
传统的工业 AI 方案往往依赖高功耗的工控机 (IPC) 或上传至公有云。然而在实际产线中：
- **功耗与体积限制**：旋转电机内部、无人机吊舱、手持巡检仪无法容纳笨重的 GPU。
- **毫秒级响应要求**：电机轴承一旦出现硬卡死，必须在数毫秒内报警切断电源，网络往返延迟完全无法容忍。
- **ST 的行业话语权**：意法半导体作为全球 MCU 巨头，其 STM32 生态全面推出了针对边缘 AI 的工具链（STM32Cube.AI、STM32N6 带专用 NPU、NanoEdge AI Studio）。

### 2. STM32Cube.AI 工作流三步走
1. **模型训练与量化**：在 PC 端使用 Keras/PyTorch 训练 1D-CNN 或 MobileNet，通过 TensorFlow Lite 导出 \`int8\` 8位整型量化模型。
2. **Cube.AI 静态分析与代码转换**：
   - 导入 \`.tflite\` 或 \`.onnx\` 文件。
   - 工具自动计算所需的 **Flash 空间（模型权重）** 与 **RAM 空间（激活张量池）**。
   - 自动生成高度优化的 C 语言推导引擎源码（利用 CMSIS-NN 指令集加速）。
3. **Keil / STM32CubeIDE 编译烧录**：
   - 将采集到的传感器数组传入 \`ai_model_run()\`，毫秒级获取分类概率。

### 3. C 语言调用标准接口
\`\`\`c
#include "ai_platform.h"
#include "network.h"
#include "network_data.h"

ai_handle network = AI_HANDLE_NULL;
AI_ALIGNED(32) ai_u8 activations[AI_NETWORK_DATA_ACTIVATIONS_SIZE];

void MX_X_CUBE_AI_Init(void) {
    ai_error err;
    const ai_network_params params = {
        AI_NETWORK_DATA_WEIGHTS(ai_network_data_weights_get()),
        AI_NETWORK_DATA_ACTIVATIONS(activations)
    };
    err = ai_network_create(&network, AI_NETWORK_DATA_CONFIG);
    ai_network_init(network, &params);
}

int Run_Vibration_Inference(float *sensor_input_buffer) {
    ai_buffer ai_input[AI_NETWORK_IN_NUM] = {
        AI_BUFFER_OBJ_INIT(AI_BUFFER_FORMAT_FLOAT, 128, 1, 1, 1, sensor_input_buffer)
    };
    ai_buffer ai_output[AI_NETWORK_OUT_NUM] = { ... };
    
    // 触发硬件执行
    ai_network_run(network, ai_input, ai_output);
    // 返回分类结果：0-正常, 1-轴承磨损, 2-偏心不平衡
    return Get_Predicted_Class(ai_output);
}
\`\`\``,
    contentEn: `### 1. The Imperative for MCU TinyML
Low power, microsecond determinism, zero bandwidth overhead, and complete data sovereignty on ST microcontrollers.

### 2. The 3-Step STM32Cube.AI Workflow
Quantization, C code generation with CMSIS-NN acceleration, and embedding into FreeRTOS / bare-metal loops.`
  },
  {
    id: 'edge-st-2',
    title: 'ST NanoEdge AI Studio 预测性维护：零门槛在 MCU 上做异常振动与设备健康诊断',
    titleEn: 'Predictive Maintenance via ST NanoEdge AI Studio on Edge MCUs',
    category: 'edge_ai',
    categoryEn: 'Edge AI & ST TinyML',
    tags: ['NanoEdgeAI', 'ST官方方案', '预测性维护', '异常检测', '无监督学习'],
    tagsEn: ['NanoEdgeAI', 'ST-Ecosystem', 'Predictive-Maint', 'Anomaly-Detection'],
    date: '2025-07-15',
    readTime: '6 min',
    readTimeEn: '6 min read',
    author: 'Lee',
    authorEn: 'Lee',
    starred: true,
    cover: {
      src: '/images/article-covers/edge-st-2.webp',
      altZh: '电机轴承与振动传感器周围的异常波形构图',
      altEn: 'A motor bearing and vibration sensor surrounded by anomaly waveform traces'
    },
    valueOutcomes: {
      visualAesthetic: '上位机实时展现 0~100% 相似度置信度雷达图与异常漂移曲线',
      visualAestheticEn: 'Visual confidence radar and live anomaly drift curves',
      efficiencyGain: '无需几万张训练样本，现场采集 50 组正常振动即可自动完成模型自学习',
      efficiencyGainEn: 'Learns baseline behavior with just 50 clean cycles without manual data labeling',
      managementRigor: '提前 3~6 周预警电机轴承疲劳剥落，杜绝突发停机引发的连环损失',
      managementRigorEn: 'Gives 3-6 weeks advance warning of bearing fatigue to avoid catastrophic downtime'
    },
    summary: '意法半导体收购 Cartesiam 打造的 NanoEdge AI Studio 是工业物联网预测性维护的“黑科技”。它允许工程师在没有数据科学家背景的情况下，直接在 STM32 MCU 内部进行本地无监督自学习与异常打分。',
    summaryEn: 'Explore ST NanoEdge AI Studio: autonomous on-device learning and anomaly classification directly on ARM Cortex-M MCUs for industrial vibration & motor health monitoring.',
    content: `### 1. 为什么 NanoEdge AI Studio 被称为工控利器？
传统深度学习必须先收集大量“故障数据”。但在工业界，健康的机器天天都在运转，故障往往几年才发生一次，导致**故障样本极度匮乏**。

NanoEdge AI Studio 采用独特的**无监督局部自学习算法**：
1. **只学“正常状态”**：新装机时，MCU 记录电机正常运行时的振动特征向量。
2. **板端在线学习 (On-Device Learning)**：算法仅占用几 KB RAM，能在 MCU 芯片上直接计算协方差矩阵。
3. **异常相似度打分 (Anomaly Detection)**：一旦机械部件发生微小磨损、动平衡偏心，相似度迅速从 99% 下降至 60%，立即触发黄色预警。

### 2. 软硬件拓扑
- **传感器**：ST 工业级 3 轴加速度传感器 (如 IIS3DWB，超宽频带)。
- **微控制器**：STM32G4 / STM32H7 / STM32U5。
- **输出**：Modbus-RTU 寄存器或 4-20mA 模拟量信号上报给 PLC / SCADA。`,
    contentEn: `### 1. The Anomaly Detection Paradigm
Addressing the chronic scarcity of industrial fault data through unsupervised on-device baseline learning.`
  },

  // 3. Modern IT Foundations & Open-Source LLM
  {
    id: 'it-llm-1',
    title: '开源大模型 (DeepSeek / Qwen) 本地部署与调优实战：从 Ollama 零门槛到 4-bit 量化选型',
    titleEn: 'Local Open-Source LLM Deployment & Quantization Guide (DeepSeek / Qwen)',
    category: 'ai_it',
    categoryEn: 'IT Foundations & AI Tech',
    tags: ['DeepSeek', 'Qwen', '本地部署', 'Ollama', '4bit量化', 'GPU选型'],
    tagsEn: ['DeepSeek', 'Qwen', 'Local-LLM', 'Ollama', 'Quantization', 'GPU-Selection'],
    date: '2025-08-01',
    readTime: '6 min',
    readTimeEn: '6 min read',
    author: 'Lee',
    authorEn: 'Lee',
    starred: true,
    cover: {
      src: '/images/article-covers/it-llm-1.webp',
      altZh: '本地计算工作站与分层模型数据块相连的构图',
      altEn: 'A local computing workstation connected to layered model data blocks'
    },
    valueOutcomes: {
      visualAesthetic: '终端流式打字机响应、WebUI 极简问答界面与 GPU 显存占用实时仪表',
      visualAestheticEn: 'Streaming markdown responses and live VRAM consumption monitoring',
      efficiencyGain: '企业离线文档与代码排障无需上传公网，毫秒级本地流式生成',
      efficiencyGainEn: 'Zero cloud upload risk, sub-second local streaming for private technical specs',
      managementRigor: '符合工业数据不出厂的保密合规红线，自主掌握模型权重版本',
      managementRigorEn: '100% compliant with industrial data confidentiality regulations'
    },
    summary: '随着开源大模型（如 DeepSeek-R1、Qwen2.5 等）能力的跃升，本地私有化部署已成为企业与工程师个人工作站的标配。本文全面讲解如何使用 Ollama / vLLM 快速部署，并深入剖析 GGUF、AWQ 4-bit 量化原理与显卡显存选型建议。',
    summaryEn: 'Comprehensive playbook for deploying open-source models locally: Ollama setup, vLLM inference engine, 4-bit GGUF/AWQ quantization principles, and VRAM sizing calculations.',
    content: `### 1. 为什么必须掌握大模型本地部署？
- **保密与合规**：企业核心图纸、PLC 源码、财务报表严禁上传到公共 API 服务。
- **零调用成本**：一次性投入硬件后，无限次 Token 生成，告别账单焦虑。
- **超低网络延迟**：局域网内数十人并发使用，不受外网带宽抖动影响。

### 2. 5 分钟极速上手：Ollama 部署法
在 Windows / macOS / Linux 终端执行：
\`\`\`bash
# 1. 安装并拉取 DeepSeek-R1 7B 或 Qwen2.5
ollama run deepseek-r1:7b

# 2. 通过标准 OpenAI 兼容接口调用
curl http://localhost:11434/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "deepseek-r1:7b",
    "messages": [{"role": "user", "content": "请解释什么是 SCL 中的 FB 和 FC？"}]
  }'
\`\`\`

### 3. 模型量化 (Quantization) 原理与显卡选型公式
大模型原始权重通常为 16 位浮点数 (\`FP16\`)，每个参数占用 2 字节。
- **公式**：\`显存需求 (GB) ≈ 参数量 (Billion) × 每个参数字节数 × 1.25 (上下文缓冲区)\`
- **7B 模型 FP16**：7 × 2 = 14 GB 显存。
- **7B 模型 4-bit GGUF (Q4_K_M)**：仅需约 4.8 GB 显存，一张千元级 RTX 3060 (12GB) 即可轻松满速运行！
- **14B / 32B 进阶模型**：建议搭配单张 RTX 4090 (24GB) 或双卡搭建高吞吐私有算力节点。`,
    contentEn: `### 1. The Value of Private On-Premise LLM
Data privacy compliance, zero API costs, deterministic latency.

### 2. Hands-on with Ollama & vLLM
Quickstart commands and OpenAI-compatible API bridging.

### 3. VRAM Math & Quantization Mechanics
Explaining how 4-bit GGUF and AWQ compress 7B/14B/32B models into consumer-grade RTX GPUs.`
  },
  {
    id: 'it-llm-2',
    title: '工控与 IT 核心词汇透视：一文搞懂大模型、Agent 智能体、NPU 与 RAG 的技术边界',
    titleEn: 'Deconstructing Modern AI & IT: LLMs, AI Agents, NPUs and RAG Explained',
    category: 'ai_it',
    categoryEn: 'IT Foundations & AI Tech',
    tags: ['AI通识', 'Agent智能体', 'NPU', 'RAG', 'IT基础', '概念边界'],
    tagsEn: ['AI-Foundations', 'AI-Agents', 'NPU', 'RAG', 'IT-Core'],
    date: '2025-08-15',
    readTime: '5 min',
    readTimeEn: '5 min read',
    author: 'Lee',
    authorEn: 'Lee',
    starred: false,
    cover: {
      src: '/images/article-covers/it-llm-2.webp',
      altZh: '模型、检索知识库与端侧设备组成的分层网络',
      altEn: 'A layered network connecting a model, retrieval library and edge device'
    },
    valueOutcomes: {
      visualAesthetic: '结构化概念对比矩阵与技术演进坐标轴',
      visualAestheticEn: 'Structured comparison matrix and technology evolution timeline',
      efficiencyGain: '消除与算法团队或 IT 部门沟通中的认知断层，技术选型不踩坑',
      efficiencyGainEn: 'Bridges communication gaps between OT engineers and software/AI teams',
      managementRigor: '明确区分通用生成式 AI 与工业确定性系统的职责边界，防范幻觉风险',
      managementRigorEn: 'Delineates deterministic control boundaries from generative AI probabilities'
    },
    summary: '最近科技界高频涌现的“Agent、RAG、NPU、MoE、Token”到底是什么意思？本文用最清晰的架构分层与生活比喻，帮您建立起清爽的 IT 与 AI 核心知识图谱。',
    summaryEn: 'A jargon-free architectural primer demystifying current high-frequency tech buzzwords: LLMs, autonomous Agents, NPUs, MoE architectures, and RAG knowledge bases.',
    content: `### 1. 核心概念拆解（大白话版）
1. **大语言模型 (LLM)**：就像一个**“读完了全世界所有图书的超级大脑”**。它拥有极强的语言理解和常识推理能力，但不能直接去按车间开关。
2. **AI Agent (智能体)**：在大脑的基础上，给它配上了**“眼睛（感知接口）”和“双手（调用工具 API 的能力）”**。例如：Agent 看到设备报警后，能够自主调用工单系统给工程师发短信。
3. **RAG (检索增强生成)**：给大模型配备了**“现场专属工具书（私有知识库）”**。回答问题前先查阅企业的具体操作手册，彻底根治大模型“胡说八道（幻觉）”的毛病。
4. **NPU (神经网络处理单元)**：专门为矩阵乘加法优化的专用芯片，相比传统 CPU，算 AI 模型速度快 10 倍且功耗极低（如 STM32N6 内部搭载的 NPU）。`,
    contentEn: `### 1. Intuitive Concepts Breakdown
- **LLM**: The all-knowing cerebral brain.
- **AI Agent**: Brain equipped with sensory perception and hands (APIs/tools).
- **RAG**: An open-book private library reference eliminating hallucinations.
- **NPU**: Dedicated silicon hardware optimized specifically for tensor multiplications.`
  },

  // Existing PLC Openness Articles
  {
    id: 'plc-1',
    title: '基于 TIA Portal Openness API 的 SCL 代码批量生成与自动化工程注入',
    titleEn: 'Batch SCL Code Generation & Engineering Injection via TIA Portal Openness API',
    category: 'plc',
    categoryEn: 'PLC & Openness Automation',
    tags: ['OpennessAPI', 'SCL生成', 'TIA-Portal', 'C#二次开发', '工程自动化'],
    tagsEn: ['OpennessAPI', 'SCL-Gen', 'TIA-Portal', 'C#-SDK', 'Automation'],
    date: '2025-05-18',
    readTime: '8 min',
    readTimeEn: '8 min read',
    author: 'Lee',
    authorEn: 'Lee',
    starred: true,
    cover: {
      src: '/images/article-covers/plc-1.webp',
      altZh: 'PLC 工程模块沿自动化代码生成路径连接的工业构图',
      altEn: 'PLC engineering modules connected along an automated code-generation path'
    },
    valueOutcomes: {
      visualAesthetic: '标准化 FB 模块拓扑与清晰的代码缩进，一键生成可视化调用结构图',
      visualAestheticEn: 'Standardized FB topology with clean code indentation and visual call trees',
      efficiencyGain: '万点级 IO 组态从 3 周缩减至 45 分钟，配置效率提升 90% 以上',
      efficiencyGainEn: 'I/O configuration reduced from 3 weeks to 45 minutes, boosting efficiency by 90%+',
      managementRigor: '统一全厂变量与控制块命名规范，杜绝人工点位笔误引发的停线事故',
      managementRigorEn: 'Unified global tagging standards eliminating human typo downtime risks'
    },
    summary: '深入剖析 Siemens TIA Openness 接口规范，通过 C# 编写自动化工程导入器，将 Excel/IO 点表一键解析并生成标准化 SCL 数据块与功能块。',
    summaryEn: 'Deep dive into Siemens TIA Openness API specifications. Automating PLC engineering by parsing Excel I/O lists directly into standardized SCL DataBlocks and FunctionBlocks via C#.',
    content: `### 1. 为什么工业现场需要 Openness 自动化？
在大型智能产线（如汽车白车身焊装、锂电池分容化成）中，PLC 信号点位动辄数千个。传统通过 TIA Portal 手动创建 DB 块、拖拽硬件配置耗时且极易引入人为拼写失误。

TIA Portal Openness 提供了一个标准的 .NET API 接口，允许开发者以代码方式直接操控 TIA 项目：
- **工程自动生成**：从电气 EPLAN 或 Excel 点表自动生成硬件组态与网络拓扑。
- **SCL/LAD 源码导出与生成**：生成标准化的 XML / SCL 源码文件并自动 Compile 编译。
- **无头测试（Headless CI/CD）**：结合自动化构建流水线，实现 PLC 程序的自动语法检查与单元测试。

### 2. 核心架构与 C# 关键实现
Openness 核心命名空间为 \`Siemens.Engineering\` 与 \`Siemens.Engineering.HW.Features\`。

\`\`\`csharp
using Siemens.Engineering;
using Siemens.Engineering.HW;
using Siemens.Engineering.SW.Blocks;

public class OpennessBlockGenerator 
{
    public void GenerateSclBlock(PlcSoftware plcSoftware, string blockName, string sclSourceCode) 
    {
        // 1. 获取 PLC 块集合
        PlcBlockGroup blockGroup = plcSoftware.BlockGroup;
        
        // 2. 准备导入临时 SCL 文件
        string tempSclPath = Path.Combine(Path.GetTempPath(), $"{blockName}.scl");
        File.WriteAllText(tempSclPath, sclSourceCode, Encoding.UTF8);
        
        // 3. 调用 Openness 导入
        var importedBlocks = blockGroup.Blocks.Import(new FileInfo(tempSclPath), ImportOptions.Override);
        Console.WriteLine($"[Success] Block {blockName} imported with {importedBlocks.Count} items.");
    }
}
\`\`\`

### 3. SCL 代码模板参数化
通过 Jinja2 或 C# StringTemplate 将通用电机控制块 FB_MotorDrive 进行参数化绑定：
- 启停连锁条件
- 变频器 Modbus/Profinet 状态字解析
- 报警自保持与复位时序

### 4. 实施成效与未来演进
在某 10 条装配线项目中，工程配置时间从原本的 **3 周压缩至 45 分钟**，代码规范一致性达到 100%。`,
    contentEn: `### 1. Why Does the Shopfloor Need Openness Automation?
In complex smart manufacturing lines (e.g. automotive body-in-white welding, battery formation), PLC signal points frequently exceed several thousands. Manually creating DataBlocks, configuring hardware racks, and mapping I/Os in TIA Portal is error-prone and time-consuming.

TIA Portal Openness provides an open .NET API interface allowing programmatic control over engineering projects:
- **Automated Hardware & Network Topology**: Generate racks, modules, and PROFINET topologies directly from EPLAN / Excel I/O tables.
- **SCL/LAD Source Generation**: Generate standardized XML/SCL blocks and automatically trigger background compile jobs.
- **Headless CI/CD Testing**: Integrate automated unit tests and syntax validation into modern DevOps pipelines.

### 2. Core Architecture & C# Implementation
The primary namespaces are \`Siemens.Engineering\` and \`Siemens.Engineering.HW.Features\`.

\`\`\`csharp
using Siemens.Engineering;
using Siemens.Engineering.HW;
using Siemens.Engineering.SW.Blocks;

public class OpennessBlockGenerator 
{
    public void GenerateSclBlock(PlcSoftware plcSoftware, string blockName, string sclSourceCode) 
    {
        // 1. Access target block group
        PlcBlockGroup blockGroup = plcSoftware.BlockGroup;
        
        // 2. Write temp SCL file
        string tempSclPath = Path.Combine(Path.GetTempPath(), $"{blockName}.scl");
        File.WriteAllText(tempSclPath, sclSourceCode, Encoding.UTF8);
        
        // 3. Import programmatically
        var importedBlocks = blockGroup.Blocks.Import(new FileInfo(tempSclPath), ImportOptions.Override);
        Console.WriteLine($"[Success] Block {blockName} imported with {importedBlocks.Count} items.");
    }
}
\`\`\`

### 3. Parameterized SCL Templating
Standardized motor/drive control blocks (\`FB_MotorControl\`) are parameterized via Jinja2/StringTemplate templates:
- Interlocking safety matrices & emergency stop loops
- VFD Profinet control words and speed references
- Latchable alarm triggers and acknowledge sequences

### 4. Real-world Business Outcomes
Across 10 assembly lines, project configuration cycle was compressed from **3 weeks down to 45 minutes**, achieving 100% naming and logic compliance.`,
    codeSnippet: {
      language: 'scl',
      filename: 'FB_MotorControl_Generated.scl',
      code: `FUNCTION_BLOCK "FB_MotorControl"
{ S7_Optimized_Access := 'TRUE' }
VERSION : 0.1
VAR_INPUT 
   i_CmdStart : Bool;
   i_CmdStop : Bool;
   i_EmergencyOk : Bool;
   i_OverloadOk : Bool;
   i_SpeedSetpoint : Real; // RPM
END_VAR
VAR_OUTPUT 
   q_RunStatus : Bool;
   q_Fault : Bool;
   q_SpeedActual : Real;
END_VAR
VAR 
   stat_State : Int; // 0:Idle, 1:Running, 2:Fault
   stat_RuntimeHours : Real;
END_VAR

BEGIN
   // Safety Interlock Check
   IF NOT (#i_EmergencyOk AND #i_OverloadOk) THEN
       #q_RunStatus := FALSE;
       #q_Fault := TRUE;
       #stat_State := 2;
       RETURN;
   END_IF;

   // State Machine Transition
   CASE #stat_State OF
       0: // Standby / Idle
           #q_Fault := FALSE;
           IF #i_CmdStart AND NOT #i_CmdStop THEN
               #q_RunStatus := TRUE;
               #stat_State := 1;
           END_IF;
       1: // Running
           IF #i_CmdStop THEN
               #q_RunStatus := FALSE;
               #stat_State := 0;
           ELSE
               #q_SpeedActual := #i_SpeedSetpoint;
           END_IF;
       2: // Fault State
           #q_RunStatus := FALSE;
           #q_Fault := TRUE;
   END_CASE;
END_FUNCTION_BLOCK`
    }
  },
  {
    id: 'plc-2',
    title: '突破离线二进制痛点：PLC 程序的 Git 仓库在线版本追踪全套实践方案',
    titleEn: 'Eliminating Binary Bottlenecks: Complete Git-Ops Version Control for PLC Code',
    category: 'plc',
    categoryEn: 'PLC & Openness Automation',
    tags: ['Git版本化', 'OpennessAPI', 'TIA-Portal', 'CI-CD', '工程协同'],
    tagsEn: ['Git-Ops', 'OpennessAPI', 'TIA-Portal', 'CI-CD', 'Collaboration'],
    date: '2025-06-04',
    readTime: '11 min',
    readTimeEn: '11 min read',
    author: '工业4.0架构师',
    authorEn: 'Indu4 Architect',
    starred: true,
    cover: {
      src: '/images/article-covers/plc-2.webp',
      altZh: '版本化控制源模块沿仓库分支图流动的构图',
      altEn: 'Versioned control-source modules flowing through a repository branch graph'
    },
    valueOutcomes: {
      visualAesthetic: 'Web 端行级代码 Diff 对比高亮与树形分支版本可视化图谱',
      visualAestheticEn: 'Web-based line-by-line Diff highlighting and tree branch visualization',
      efficiencyGain: '多人协同合并冲突排查从数天缩短为几分钟，线上秒级语法验证',
      efficiencyGainEn: 'Merge conflict resolution compressed from days to minutes with instant CI checks',
      managementRigor: '每一次现场修改均附带 Git Commit 签名与责任人，满足严苛审计合规',
      managementRigorEn: 'Every field modification stamped with Git signatures for immutable audit trails'
    },
    summary: '传统 PLC 依赖 .ap17 / .zap17 单个大文件打包备份，无法进行代码级 Diff 和分支合并。本文提出基于 Openness XML/SCL 导出管道的 Git 自动化版本库方案。',
    summaryEn: 'Traditional PLC projects rely on huge proprietary .zap archive files, preventing code-level diffs and branch merging. We introduce an automated Git-Ops pipeline via Openness XML/SCL exporters.',
    content: `### 1. 传统 PLC 版本管理的四大顽疾
1. **黑盒二进制**：TIA Portal 的工程文件包含海量图形与界面缓存，Git 只能当作大二进制存储，无法显示具体哪一行梯形图/SCL被修改。
2. **分支合并噩梦 (Merge Conflict)**：两人同时修改不同功能块时，无法自动合并，极易发生覆盖事故。
3. **缺乏审计日志 (Blame/History)**：无法快速追溯"到底是谁在什么时候把加热温控 PID 的积分时间从 12s 改成了 2s"。
4. **离线孤岛**：现场工程师笔记本与工控机各自拷贝一堆 \`Project_Final_v2_20250604_改.zap18\`。

### 2. 基于 Openness 的 Git-Ops 架构设计
我们建立如下自动化同步管道：
\`\`\`
[TIA Portal 工程] 
      │ (Openness 导出钩子/Git Pre-Commit)
      ▼
[纯文本源文件目录] 
  ├── ProgramBlocks/ (*.scl, *.xml)
  ├── DataBlocks/    (*.db, *.udt)
  ├── Hardware/      (HW_Topology.xml)
  └── Tags/          (PLC_Tags.xml)
      │ (Git 本地仓库)
      ▼
[Git Commit & Diff 比对] 
      │ (Push to GitLab / GitHub)
      ▼
[在线 Web 审查 & CI 自动语法编译]
\`\`\`

### 3. SCL 与 XML 的标准化 Diff 引擎
- 对于纯 SCL 文本：直接使用标准 Git Diff 算法。
- 对于图形化 LAD/FBD：Openness 会将其导出为标准的 SimaticML (XML) 格式，通过自研的 AST/XML 属性比对器过滤掉时间戳与 UI 坐标变动，只对比网络逻辑（Networks）与操作数。`,
    contentEn: `### 1. Four Major Dilemmas of Traditional PLC Versioning
1. **Opaque Proprietary Binaries**: TIA Portal project archives (.zap) contain dense UI caches and binary assets. Git treats them as monolithic blobs, preventing line-by-line code inspections.
2. **Merge Conflict Nightmares**: Concurrent modifications by multiple automation engineers result in accidental file overwrites.
3. **No Granular Blame/Audit Trail**: Inability to quickly track who adjusted PID parameters or altered emergency interlocks.
4. **Isolated USB-Drive Chaos**: Endlessly named files like \`Project_Final_v2_20250604_revised.zap18\`.

### 2. Git-Ops Architecture Built on Openness
We establish the following automated pipeline:
\`\`\`
[TIA Portal Project]
      │ (Openness Export Hook / Git Pre-Commit)
      ▼
[Clean Text Source Directory]
  ├── ProgramBlocks/ (*.scl, SimaticML *.xml)
  ├── DataBlocks/    (*.db, *.udt)
  ├── Hardware/      (HW_Topology.xml)
  └── Tags/          (PLC_Tags.xml)
      │ (Local Git Repository)
      ▼
[Git Commit & Syntax Diff]
      │ (Push to GitLab / GitHub Enterprise)
      ▼
[Online Web Code Review & Automated CI Build]
\`\`\`

### 3. Standardized SCL & XML Semantic Diff Engine
- Pure SCL routines are diffed directly with standard Myers Diff algorithm.
- Graphical LAD/FBD networks exported via SimaticML XML are normalized to strip volatile timestamps and GUI bounding boxes, isolating pure network operational logic changes.`
  },

  // SCADA Articles
  {
    id: 'scada-1',
    title: '工业数据采集体系：从 OPC UA / MQTT 到时序数据库（TDengine/InfluxDB）的架构实践',
    titleEn: 'Industrial Data Ingestion: From OPC UA / MQTT to Time-Series DBs (TDengine/InfluxDB)',
    category: 'scada',
    categoryEn: 'SCADA & Pipeline Demo',
    tags: ['SCADA', 'OPC-UA', 'MQTT', '时序数据库', '数据采集'],
    tagsEn: ['SCADA', 'OPC-UA', 'MQTT', 'Time-Series DB', 'Data Acquisition'],
    date: '2025-07-12',
    readTime: '9 min',
    readTimeEn: '9 min read',
    author: '工业4.0架构师',
    authorEn: 'Indu4 Architect',
    starred: true,
    cover: {
      src: '/images/article-covers/scada-1.webp',
      altZh: '工业传感器数据经边缘网关流入时序存储的构图',
      altEn: 'Industrial sensor data flowing through an edge gateway into time-series storage'
    },
    valueOutcomes: {
      visualAesthetic: '现代化深色高对比度动态 P&ID 流程图与毫秒级时序平滑波形曲线',
      visualAestheticEn: 'High-contrast dynamic P&ID schematics and smooth millisecond telemetry curves',
      efficiencyGain: '设备突发异常秒级响应，产线综合巡检工时缩减 70%',
      efficiencyGainEn: 'Instant anomaly alerting reducing routine manual inspections by 70%',
      managementRigor: '符合 ISA-18.2 国际报警管理标准，杜绝报警泛滥与漏报警',
      managementRigorEn: 'Compliant with ISA-18.2 alarm management standards to eliminate alarm floods'
    },
    summary: '分析工业现场高频时序数据（振动、温度、压力）如何通过 OPC UA 节点订阅与 MQTT Sparkplug B 协议，实现毫秒级入库与 SCADA 动态渲染。',
    summaryEn: 'How high-frequency industrial time-series data (vibration, temp, pressure) is ingested via OPC UA subscriptions and MQTT Sparkplug B into TDengine & InfluxDB for realtime SCADA visualization.',
    content: `### 1. 工业现场数据采集的挑战
工业自动化现场存在异构总线多、采样频率高（10ms~100ms）、网络环境严苛等特点。传统关系型数据库（MySQL/PostgreSQL）在每秒写入数万条测点数据时极易出现 IO 瓶颈与锁表崩溃。

### 2. 协议选型：OPC UA vs MQTT Sparkplug B
- **OPC UA**：面向工业设备互联的标准，支持丰富的信息模型（Information Model）、加密认证与复杂对象节点树，适合局域网内 PLC 与 SCADA/边缘网关的可靠交互。
- **MQTT Sparkplug B**：基于轻量级 Pub/Sub 发布订阅，引入统一的工业数据载荷定义（Topic 命名空间、指标元数据、离线遗嘱 Birth/Death 机制），极大降低上云带宽消耗。

### 3. 架构拓扑
\`\`\`
[S7-1500 / Beckhoff / Modbus]
             │ (Profinet / Modbus-TCP)
             ▼
      [边缘网关 Edge Gateway]
      ├── OPC UA Server / Client
      └── Sparkplug B Publisher
             │ (MQTT / TLS)
             ▼
   [工业时序数据库 TDengine / InfluxDB]
             │ (WebSocket / REST)
             ▼
  [Web SCADA / Grafana / MES 实时中控]
\`\`\``,
    contentEn: `### 1. Industrial High-Frequency Telemetry Ingestion Challenges
Shopfloor environments feature diverse heterogeneous fieldbuses, microsecond sampling intervals, and noisy environments. Traditional relational databases (MySQL/PostgreSQL) suffer severe IO bottlenecks and lock contention when logging tens of thousands of tags per second.

### 2. Protocol Selection: OPC UA vs. MQTT Sparkplug B
- **OPC UA**: The global industrial connectivity standard. Supports semantic Information Models, encryption/signing, and hierarchical node browsing for OT-level communications.
- **MQTT Sparkplug B**: Lightweight publish/subscribe protocol with standard payload definitions (Topic namespaces, metric aliases, Birth/Death offline wills), reducing cloud bandwidth by up to 80%.

### 3. Architecture Pipeline
\`\`\`
[S7-1500 / Beckhoff / Modbus Devices]
             │ (Profinet / Industrial Ethernet)
             ▼
      [Edge Telemetry Gateway]
      ├── OPC UA Node Subscription
      └── Sparkplug B Protobuf Publisher
             │ (TLS Encrypted Stream)
             ▼
   [Time-Series DB: TDengine / InfluxDB]
             │ (WebSocket / Live REST API)
             ▼
  [Web SCADA / Dashboard / Live MES View]
\`\`\``
  },

  // Digital Twin & Evolution Articles
  {
    id: 'dt-1',
    title: '戳破泡沫：工业数字孪生 (Digital Twin) 的真相、谎言与机理闭环落地路径',
    titleEn: 'Demystifying Digital Twins: Truth, Hype & True Closed-Loop Physics Implementation',
    category: 'digital_twin',
    categoryEn: 'Digital Twin & Transformation',
    tags: ['数字孪生', '虚拟调试', 'SIMIT', '机理仿真', '数字化演进'],
    tagsEn: ['Digital Twin', 'Virtual Commissioning', 'SIMIT', 'Multiphysics', 'Evolution'],
    date: '2025-08-10',
    readTime: '12 min',
    readTimeEn: '12 min read',
    author: '工业4.0架构师',
    authorEn: 'Indu4 Architect',
    starred: true,
    cover: {
      src: '/images/article-covers/dt-1.webp',
      altZh: '机械单元与半透明物理包络相互映射的数字孪生构图',
      altEn: 'A mechanical cell mirrored by translucent physical envelopes in a digital twin'
    },
    valueOutcomes: {
      visualAesthetic: '高保真 3D 机械运动机构动力学仿真与传感器红外光束交互动效',
      visualAestheticEn: 'Photorealistic 3D kinematics simulation with physics sensor interactive dynamics',
      efficiencyGain: '出厂前排查 95% 逻辑干涉，现场带料调试周期缩短 60%',
      efficiencyGainEn: 'Catches 95% logic bugs prior to shipment, slashing field commissioning by 60%',
      managementRigor: '沉淀高价值数字设备资产，为操作工提供零风险标准化虚拟培训环境',
      managementRigorEn: 'Produces reusable digital assets for zero-risk operator training and certification'
    },
    summary: '深度剖析市面上"纯3D酷炫大屏"伪数字孪生与真正具备多物理场仿真、虚实双向闭环、PLC虚拟调试（Virtual Commissioning）的工业真孪生技术边界。',
    summaryEn: 'A critical breakdown contrasting superficial 3D gaming dashboards with real industrial digital twins built on physics simulation, bidirectional HiL telemetry, and PLC virtual commissioning.',
    content: `### 1. 当前市场上的"数字孪生"乱象：真假辨析
近年来，“数字孪生 (Digital Twin)” 成了工业数字化领域最被滥用和过度吹嘘的词汇。

**⚠️ 伪数字孪生（3D 视觉展示大屏）：**
- 做法：找游戏引擎或 WebGL 团队，建一个高精度的 3D 厂房模型，然后绑定几个假数据或温湿度标签。
- 致命缺陷：**没有物理机理、没有控制律仿真、无法进行工况推演、无法将指令反向注入控制器**。产线改动一次，模型重画 3 个月，沦为应付视察的“面子工程”。

**✅ 真正的工业数字孪生（Closed-Loop Engineering Twin）：**
真正能为企业创造降本增效价值的数字孪生必须具备三大层次：
1. **几何与运动学孪生 (Kinematics)**：刚体干涉、机械手路径、传送带输送仿真。
2. **物理机理与动力学孪生 (Multiphysics)**：流体、热力学、电机磁链扭矩、材料形变方程。
3. **控制在环双向闭环 (Hardware-in-the-Loop & Software-in-the-Loop)**：将虚拟模型的传感器信号毫秒级喂给真实的 PLC 控制器，控制器输出的驱动信号驱动虚拟模型动作。

### 2. 核心落脚点：虚拟调试 (Virtual Commissioning)
虚拟调试是数字孪生最立竿见影的工程价值所在：
- **工具链**：Siemens PLCSIM Advanced (虚拟 PLC) + SIMIT (过程行为物理机理仿真) + NX MCD (机电概念设计 3D 运动学)。
- **收益**：在实际设备出厂前 2~3 个月，95% 的 PLC 顺序控制逻辑、报警连锁与异常工况均已在电脑虚拟世界中测试完毕。现场调试周期缩短 60%，彻底杜绝机械撞机损毁事故。

### 3. 数字化发展的四级成熟度模型
- **Level 1 自动化阶段 (Automation)**：单机 PLC/DCS 稳定控制。
- **Level 2 数字化阶段 (Digitization)**：将纸质点检、手工报表转为电子化工单与 SCADA 采集。
- **Level 3 网络化协同 (Connected & Cyber-Physical)**：跨系统打通 ERP-MES-PLC，实时数据驱动调度。
- **Level 4 智能化自适应 (Intelligent & Autonomous)**：结合 AI 大模型、物理孪生仿真，实现自学习、自优化与预测性维护。`,
    contentEn: `### 1. The Industry Confusion: True Twins vs. Cosmetic 3D
In recent years, "Digital Twin" has become the most buzzword-laden and over-hyped phrase in industrial transformation.

**⚠️ Cosmetic "Twins" (Superficial 3D Dashboards):**
- Method: Commissioning gaming engine artists to build static 3D models with hardcoded or loosely bound temperature labels.
- Fatal Flaw: **Zero physics formulation, zero controller hardware-in-the-loop, zero predictive capability**. Every machine alteration requires months of model redraws, serving merely as superficial eye candy.

**✅ True Closed-Loop Engineering Twins:**
Real industrial digital twins create measurable ROI through three rigorous layers:
1. **Kinematic Geometry**: Rigid body dynamics, collision envelopes, 6-DOF robotic trajectory planning.
2. **Multiphysics & Behavioral Modeling**: Thermal dissipation, fluid dynamics, magnetic flux & motor torque equations.
3. **Bidirectional Control-in-the-Loop (SiL / HiL)**: Feeding virtual sensor signals to real PLC runtimes at 10ms rates, with actual control outputs driving the dynamic model.

### 2. The Proven Anchor: Virtual Commissioning
Virtual Commissioning represents the most immediate ROI driver:
- **Toolchain**: Siemens PLCSIM Advanced + SIMIT Multiphysics + NX MCD (Mechatronics Concept Designer).
- **Measurable Value**: 95% of PLC sequential state machines, fault interlocks, and corner cases are validated months before iron is bent, slashing onsite commissioning cycles by 60%.

### 3. 4-Stage Digital Maturity Evolution Model
- **Level 1 Automation**: Deterministic single-machine PLC/DCS control.
- **Level 2 Digitization**: Replacing clipboards with digital work orders & SCADA historian records.
- **Level 3 Connected & Cyber-Physical**: Cross-system closed loop orchestrating ERP, MES, and field automation.
- **Level 4 Autonomous Intelligence**: Hybrid physics models and industrial LLMs enabling self-healing, adaptive dispatch and predictive maintenance.`
  },
  {
    id: 'dt-2',
    title: '基于 NX MCD + SIMIT + PLCSIM Adv 的智能产线全生命周期虚拟调试实战',
    titleEn: 'End-to-End Virtual Commissioning with NX MCD, SIMIT and PLCSIM Advanced',
    category: 'digital_twin',
    categoryEn: 'Digital Twin & Transformation',
    tags: ['虚拟调试', 'SIMIT', 'NX-MCD', 'PLCSIM-Adv', 'TIA-Portal'],
    tagsEn: ['Virtual Commissioning', 'SIMIT', 'NX-MCD', 'PLCSIM-Adv', 'TIA-Portal'],
    date: '2025-09-02',
    readTime: '10 min',
    readTimeEn: '10 min read',
    author: '工业4.0架构师',
    authorEn: 'Indu4 Architect',
    starred: false,
    cover: {
      src: '/images/article-covers/dt-2.webp',
      altZh: '虚拟输送线、气缸与同步控制信号组成的调试构图',
      altEn: 'A virtual conveyor, cylinder and synchronized control signals in a commissioning scene'
    },
    valueOutcomes: {
      visualAesthetic: 'NX MCD 机电 3D 骨骼关节与 TIA Portal 变量动态绑定高亮',
      visualAestheticEn: 'NX MCD mechatronic 3D kinematic joints mapped with live TIA Portal tag highlights',
      efficiencyGain: '气缸行程与伺服加减速曲线虚实联调，将打样报废率降至趋近于 0',
      efficiencyGainEn: 'Cylinder stroke & servo trajectory tuning in-the-loop reducing prototyping scrap to ~0',
      managementRigor: '建立机电软一体化标准化评审交付规范，打破机械与电气部门沟通壁垒',
      managementRigorEn: 'Standardizes mechatronic design reviews bridging mechanical and electrical silos'
    },
    summary: '手把手搭建机电一体化概念设计、信号映射表配置、SIMIT 传感器/执行器行为建模及与 TIA Portal 真实代码联调全流程。',
    summaryEn: 'Step-by-step tutorial configuring signal mapping between NX MCD 3D kinematic models, SIMIT physical behavioral models, and TIA Portal PLC software in the loop.',
    content: `### 1. 虚拟调试整体数据流架构
1. **NX MCD (机电概念设计)**：导入 3D CAD 模型，定义刚体 (Rigid Body)、碰撞体 (Collision)、滑块与旋转副 (Hinges/Joints)、限位光电传感器 (Proximity Switch)。
2. **SIMIT 行为仿真**：为气缸、电磁阀、变频器建立延迟与非线性物理响应曲线，避免纯理想化信号造成的假阳性。
3. **PLCSIM Advanced**：在内存中仿真真实 S7-1500 CPU 运行时，通过 API/以太网与 SIMIT 毫秒级同步交换 I/O 镜像区。

### 2. 关键实施经验与避坑指南
- 信号名称命名统一性：严格采用 ISA-88 / ISA-95 标准命名法，例如 \`Line01_Stn02_Cylinder_AdvSen\`。
- 仿真步长 (Simulation Time Slice)：建议设为 10ms，与 PLC 循环扫描周期保持 1:1 同步。`,
    contentEn: `### 1. Virtual Commissioning End-to-End Signal Pipeline
1. **NX MCD**: Import 3D CAD geometry, configure kinematic joints, collision meshes, speed physics, and photoelectric beam triggers.
2. **SIMIT Behavioral Simulation**: Model non-linear actuation curves, valve propagation delays, and load inertia damping.
3. **PLCSIM Advanced**: Emulate full S7-1500 CPU firmware in shared memory, synchronizing process I/O images with SIMIT every 10 milliseconds.

### 2. Field-Tested Engineering Best Practices
- Strict Tag Harmonization: Adhere strictly to ISA-88 tag schemas (e.g. \`Line01_Stn02_Cylinder_AdvSen\`).
- Synchronous Simulation Time Slices: Lock simulation steps at 10ms matching PLC cyclic scan interrupts.`
  },

  // ERP & Cloud Articles
  {
    id: 'erp-1',
    title: '打通企业神经中枢：ISA-95 标准下 ERP (SAP/用友) 与 MES 深度集成实战',
    titleEn: 'Bridging Enterprise & Shopfloor: Deep ERP (SAP) and MES Integration under ISA-95',
    category: 'erp_cloud',
    categoryEn: 'ERP & Industrial Cloud',
    tags: ['ERP', 'MES', 'ISA-95', 'BOM协同', '工单反冲', '系统集成'],
    tagsEn: ['ERP', 'MES', 'ISA-95', 'BOM-Sync', 'Backflush', 'Integration'],
    date: '2025-09-18',
    readTime: '10 min',
    readTimeEn: '10 min read',
    author: '工业4.0架构师',
    authorEn: 'Indu4 Architect',
    starred: true,
    cover: {
      src: '/images/article-covers/erp-1.webp',
      altZh: '企业计划层与制造执行流相连的业务协同构图',
      altEn: 'Enterprise planning layers connected to a manufacturing execution flow'
    },
    valueOutcomes: {
      visualAesthetic: '实时产供销一体化甘特图看板与跨网段安全流量状态大屏',
      visualAestheticEn: 'Real-time sales-to-manufacturing Gantt charts and DMZ security traffic dashboards',
      efficiencyGain: '工单下发与换线响应速度提升 300%，消除人工纸质报工延迟',
      efficiencyGainEn: 'Dispatches work orders 300% faster, eliminating paper-based handoff delays',
      managementRigor: '物料完工自动反冲扣库，实现财务账面与车间物理库存 100% 账实相符',
      managementRigorEn: 'Automated material backflushing ensuring 100% inventory ledger consistency'
    },
    summary: '剖析企业资源计划 (ERP) 与制造执行系统 (MES) 之间从销售订单、生产计划、物料清单 (BOM)、工序路线到工时报工与财务实绩反冲的端到端集成闭环。',
    summaryEn: 'Deep dive into end-to-end integration between ERP (L4) and MES (L3), covering sales orders, Master BOM to Manufacturing BOM transformation, work order dispatch, and financial backflush.',
    content: `### 1. ERP 与 MES 的职责边界：为什么二者不可替代？
- **ERP (L4 层 - 企业运营大脑)**：以**财务和客户订单**为核心，关注“生产什么 (What)”、“需要多少成本 (Cost)”、“何时交货 (When)”。时间颗粒度通常是天或月。
- **MES (L3 层 - 制造执行心脏)**：以**现场工艺和质量追溯**为核心，关注“在哪个机台 (Where)”、“由哪个工人 (Who)”、“用什么工艺参数 (How)”执行。时间颗粒度是秒与毫秒。

没有 MES，ERP 就是“纸上谈兵”的盲人；没有 ERP，MES 就是缺乏全局供应链与财务目标孤岛。

### 2. 核心数据交互四大主干线
1. **主数据同步 (Master Data)**：
   - 物料主数据 (Material Master)
   - 工程 BOM (eBOM) ➔ 制造 BOM (mBOM) 映射
   - 工艺路线 (Routing) 与标准工时
2. **生产计划与工单下发 (Work Order Dispatch)**：
   - ERP 运行 MRP (物料需求计划) 生成生产订单 (Production Order)
   - MES 接收并进行有限产能高级排产 (APS)，分解为工位级工单派发至现场。
3. **物料防错与领用消耗 (Material Tracking)**：
   - 现场扫码校验批次号 (Lot No)，防止错料、混料。
4. **完工报工与实绩反冲 (Production Backflush)**：
   - MES 实时采集良品数、报废数、实际工时、设备能耗，通过 API 实时反冲扣减 ERP 库房库存，计算实际生产成本。`,
    contentEn: `### 1. ERP vs MES Separation of Responsibilities
- **ERP (Level 4 - Enterprise Business Brain)**: Focuses on **financials, procurement & customer orders**. Answers: *What to produce*, *Expected cost*, and *Delivery milestones*. Granularity: Days to months.
- **MES (Level 3 - Shopfloor Manufacturing Heart)**: Focuses on **execution, genealogy & quality**. Answers: *Which workstation*, *Which operator*, and *Which precise machine recipe*. Granularity: Seconds to milliseconds.

Without MES, ERP operates blind to shopfloor realities; without ERP, MES lacks supply-chain context and financial cost tracking.

### 2. Four Core Integration Highways under ISA-95
1. **Master Data Harmonization**:
   - Material Master Records & Units of Measure
   - Engineering BOM (eBOM) to Manufacturing BOM (mBOM) Transformation
   - Routing Operations and Standard Cycle Times
2. **Order Dispatch & Finite Scheduling (APS)**:
   - ERP MRP triggers planned Production Orders.
   - MES performs finite capacity scheduling, dispatching lot-level work orders to cell terminals.
3. **Material Lot Tracking & Poka-Yoke**:
   - Barcode/RFID validation preventing incorrect component mounting.
4. **Actuals Reporting & Inventory Backflush**:
   - Real-time scrap, good parts, actual cycle times and power consumption are sent back to ERP, automatically deducting raw inventory and posting actual COGS.`
  },
  {
    id: 'erp-2',
    title: '工业物联网 (IIoT) 上云与混合云架构设计：OT/IT 安全隔离 (DMZ) 与边缘协同',
    titleEn: 'IIoT Hybrid Cloud Architecture: IEC 62443 Security, OT/IT DMZ & Edge Computing',
    category: 'erp_cloud',
    categoryEn: 'ERP & Industrial Cloud',
    tags: ['工业云', '混合云', 'OT-IT安全', 'DMZ隔离', '边缘计算', 'IEC62443'],
    tagsEn: ['Industrial Cloud', 'Hybrid Cloud', 'OT-IT Security', 'DMZ', 'Edge Computing', 'IEC62443'],
    date: '2025-10-05',
    readTime: '11 min',
    readTimeEn: '11 min read',
    author: '工业4.0架构师',
    authorEn: 'Indu4 Architect',
    starred: true,
    cover: {
      src: '/images/article-covers/erp-2.webp',
      altZh: '边缘网关与分层工业网络安全边界的构图',
      altEn: 'An edge gateway positioned between layered industrial network security zones'
    },
    valueOutcomes: {
      visualAesthetic: '符合 Purdue 模型的工业网络拓扑拓扑拓扑拓扑拓扑拓扑拓扑层级态势感知大屏',
      visualAestheticEn: 'Purdue model cyber posture dashboard with live DMZ boundary traffic visualization',
      efficiencyGain: '支持数十个分布式厂区数据毫秒级聚合上云，消除集团数据孤岛',
      efficiencyGainEn: 'Aggregates telemetry across dozens of plants in milliseconds without silos',
      managementRigor: '通过 IEC 62443 工业网络安全三级认证，抵御工控勒索与内网横向攻击',
      managementRigorEn: 'IEC 62443 SL3 certified industrial perimeter preventing ransomware and lateral movement'
    },
    summary: '详解在保障工厂底层工控机与 PLC 绝对安全的前提下，构建符合 IEC 62443 的三层五级网络隔离区 (DMZ) 以及边缘预处理+云端数据湖的混合架构。',
    summaryEn: 'Comprehensive design of IEC 62443 industrial network security zones, multi-tiered DMZs, and hybrid edge-to-cloud architectures for safe telemetry ingestion and cloud analytics.',
    content: `### 1. 工业现场上云的最大痛点：OT 网络安全
将 PLC 直连公网是绝对的灾难（随时面临勒索病毒、工控震网攻击）。工业上云必须严格遵循 **IEC 62443** 标准与 Purdue 普渡模型：

\`\`\`
[工业云与企业级 AI（非编号扩展平面）] - 集团经营看板、ERP、AI 跨厂区大模型训练
             │ (HTTPS / TLS 加密双向认证)
[工业安全 DMZ 网络分区] - 双宿主反向代理、OPC UA 聚合网关、只读时序转发
             │ (单向防火墙策略，严禁从外向内直接穿透)
[厂区制造运营层 (L3)] - 厂级 MES、SCADA 服务器、历史数据库
             │ (内部千兆工业以太网)
[感知、控制与监督层 (ISA-95 Level 0–2)] - PLC、变频器、传感器、机器视觉 (绝不连外网)
\`\`\`

### 2. 边缘与云端协同 (Edge-Cloud Collaboration)
- **边缘端 (Edge)**：负责协议适配、短时缓冲、特征预处理和低延迟分析；涉及确定性控制或安全功能时，责任仍由适当的控制/安全系统承担。
- **云端 (Cloud)**：负责海量冷热数据湖存储、多工厂横向对标、供应链协同与复杂 AI 模型离线训练。`,
    contentEn: `### 1. Industrial Cloud Connectivity: IEC 62443 & OT Cybersecurity
Directly exposing PLCs to the Internet is disastrous. Enterprise IIoT integration must strictly adhere to **IEC 62443** and the Purdue Enterprise Reference Architecture:

\`\`\`
[Industrial Cloud / Enterprise AI (non-numbered extension plane)] - Group Analytics, AI Models
             │ (mTLS / Encrypted Reverse Tunnel)
[Industrial DMZ Network Zone] - Dual-Homed Gateways, Read-Only Historian
             │ (Stateful Firewall, Strict Inbound Blocking)
[Manufacturing Operations Zone (Level 3)] - Site MES, SCADA Servers
             │ (Isolated Industrial LAN)
[Field Control & Cell Layer (Level 0-2)] - Deterministic PLCs, VFDs, Sensors (No WAN)
\`\`\`

### 2. Edge-Cloud Division of Labor
- **Edge Layer**: Handles protocol adaptation, short buffering, feature preprocessing, and low-latency analytics; deterministic control and safety functions remain with the appropriate control or safety system.
- **Cloud Layer**: Manages multi-plant historical lakehouses, cross-factory benchmarking, supply-chain orchestration, and global AI training.`
  },

  // MES Articles
  {
    id: 'mes-1',
    title: '从 ISA-95 制造执行系统到现代数字化车间：MES 核心模块与落地难点',
    titleEn: 'From ISA-95 Standard to Modern Smart Workshop: MES Core Modules & Practical Hurdles',
    category: 'mes',
    categoryEn: 'MES & Industrial AI',
    tags: ['MES', 'ISA-95', 'APS排产', '质量追溯', 'OEE看板'],
    tagsEn: ['MES', 'ISA-95', 'APS Scheduling', 'Traceability', 'OEE Dashboard'],
    date: '2025-07-28',
    readTime: '10 min',
    readTimeEn: '10 min read',
    author: '工业4.0架构师',
    authorEn: 'Indu4 Architect',
    starred: true,
    cover: {
      src: '/images/article-covers/mes-1.webp',
      altZh: '制造工件沿追溯与质量流程连接的车间构图',
      altEn: 'Manufacturing workpieces connected through a traceability and quality flow'
    },
    valueOutcomes: {
      visualAesthetic: '单件产品数字出生证明履历穿透图与实时 SPC 正态分布质量看板',
      visualAestheticEn: 'Piece-level genealogy birth certificate charts and real-time SPC quality distribution',
      efficiencyGain: '质量客诉缺陷根因追溯从 3 天缩短至 10 秒以内，大幅减少召回损失',
      efficiencyGainEn: 'Quality defect root-cause investigations slashed from 3 days to under 10 seconds',
      managementRigor: '关键工位扭矩/压力曲线物理防错锁死，满足汽车 IATF 16949 严苛认证',
      managementRigorEn: 'Poka-Yoke interlocks for torque and pressure complying with IATF 16949 standards'
    },
    summary: '全面梳理 MES 十一大核心功能模块：生产排程、派工执行、批次物料追溯、设备 OEE 统计及现场防错防呆机制。',
    summaryEn: 'Exhaustive breakdown of the 11 core MESA modules: dynamic dispatch, Lot genealogy, OEE metrics, and error-proofing Poka-Yoke.',
    content: `### 1. ISA-95 核心功能模型
MES 位于承上启下的第三层 (Level 3 MOM - Manufacturing Operations Management)，负责弥合计划层 (ERP) 与物理执行层 (PLC/SCADA) 之间的数字鸿沟。

> [!NOTE]
> 依据 IEC/ISO 62264 (ISA-95) 国际标准，MES 是实现单件产品“数字出生证明”与 4M1E（人、机、料、法、环）全息追溯的枢纽。

### 2. 核心数学模型：设备综合效率 (OEE) 实时计算
在现代离散与流程制造车间中，OEE 是评估产线健康度的核心数学度量：

$$\\text{OEE} = \\text{Availability (可用率)} \\times \\text{Performance (表现指数)} \\times \\text{Quality (质量良率)}$$

具体分解公式如下：

$$\\text{Availability} = \\frac{\\text{实际运行时间 } T_{\\text{operating}}}{\\text{计划生产时间 } T_{\\text{planned}}}$$

$$\\text{Performance} = \\frac{\\text{标准节拍时间 } T_{\\text{ideal}} \\times \\text{总产出量 } N_{\\text{total}}}{\\text{实际运行时间 } T_{\\text{operating}}}$$

$$\\text{Quality} = \\frac{\\text{合格品产出量 } N_{\\text{good}}}{\\text{总产出量 } N_{\\text{total}}}$$

### 3. MES 十大核心功能矩阵

| 子系统模块 | 现场业务职责 | 核心数据输入/输出 |
| :--- | :--- | :--- |
| **APS 有限排产** | 平衡瓶颈机台负荷与交期 | 销售工单 $\\rightarrow$ 工位级作业单 |
| **批次物料追溯** | 扫码防错与批次正反向追溯 | 批次条码 (Lot No) $\\leftrightarrow$ 工位 |
| **电子批记录 (eBR)** | 记录每件产品真实工艺加工参数 | 传感器扭矩/温压曲线 $\\rightarrow$ 数字档案 |
| **SPC 统计过程控制** | 实时计算工序能力指数 $C_p$ 与 $C_{pk}$ | 测量实测值 $\\rightarrow$ 趋势正态分布 |

### 4. 关键实施挑战与防错策略
> [!WARNING]
> 切忌将 MES 当作单纯的“数据报表系统”。若现场未与 PLC/条码枪建立闭环连锁控制，操作工漏扫或延误填报将导致工单反冲数据严重失真。`,
    contentEn: `### 1. The ISA-95 MOM Functional Model
Manufacturing Execution Systems (Level 3 MOM) bridge the gap between enterprise planning (ERP) and real-time shopfloor execution (PLC/SCADA).

> [!NOTE]
> Per IEC/ISO 62264 (ISA-95), MES serves as the single source of truth for full piece-level genealogy tracking across 4M1E dimensions.

### 2. Mathematical Foundation: Overall Equipment Effectiveness (OEE)
OEE represents the gold standard metric for evaluating manufacturing productivity:

$$\\text{OEE} = \\text{Availability} \\times \\text{Performance} \\times \\text{Quality}$$

Mathematical decompositions:

$$\\text{Availability} = \\frac{T_{\\text{operating}}}{T_{\\text{planned}}}, \\quad \\text{Performance} = \\frac{T_{\\text{ideal}} \\times N_{\\text{total}}}{T_{\\text{operating}}}, \\quad \\text{Quality} = \\frac{N_{\\text{good}}}{N_{\\text{total}}}$$

### 3. Core Functional Subsystems Matrix

| Subsystem | Shopfloor Responsibility | Data I/O Flow |
| :--- | :--- | :--- |
| **APS Finite Scheduling** | Balances bottleneck machine constraints | Work Orders $\\rightarrow$ Station Dispatches |
| **Lot Genealogy** | Barcode Poka-Yoke & forward/backward trace | Lot Numbers $\\leftrightarrow$ Workstation |
| **Electronic Batch Records** | Stores telemetry curves per workpiece | Torque/Pressure Telemetry $\\rightarrow$ Archive |
| **Real-Time SPC** | Computes Process Capability $C_p$ and $C_{pk}$ | Dimension Probes $\\rightarrow$ Distribution |

### 4. Field Implementation & Poka-Yoke
> [!WARNING]
> Do not treat MES merely as a reporting tool. Without hardware interlocking to PLC and barcode scanners, delayed manual entries will corrupt ERP inventory backflush calculations.`,
  },

  // Embedded Hardware Articles
  {
    id: 'hw-art-1',
    title: '自研工业级 8 通道热电偶温度采集板卡：硬件电路设计与光耦磁隔离全记录',
    titleEn: 'Custom 8-Channel Industrial Thermocouple DAQ: Hardware Circuit Design & Magnetic Isolation',
    category: 'embedded',
    categoryEn: 'Embedded Hardware & PCB',
    tags: ['嵌入式硬件', 'PCB设计', '光耦隔离', 'Modbus-RTU', 'STM32', 'KaTeX公式'],
    tagsEn: ['Embedded Hardware', 'PCB Design', 'Isolation', 'Modbus-RTU', 'STM32', 'KaTeX'],
    date: '2025-08-15',
    readTime: '10 min',
    readTimeEn: '10 min read',
    author: '工业4.0架构师',
    authorEn: 'Indu4 Architect',
    starred: true,
    cover: {
      src: '/images/article-covers/hw-art-1.webp',
      altZh: '带隔离信号路径的多层热电偶采集板卡构图',
      altEn: 'A layered thermocouple acquisition board with isolated signal paths'
    },
    valueOutcomes: {
      visualAesthetic: '严谨的 4 层沉金 PCB 3D 走线丝印与实时 8 通道温度采集波形',
      visualAestheticEn: 'High-precision 4-layer 3D PCB layout and real-time 8-channel temperature curves',
      efficiencyGain: '采集响应延迟 <5ms，测温精度高达 ±0.25°C，数据刷新率提升 10 倍',
      efficiencyGainEn: 'Sub-5ms response with ±0.25°C accuracy, 10x higher telemetry refresh rate',
      managementRigor: '核心测控板卡 100% 自主可控，单板 BOM 采购成本较进口品牌降低 50%+',
      managementRigorEn: '100% proprietary hardware IP reducing per-unit BOM procurement costs by over 50%'
    },
    summary: '针对注塑模具与热处理炉多点高精度温控需求，自研 4 层沉金 PCB、MAX31855 热电偶冷端补偿及 RS485 磁隔离保护电路。',
    summaryEn: 'Complete hardware design for an 8-channel high-precision thermocouple data acquisition board with 4-layer gold immersion PCB, MAX31855, and magnetic isolation.',
    content: `### 1. 工业现场电磁干扰 (EMI) 痛点
大功率加热管与变频器附近存在严重的共模干扰与高频浪涌。普通消费级 ADC 会发生严重零点漂移或击穿。

> [!IMPORTANT]
> 板卡采用 ADuM1201 高速数字磁隔离器与 B0505S 隔离电源，实现高达 $2500\\text{ V}_{\\text{rms}}$ 的电气隔离耐压，彻底切断地环路。

### 2. 热电偶物理机理与热电势方程 (Seebeck Effect)
热电偶测量基于塞贝克效应，其产生的热电势 $V_{\\text{emf}}$ 与热端温度 $T_{\\text{hot}}$ 及冷端参考温度 $T_{\\text{cold}}$ 满足积分关系：

$$V_{\\text{emf}} = \\int_{T_{\\text{cold}}}^{T_{\\text{hot}}} S_{AB}(T) \\, dT \\approx \\alpha \\cdot (T_{\\text{hot}} - T_{\\text{cold}})$$

其中 $\\alpha$ 为 K 型热电偶在常温下的塞贝克系数（约为 $41.27\\ \\mu\\text{V}/^\\circ\\text{C}$）。

### 3. 一阶 RC 抗混叠低通滤波设计
前端差分信号接入 MAX31855 芯片前，需通过对称 RC 低通滤波滤除射频杂波。截止频率 $f_c$ 设计公式为：

$$f_c = \\frac{1}{2\\pi \\cdot (2R) \\cdot C_{\\text{diff}}}$$

当选取 $R = 100\\ \\Omega,\\ C_{\\text{diff}} = 0.1\\ \\mu\\text{F}$ 时：

$$f_c = \\frac{1}{2\\pi \\times 200 \\times 10^{-7}} \\approx 7.96\\text{ kHz}$$

### 4. 嵌入式 STM32 固件驱动核心逻辑
\`\`\`c
// MAX31855 SPI 14-bit 温度解析与断线故障诊断
float MAX31855_ReadTemperature(uint8_t channelIndex) {
    uint32_t rawData = SPI_Read32(channelIndex);
    
    // 检查第 16 位 Fault 标志
    if (rawData & (1 << 16)) {
        if (rawData & (1 << 0)) Log_Error("Thermocouple Open Circuit (断线)");
        if (rawData & (1 << 1)) Log_Error("Short to GND (对地短路)");
        if (rawData & (1 << 2)) Log_Error("Short to VCC (对电源短路)");
        return -999.0f;
    }
    
    // 提取高 14 位热端温度 (0.25°C / LSB)
    int16_t tempRaw = (int16_t)((rawData >> 18) & 0x3FFF);
    if (rawData & (1 << 31)) { // 负温符号扩展
        tempRaw |= 0xC000;
    }
    return tempRaw * 0.25f;
}
\`\`\`

### 5. 实施收益与性能指标
- 8 通道轮询扫描周期 $< 12\\text{ ms}$
- 测温分辨率达到 $0.25^\\circ\\text{C}$，全量程精度达到 $\\pm 0.5^\\circ\\text{C}$`,
    contentEn: `### 1. Solving Severe Shopfloor EMI & Ground Loops
High-power induction heaters and VFDs generate massive common-mode noise and ground bounce.

> [!IMPORTANT]
> The design incorporates ADuM1201 digital isolators and B0505S isolated converters to guarantee $2500\\text{ V}_{\\text{rms}}$ galvanic isolation.

### 2. Physics & Seebeck Thermoelectric Equation
Thermocouple telemetry relies on Seebeck thermoelectric generation:

$$V_{\\text{emf}} = \\int_{T_{\\text{cold}}}^{T_{\\text{hot}}} S_{AB}(T) \\, dT \\approx \\alpha \\cdot (T_{\\text{hot}} - T_{\\text{cold}})$$

where $\\alpha \\approx 41.27\\ \\mu\\text{V}/^\\circ\\text{C}$ for Type-K couples.

### 3. Anti-Aliasing Differential RC Filter
Cutoff frequency formulation:

$$f_c = \\frac{1}{2\\pi \\cdot (2R) \\cdot C_{\\text{diff}}} \\approx 7.96\\text{ kHz}$$

### 4. Firmware Driver
\`\`\`c
float MAX31855_ReadTemperature(uint8_t channelIndex) {
    uint32_t rawData = SPI_Read32(channelIndex);
    if (rawData & (1 << 16)) return -999.0f; // Fault detected
    int16_t tempRaw = (int16_t)((rawData >> 18) & 0x3FFF);
    return tempRaw * 0.25f;
}
\`\`\``
  },
  {
    id: 'hw-art-2',
    title: '我做了一个可以用手机控制的直流电机驱动器',
    titleEn: 'I Built a Phone-Controlled Brushed DC Motor Driver',
    category: 'embedded',
    categoryEn: 'Embedded Hardware & Motor Control',
    tags: ['ESP32-S3', '有刷直流电机', 'BLE', '电机驱动', 'INA226', '霍尔采集'],
    tagsEn: ['ESP32-S3', 'Brushed DC Motor', 'BLE', 'Motor Driver', 'INA226', 'Hall Sensing'],
    date: '2026-08-30',
    readTime: '12 min',
    readTimeEn: '12 min read',
    author: '我',
    authorEn: 'I',
    starred: false,
    valueOutcomes: {
      visualAesthetic: '同一移动界面同时呈现母线电压、电流、功率、霍尔脉冲和趋势曲线。',
      visualAestheticEn: 'One mobile interface presents bus voltage, current, power, Hall pulses, and trend curves together.',
      efficiencyGain: 'BLE 让手机可以在不切换到设备热点的情况下完成本地控制与状态观察。',
      efficiencyGainEn: 'BLE allows local control and observation without switching the phone to a device hotspot.',
      managementRigor: '正文明确区分当前实现、样机观察和后续计划，方便复核事实边界。',
      managementRigorEn: 'The record separates current implementation, prototype observations, and future plans for review.'
    },
    summary: '我记录一套有刷直流电机控制样机：手机通过微信小程序和 BLE 完成启停、调速与状态查看，控制板同步采集电气量和霍尔脉冲。文章把已实现功能、联调观察和后续设想分开说明。',
    summaryEn: 'A first-person record of a brushed DC motor prototype: a WeChat mini program uses BLE for start, stop, speed adjustment, and status viewing while the controller acquires electrical values and Hall pulses. Implemented behavior, observations, and future ideas are kept separate.',
    content: `### 这是什么？

这是我制作的一套有刷直流电机控制系统。它把电机驱动电路、ESP32-S3 控制器和微信小程序连接在一起：手机负责操作和查看状态，控制板负责接收指令、驱动电机并采集运行数据。

### 它实现了什么？

当前样机可以完成电机启停、PWM 调速、正反转切换，以及母线电压、电流、功率和霍尔脉冲数据采集。运行数据通过 BLE 发送到微信小程序，并以数字和实时曲线显示。

### 它用起来方便吗？

使用时不需要连接设备创建的 Wi-Fi 热点，也不需要输入 IP 地址。给设备供电后，在微信小程序中选择并连接对应的 BLE 设备，就能在同一页面完成控制和状态查看。实际连接速度和通信延迟会受到手机型号、系统状态及现场无线环境影响，因此这里不承诺固定连接时间或绝对延迟。

### 实际使用过程

我本次测试的流程是：

1. 给控制板和电机样机供电。
2. 打开微信小程序，扫描并选择对应的 BLE 设备。
3. 连接成功后设置方向和 PWM 输出。
4. 启动电机，观察电压、电流、功率、霍尔脉冲和趋势曲线。
5. 完成本次观察后停止电机，并断开电源。

这是原型测试，不是可直接用于生产现场的安全结论。接线或改线前需要断开电源，测试时使用限流电源和合适的负载，并根据电机、功率级和现场防护条件安排操作。

### 系统由哪些部分组成

先用比较直白的方式说明各部分职责：

- ESP32-S3 是控制板上的协调者，接收手机命令，安排 PWM 和数据采集，并把状态通过 BLE 发回手机。
- H 桥和功率级负责把控制信号变成电机两端的电流方向与输出。当前样机使用 IR2104 栅极驱动器和 MOSFET 功率器件，正反转时会插入短暂的中性区。
- INA226 像一只放在电源通路上的电表，用于读取母线电压和电流，再由软件得到功率信息。
- 霍尔信号提供脉冲反馈，PCNT 负责硬件计数，避免由 CPU 持续轮询每个脉冲。
- BLE 是手机和控制板之间的近距离通信通道；微信小程序负责连接设备、下发控制并呈现数字和曲线。

这些描述对应当前样机的功能链路。器件额定值、保护配合和最终应用等级仍需要结合完整电路、负载和测试记录判断。

### 为什么最终选择 BLE

我最初尝试在同一块控制板上同时开启 Wi-Fi SoftAP 和 BLE，让手机既能连设备热点又能使用小程序。实际联调时，我观察到部分手机和现场组合出现热点握手反复、BLE 指令需要重试的情况。这是本次原型的观察，不表示所有 SoftAP 状态都会不稳定。

Wi-Fi 和 BLE 都会使用 2.4GHz 射频资源，需要由芯片的共存机制进行时分安排。当热点维护、连接握手和 BLE 数据交换同时发生时，时间片分配会影响这次测试中的交互表现。我参考了 [Espressif 的 RF 共存指南](https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-guides/coexist.html)，把这件事作为系统边界来处理，而不是把某一次手机现象写成普遍定律。

在当前方案中，我关停了 SoftAP，只保留 BLE 作为小程序的本地通道。这样使用时不必让手机切换到设备热点，也不需要填写 IP 地址；连接速度和通信延迟仍会随手机型号、系统状态和无线环境变化。

### 开发过程中解决的问题

#### 内存压力

**现象**：同时运行 FreeRTOS 任务、BLE 通信和界面数据缓冲时，片上可用堆空间承受了明显压力，偶发的连接或任务异常需要进一步排查。

**判断**：所选开发板或模组提供了可用的 PSRAM，ESP-IDF 将它作为外部 SPI RAM 管理，适合承接一部分需要较大空间的分配。当前资料没有给出足够的具体模组身份信息，所以我不把容量和芯片内部结构写成确定结论。

**修改**：在 ESP-IDF 配置中启用外部 SPI RAM 初始化和分配路径，并检查哪些缓冲可以放到这块外部内存；同时保留任务栈、实时控制和异常路径的片上资源检查。

**当前结果**：本次样机运行中的动态分配压力得到缓解，BLE 和界面缓冲可以继续联调；不同固件版本和板卡配置仍需要单独复核。

#### 遥测数据有噪声

**现象**：电机 PWM 斩波让电流采样出现开关纹波，手机上的电流、功率数字和曲线不够稳定。

**判断**：问题同时涉及功率级噪声、INA226 转换设置、采样电阻和 UI 更新节奏，不能只靠把某一个寄存器写成固定值来概括。

**修改**：根据采样电阻、预期最大电流和所需的 Current_LSB 重新核对 INA226 的校准与转换设置；软件侧使用 EMA 做平滑，并保留原始值与平滑值的区分。这里不沿用草稿中未经推导的固定分辨率或固定平均次数。

**当前结果**：在本次负载观察中，数字和曲线的可读性有所改善；采样误差、负载变化和不同功率级条件仍需要更多数据验证。

#### 图表量程跳动

**现象**：刚开始采集时，低电流曲线容易贴近图表顶部；历史窗口变化后，纵轴基准又会突然改变。

**判断**：历史队列预填的零值与刚产生的非零值同时存在时，最小值和最大值的跨度会放大归一化位置；当旧零值退出窗口后，备用量程逻辑又可能让基准跳动。

**修改**：电流曲线固定以零作为下边界，并按实际最大值使用有限的阶梯量程；对接近零跨度的窗口保留稳定的备用范围，不让单个新样本直接决定整张图的比例。

**当前结果**：本次连续采样中，曲线位置比原先更容易阅读；这只是当前算法和测试窗口下的结果，不能替代更长时间和更多负载条件的验证。

### 原理与关键设定

- 控制链路用 PWM 调节输出，启停由状态逻辑管理；方向切换前保留短暂中性区，降低功率级直接换向的风险。这个间隔应结合器件、负载和保护设计确认。
- INA226 的电流分辨率不是脱离电路就能固定下来的数字。它取决于采样电阻、预期最大电流、Current_LSB 和校准寄存器之间的关系。我以 [TI 的 INA226 数据手册](https://www.ti.com/lit/ds/symlink/ina226.pdf) 作为寄存器和换算关系的官方参考。
- 霍尔脉冲由 PCNT 做硬件计数，作用是减少连续 CPU 轮询；它不等于 CPU 完全不参与，也不自动把脉冲数变成已经标定的转速或绝对位置。
- FreeRTOS 负责把控制、通信和数据处理拆成任务；PSRAM 由 ESP-IDF 作为外部 SPI RAM 管理，使用时仍要考虑访问方式、生命周期和实时路径。
- EMA 只负责让遥测显示更容易观察，不能替代电流保护、堵转判断或安全认证。PWM、采样转换和 UI 刷新设定也必须以当前功率级和负载测试为依据。

### 当前限制与后续计划

当前样机仍有这些明确边界：

- 霍尔数据目前主要是脉冲计数，不代表已经完成速度标定，也不提供绝对位置结论。
- BLE 本地控制已经用于本次样机联调，但手机兼容性、无线环境和长期连接表现仍需要更多组合测试。
- W5500、S7-1500 和 Modbus TCP 目前都属于后续集成方向，不是这篇记录中的已实现功能。
- 闭环速度或位置控制、保护测试、EMC 测试、温升测试和长时间运行测试，都需要建立测试条件、判定标准和记录后再下结论。

### 参考资料

- [Espressif ESP-IDF RF coexistence guide](https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-guides/coexist.html)：用于理解 Wi-Fi 与 BLE 共享射频资源时的共存机制。
- [Texas Instruments INA226 datasheet](https://www.ti.com/lit/ds/symlink/ina226.pdf)：用于核对采样、电流换算和校准寄存器关系。`,
    contentEn: `### What is it?

I made a brushed DC motor control system. It connects a motor power stage, an ESP32-S3 controller, and a WeChat mini program: the phone handles operation and status viewing while the controller receives commands, drives the motor, and acquires operating data.

### What does it implement?

The current prototype supports motor start and stop, PWM output adjustment, direction switching, and acquisition of bus voltage, current, power, and Hall pulse data. The data is sent to the WeChat mini program over BLE and shown as numeric values and live curves.

### Is it convenient to use?

The phone does not need to join a device-created Wi-Fi hotspot or accept an IP address. After powering the prototype, I select and connect to the corresponding BLE device in the WeChat mini program, then use the same page for control and status viewing. Connection speed and communication latency depend on the phone model, system state, and local wireless environment, so I do not promise a fixed connection time or absolute latency.

### Actual use

My test flow was:

1. Power the controller and motor prototype.
2. Open the WeChat mini program and scan for the corresponding BLE device.
3. Select and connect to the device, then set direction and PWM output.
4. Start the motor and observe voltage, current, power, Hall pulses, and trend curves.
5. Stop the motor after the observation and disconnect power.

This is prototype testing, not a production safety conclusion. I disconnect power before wiring or rewiring, use a current-limited supply and a suitable load, and operate according to the motor, power-stage, and enclosure conditions.

### What the system is made of

In everyday terms, the parts have these jobs:

- The ESP32-S3 is the coordinator on the controller board. It receives phone commands, schedules PWM and data acquisition, and sends status back over BLE.
- The H-bridge and power stage turn control signals into current direction and output at the motor. The current prototype uses an IR2104 gate driver and MOSFET power devices, with a short neutral interval before direction changes.
- The INA226 is like a meter placed in the supply path. It reads bus voltage and current, and software derives the power value.
- The Hall signal provides pulses. PCNT counts them in hardware so the CPU does not have to poll every pulse continuously.
- BLE is the nearby communication path, while the WeChat mini program connects to the device, sends control commands, and presents numeric values and curves.

These descriptions match the current prototype path. Device ratings, protection coordination, and application class still depend on the complete circuit, load, and test record.

### Why I chose BLE

I first tried running Wi-Fi SoftAP and BLE on the same controller so the phone could use a device hotspot and the mini program at the same time. During prototype integration, I observed repeated hotspot handshakes and occasional BLE command retries with some phone and environment combinations. This is an observation from this prototype, not a claim that every SoftAP state is unstable.

Wi-Fi and BLE share 2.4GHz RF resources and rely on a coexistence mechanism to schedule time. When hotspot maintenance, connection handshakes, and BLE telemetry happen together, time allocation can affect the interaction seen in a particular test. I used [Espressif's RF coexistence guide](https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-guides/coexist.html) to frame this as a system boundary rather than a universal rule.

The current design disables SoftAP and keeps BLE as the mini program's local channel. The phone therefore does not need to switch to a device hotspot or enter an IP address; connection speed and communication latency still vary with the phone, system state, and wireless environment.

### Problems solved during development

#### Memory pressure

**Phenomenon**: Running FreeRTOS tasks, BLE communication, and UI buffers together put visible pressure on on-chip heap space, and occasional connection or task anomalies needed further investigation.

**Judgment**: The selected board or module provides usable PSRAM, which ESP-IDF manages as external SPI RAM and which can hold some larger allocations. The available record does not identify the exact module sufficiently, so I do not turn a capacity or module identity into a fixed claim.

**Change**: I enabled the external SPI RAM initialization and allocation path in ESP-IDF, checked which buffers could use that memory, and kept task stacks, real-time control, and exception paths under on-chip resource review.

**Current result**: Dynamic-allocation pressure was eased during this prototype run, allowing BLE and UI-buffer integration to continue; other firmware versions and board configurations still need separate checks.

#### Noisy telemetry

**Phenomenon**: PWM chopping introduced switching ripple into current measurement, making current and power values and curves harder to read on the phone.

**Judgment**: The issue involves power-stage noise, INA226 conversion settings, the shunt, and UI update cadence. It cannot be summarized by writing one fixed register value.

**Change**: I rechecked INA226 calibration and conversion settings against the shunt, expected maximum current, and required Current_LSB. The software side uses EMA smoothing while retaining the distinction between raw and smoothed values. I did not carry forward the draft's unsupported fixed resolution or fixed averaging count.

**Current result**: Numeric and curve readability improved in this load observation; sampling error, load transitions, and different power-stage conditions still require more data.

#### Chart-range jumping

**Phenomenon**: At the beginning of acquisition, a low-current curve could sit near the top of the chart; after the history window changed, the vertical scale could move suddenly.

**Judgment**: Prefilled zeros and newly acquired non-zero values coexist in the history queue, which enlarges the normalization span. When old zeros leave the window, fallback range logic can change the baseline again.

**Change**: I kept zero as the lower boundary of the current chart and used finite step ranges based on the observed maximum. A stable fallback range remains for near-zero spans so one new sample does not decide the scale of the whole chart.

**Current result**: The curve was easier to read during this continuous-sampling run; this result belongs to the current algorithm and test window and is not a universal guarantee.

### Principles and key settings

- The control path uses PWM output adjustment and state logic for start and stop. It keeps a short neutral interval before direction switching to reduce direct reversal stress on the power stage; the interval must be confirmed against the device, load, and protection design.
- INA226 current resolution is not a circuit-independent constant. It depends on the shunt, expected maximum current, Current_LSB, and the calibration register relationship. I use [TI's INA226 datasheet](https://www.ti.com/lit/ds/symlink/ina226.pdf) as the official reference for conversion and calibration.
- Hall pulses are counted by PCNT in hardware, reducing continuous CPU polling. This does not mean that the CPU is never involved, and pulse counts are not automatically calibrated speed or absolute position.
- FreeRTOS separates control, communication, and data-processing tasks. ESP-IDF manages PSRAM as external SPI RAM, and its use still needs review of access patterns, lifetime, and real-time paths.
- EMA makes telemetry easier to observe; it does not replace current protection, stall judgment, or safety validation. PWM, conversion, and UI-refresh settings must remain tied to the actual power stage and load tests.

### Current limitations and next steps

The current prototype has these boundaries:

- Hall data is currently pulse-count data. It is not a completed speed calibration and does not provide an absolute-position conclusion.
- BLE local control was used in this prototype integration, but phone compatibility, wireless conditions, and long-duration connection behavior need more combinations of testing.
- W5500, S7-1500, and Modbus TCP are future integration directions, not implemented functions in this record.
- Closed-loop speed or position control, protection tests, EMC tests, temperature-rise tests, and long-duration operation tests require defined conditions, acceptance criteria, and records before conclusions can be made.

### References

- [Espressif ESP-IDF RF coexistence guide](https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-guides/coexist.html): background for Wi-Fi and BLE shared-RF coexistence.
- [Texas Instruments INA226 datasheet](https://www.ti.com/lit/ds/symlink/ina226.pdf): reference for shunt measurement, current conversion, and calibration.
`
  },
  {
    id: 'it-digital-assets-1',
    title: '当软件不再稀缺：重新理解数字资产与开发者平民化',
    titleEn: 'When Software Is No Longer Scarce: Rethinking Digital Assets and Developer Democratization',
    category: 'ai_it',
    categoryEn: 'AI & IT Foundations',
    tags: ['数字资产', '无形资产', '开发者平民化', 'AI辅助开发', '治理'],
    tagsEn: ['Digital Assets', 'Intangible Assets', 'Developer Democratization', 'AI-Assisted Development', 'Governance'],
    date: '2026-08-31',
    readTime: '18 min',
    readTimeEn: '18 min read',
    author: '我',
    authorEn: 'I',
    starred: false,
    summary: '一个真正理解问题的人，已经可以借助无代码工具、AI 编程助手或智能体做出小型可运行工具；但从原型走向可靠产品，验证、维护、数据权利和责任边界反而更重要。本文把广义数字资产、组织性无形资产与金融数字资产分开，再用短期试验、长期能力和分层资源建议判断这股变化的真实价值。',
    summaryEn: 'A person who understands a real problem can now use no-code tools, AI coding assistants, or agents to make a small runnable tool. The distance to a prototype is shorter, but verification, maintenance, data rights, and accountability matter more when a prototype becomes a reliable product. This article separates operational, organizational, and financial digital assets, then evaluates the change through short-term experiments, long-term capability, and resource guidance by scale.',
    content: `### 一个普通人已经可以“制造软件”
如果一个人真正理解一个反复出现的问题，现在不必先成为专业工程师，才有机会把想法变成一个小工具。借助无代码工具、AI 编程助手或智能体，普通人可以把表格流程、查询页面、提醒规则或内部小助手做成一个能运行的原型。

这件事缩短了“我知道问题”到“我能试用一个解决方案”之间的距离。它不会自动变成可靠产品：数据是否正确、权限是否合适、异常是否可处理、版本是否可回退，都还要有人负责。原型能跑，只说明想法获得了第一次反馈。

我认为真正重要的变化也不是软件工程消失了，而是更多人可以参与建造。参与者增加以后，验证和维护会变成更显眼的瓶颈：谁定义成功，谁检查结果，谁在工具失效时接住业务，往往比第一版代码如何生成更重要。

### 数字资产究竟是什么
我在本文使用“数字资产”时，先说生产和组织能力，再说金融工具。它不是一个只指向代币的词，也不是把所有线上文件都贴上价值标签。

1. **运营型数字资产**：软件、数据集、模型、领域知识库、可复用工作流、API、自动化规则和持续维护的文档。它们的价值在于让某种工作可以重复、改进、协作或被可靠地调用。
2. **知识产权与组织资产**：知识产权、品牌、设计、客户信任、分发渠道、社区、流程知识，以及受训练的组织能力。这些资产经常分散在人员、流程和关系里，未必能用一个文件代表。
3. **金融数字资产**：加密资产和受监管的代币化资产或权利。它是更窄的金融分支，不是本文默认使用的含义；讨论它时必须把价格波动、发行人、托管、适用规则和投资决定另行处理。

因此，文件、提示词、数据集或代码仓库不会自动成为资产。它至少要通过六个问题的检查：权利和所有权清晰；上下文和来源可信；可复用或能形成持续能力；有人可以维护和更新；价值或避免成本可以被观察；访问、安全、合规和生命周期可治理。缺少其中一项时，我更愿意把它叫作材料、草稿或待治理资源，而不是成熟资产。

### 什么条件让数字内容成为资产
六项检查不是会计准则，也不是给任何内容估值的公式，而是我用来判断“留下这个东西是否值得”的工程门槛。

- **权利和所有权清晰**：知道数据、模型、代码、品牌或文档可以由谁使用、修改、授权和撤回。
- **上下文和来源可信**：记录它从哪里来、对应哪个版本、适用于什么场景，以及哪些部分只是推测。
- **可复用或能形成持续能力**：内容不只解决一次性问题，还能被流程、接口、训练或决策重复使用。
- **有人可以维护和更新**：明确负责人、更新触发条件、弃用方式和故障反馈入口。
- **价值或避免成本可以被观察**：不必先发明一个漂亮的 ROI 数字，但要能观察采用率、可靠性、节省的重复劳动或避免的错误。
- **访问、安全、合规和生命周期可治理**：谁能访问、如何审计、如何备份、如何删除、如何应对敏感数据与法规要求，都应有边界。

这个标准解释了为什么一个很短的自动化规则可能比一大堆散落的生成文本更有价值：前者有上下文、责任和更新路径，后者可能只是暂时的输出。

### 开发者平民化改变了什么
开发者平民化不是从“不会写代码”直接跳到“自主生产系统”，而是一条连续的参与路径。电子表格和宏让业务人员先把重复计算自动化；低代码和无代码把表单、审批、数据连接与简单工作流变得更容易；AI 辅助开发再把自然语言、代码补全、测试草稿和调试建议放进同一循环；自主智能体则尝试拆解任务、调用工具并根据反馈继续执行。

这条路径扩大了参与者的范围，也让领域知识更容易进入原型。但平民化并没有抹平原型与生产工程之间的差异。原型追求快速验证假设，生产工程还要处理边界条件、可观测性、性能、兼容性、权限、备份、升级、回滚、供应链和事故责任。

当最初的代码生成变便宜，稀缺性就会转移到问题定义、领域上下文、数据权利、架构、集成、验证、安全、维护、责任归属和分发。代码仍然重要，只是代码不再是唯一需要投入判断的地方。

### 被降低的是开发门槛，不是工程责任
“能生成”与“能负责”是两种能力。AI 可以帮助一个人快速得到页面、查询、接口或自动化脚本，但它不知道现场流程里哪个字段有法律或安全含义，也不会自动承担数据泄露、错误通知、错误决策或停机后的责任。

我会把参与者分成三种状态来观察：

- **探索者**：可以用工具表达问题、做出原型、收集反馈，重点是明确边界，不把原型当成承诺。
- **维护者**：能管理版本、测试、权限、数据来源、运行日志和回滚路径，让小工具拥有可持续的工作方式。
- **生产责任方**：需要对外部用户、敏感数据、支付、安全、合规或运营依赖负责，必须引入专业工程、审核和正式生命周期控制。

NIST 的安全软件开发框架提醒我，降低创建摩擦并不会移除安全开发实践。验证也不只包括“页面能打开”：它包括需求是否正确、数据是否有权使用、输出是否可复核、失败时是否安全，以及谁会在长期维护它。

### 两个概念为什么在 AI 时代汇合
数字资产与开发者平民化会在 AI 时代汇合，是因为 AI 同时降低了产出初稿的成本，也提高了对上下文、数据和组织流程的需求。没有可信数据、领域知识和可复用流程，模型生成的代码只是一次性回答；有了明确权利、版本、测试和维护，它才可能沉淀为运营型数字资产。

#### 证据与现实检查
WIPO 2026 的口径需要被完整保留：在它覆盖的 29 个经济体样本中，2025 年无形投资超过 10 万亿美元；软件和数据库是较快增长的无形资产类别之一。这个样本不等于每个经济体，也不能直接推出某个项目一定有商业价值。

DORA 2025 把 AI 描述为组织既有优势和弱点的放大器，回报更多取决于底层组织系统，而不是工具单独存在。Stack Overflow 2025 的 AI 调查也显示，46% 的受访者不信任 AI 工具输出的准确性，信任者为 33%，这支持保留人工验证，但不能据此说 AI 没有用。

GitHub Octoverse 2025 用“每秒加入一名新开发者”和 AI 推动 TypeScript 等趋势描述平台生态的变化。平台参与度、语言选择或账号增长可以说明参与扩大，却不能等同于专业能力、生产可靠性或责任承担能力。Microsoft 关于 Power Platform 卓越中心的材料属于厂商指导和案例语境：它强调治理、环境策略、可复用组件、专家支持、权限与数据管理，以及开发、测试、生产之间的生命周期，而不是一条对所有组织都成立的万能证明。

NIST SSDF 把安全开发实践组织成准备组织、保护软件、产出安全软件和响应漏洞等组别，并强调要按风险、成本、可行性和资源调整。对开发者平民化来说，正确的结论是创建更容易了，但安全、来源、权限、测试和漏洞响应仍然需要被设计。

OECD 2025 观察到市场参与者和政策制定者对代币化有很强兴趣，但当前采用仍然稀少，并且加密资产与受监管的代币化资产之间的区分更清楚。BIS 2025 则把代币化描述为把现实或金融资产的权利记录放到可编程平台，并把消息、对账和资产转移组合起来；它同时强调制度信任、公共权威与金融完整性仍是核心。技术能改变流程摩擦，不会自动替代治理。

### 短期：未来 12—24 个月应该关注什么
短期我建议积极关注，但只做有边界的试验，不做不加区分的迁移。优先挑选低到中等风险、重复发生、结果可观察的工作：内部资料检索、结构化报告、工单草拟、数据清洗、规则提醒和不直接驱动物理设备的辅助工具。

每个试验都应在开始前写清楚问题、输入、允许的工具、人工复核点、停止条件和负责人。衡量时看采用率、错误率、处理时间、重复劳动是否减少、用户是否愿意持续使用，而不是只看生成了多少页面或多少行代码。任何涉及敏感数据、外部用户、支付、安全或运营依赖的原型，都应在进入关键流程前升级到专业工程评审。

### 长期：未来 3—10 年应该投入什么
长期更值得投入的是可拥有、可复用、可治理并且会随使用而学习的能力：有权利边界的数据、能被复用的工作流、维护中的软件、可信的分发渠道、组织学习和把非专业建造者纳入治理的能力。

这不意味着专业开发者会消失，也不意味着所有组织都会走向同一种代币化经济。专业开发者的价值会更多体现在架构、验证、系统整合、可靠性、安全和复杂责任上；领域人员则更深地参与问题定义、数据准备和反馈。长期差距可能来自谁能把一次输出变成可维护、可复核、会复利的生产能力。

### 个人、小团队与大企业如何配置资源
下面是我的建议起点，不是行业标准或普遍预算比例。时间容量、风险等级和组织成熟度不同，表格应按实际情况调整。

| 角色 | 短期投入 | 长期投入 | 主要风险 | 停止或升级条件 |
| --- | --- | --- | --- | --- |
| 个人 | 优先投入时间而不是资金；选择一个真实且反复出现的问题，做小型试验。 | 做并维护一到三个自有、可复用资产，留下来源、版本和使用说明。 | 把敏感数据放进未批准的工具；把投机性加密资产当成能力建设的一部分。 | 出现外部用户、敏感数据、支付、安全或持续运营依赖时，寻求专业复核。 |
| 小团队 | 做一个或两个流程试点，由业务负责人、领域专家和技术复核人共同评估。 | 投入代码仓库、测试、可复用组件、数据权利、文档和支持责任。 | 试点变成影子系统，重复建设数据孤岛，没人接手维护。 | 出现外部用户、敏感数据、支付、安全或运营依赖时，升级到专业工程。 |
| 大企业 | 选择多个受控用例，覆盖不同风险等级，保留人工复核与明确的业务所有权。 | 建立中央治理与联邦式开发者协作，使用批准的连接器和模型、身份与访问控制、资产清单、数据血缘、审计、安全软件开发生命周期和卓越中心。 | 只统计产出量，忽略采用率、可靠性、生命周期成本和跨部门责任。 | 关键流程、监管要求或跨工厂依赖出现时，先完成治理与专业评审再扩展。 |

个人的优先级通常是时间而不是资金；小团队的核心不是采购更多席位，而是让一个或两个流程有人负责；大企业的难点则是把分散的创造力放进统一的身份、数据和生命周期边界里。资源配置的目的不是追逐工具数量，而是让有效的输出进入可维护的工作系统。

### 哪些投入容易变成泡沫
有几类投入很容易看起来繁忙，却没有形成能力：

- **购买订阅却没有选择真实且反复出现的问题**：席位数量增长不等于工作被改善。
- **把提示词或生成代码直接当成资产**：如果没有上下文、权利、测试、版本和维护人，它们只是暂时输出。
- **复制影子应用和数据孤岛**：每个部门都做一个相似工具，结果是权限、口径和责任彼此分裂。
- **只统计产出量**：页面、流程或代码越多，不代表采用率、可靠性或避免成本更好。
- **把代币价格投机误认为生产性数字能力建设**：金融资产的风险判断不能替代软件、数据、流程和治理建设。
- **让原型在没有所有权或生命周期控制的情况下变成生产关键**：一旦有人依赖它，就必须补齐监控、备份、变更、回滚和退出路径。

我会优先停止那些没有真实用户、没有负责人、没有可观察结果或无法说明数据权利的投入；如果工具触及更高风险边界，则升级评审，而不是用更多生成量掩盖问题。

### 我的判断
我的判断是，数字资产的核心不在于给更多文件贴上“资产”标签，而在于把权利、上下文、复用、维护、价值和治理连成一条可验证的链。开发者平民化的核心也不在于人人都要转行写软件，而在于让真正理解问题的人可以更早参与建造，同时让专业工程责任更清楚。

未来的差距，主要不会发生在“能不能生成代码的人”和“不能生成代码的人”之间，而会发生在个人和组织能不能把数字输出变成可信、可维护、会复利的生产能力之间。

### 参考资料
- [WIPO World Intangible Investment Highlights 2026](https://www.wipo.int/web-publications/world-intangible-investment-highlights-2026/en/key-trends-and-insights.html)
- [DORA State of AI-assisted Software Development 2025](https://dora.dev/research/2025/dora-report/)
- [Stack Overflow Developer Survey 2025 — AI](https://survey.stackoverflow.co/2025/ai)
- [GitHub Octoverse 2025](https://github.blog/octoverse/)
- [Microsoft Power Platform Center of Excellence guidance](https://learn.microsoft.com/en-us/power-platform/guidance/adoption/coe)
- [NIST Secure Software Development Framework](https://csrc.nist.gov/projects/ssdf)
- [OECD Tokenisation of assets and distributed ledger technologies in financial markets](https://www.oecd.org/en/publications/tokenisation-of-assets-and-distributed-ledger-technologies-in-financial-markets_40e7f217-en.html)
- [BIS Annual Economic Report 2025, Chapter III](https://www.bis.org/publ/arpdf/ar2025e3.htm)
`,
    contentEn: `### An ordinary person can now “make software”
If a person genuinely understands a recurring problem, they no longer need to become a professional engineer before trying a solution. With no-code tools, AI coding assistants, or agents, an ordinary person can turn a spreadsheet routine, a lookup page, a reminder rule, or a small internal helper into a runnable prototype.

That shortens the distance between “I understand the problem” and “I can try a solution.” It does not automatically make a reliable product: data quality, permissions, failure handling, rollback, and ownership still need deliberate work. A runnable prototype is evidence that an idea has received an initial test, not evidence that production obligations have disappeared.

The important change is not that software engineering goes away. More people can participate in building, and verification and maintenance become more visible bottlenecks. Who defines success, checks the result, responds when the tool fails, and owns the long tail often matters more than how the first code was generated.

### What digital assets actually are
In this article, “digital assets” starts with production and organizational capability, then distinguishes financial instruments. It is not a synonym for tokens, and not every online file deserves an asset label.

1. **Operational digital assets**: software, datasets, models, domain knowledge bases, reusable workflows, APIs, automation rules, and maintained documentation. Their value is the ability to repeat, improve, coordinate, or reliably invoke work.
2. **Intellectual and organizational assets**: intellectual property, brands, design, customer trust, distribution channels, communities, process knowledge, and trained organizational capability. These are often spread across people, processes, and relationships rather than represented by one file.
3. **Financial digital assets**: crypto-assets and regulated tokenized claims. This is a narrower financial branch and not the default meaning in this article; it requires separate treatment of volatility, issuers, custody, applicable rules, and personal financial decisions.

In practical terms, a file, prompt, dataset, or code repository is not automatically an asset. I use six tests: rights and ownership are clear; context and provenance are trustworthy; it is reusable or creates continuing capability; someone can maintain and update it; value or avoided cost can be observed; access, security, compliance, and lifecycle are governable. When one of these is missing, I would call the item material, a draft, or an ungoverned resource rather than a mature asset.

### What makes digital content an asset
These six tests are not accounting rules and not a valuation formula. They are my engineering threshold for deciding whether keeping and maintaining a piece of content is worthwhile.

- **Rights and ownership are clear**: the permitted users, editors, licensors, and revocation path are known.
- **Context and provenance are trustworthy**: origin, version, intended setting, and uncertain parts are recorded.
- **It is reusable or creates continuing capability**: it can be used by a process, interface, training loop, or decision more than once.
- **Someone can maintain and update it**: an owner, update trigger, deprecation path, and feedback channel exist.
- **Value or avoided cost can be observed**: adoption, reliability, avoided rework, or fewer errors can be observed without inventing a universal ROI number.
- **Access, security, compliance, and lifecycle are governable**: access, audit, backup, deletion, sensitive-data handling, and regulatory boundaries are designed.

This is why a short automation rule with context, ownership, and an update path can be more valuable than a large pile of disconnected generated text.

### What developer democratization changes
Developer democratization is not a jump from “cannot code” to “can ship production systems.” It is a continuum. Spreadsheets and macros first let business users automate repeated calculations; low-code and no-code tools lower the cost of forms, approvals, data connections, and simple workflows; AI-assisted coding brings natural language, completion, test drafts, and debugging suggestions into one loop; autonomous agents then attempt to decompose tasks, call tools, and continue from feedback.

This continuum expands participation and lets domain context enter prototypes earlier. It does not erase the difference between prototyping and production engineering. Production still requires boundary conditions, observability, performance, compatibility, permissions, backups, upgrades, rollback, supply-chain review, and accountable ownership.

When initial code generation becomes cheaper, scarcity moves toward problem definition, domain context, data rights, architecture, integration, verification, security, maintenance, accountability, and distribution. Code still matters; it is simply no longer the only place where judgment and investment are required.

### The threshold is lower, not the engineering responsibility
“Can generate” and “can be accountable” are different capabilities. AI can help someone obtain a page, query, interface, or automation draft quickly. It does not know which field carries safety or legal significance in a local process, and it does not automatically own the consequences of a data leak, wrong notification, wrong decision, or outage.

I find it useful to distinguish three states:

- **Explorer**: expresses a problem, makes a prototype, and collects feedback while keeping claims bounded.
- **Maintainer**: manages versions, tests, permissions, data provenance, logs, and rollback so a small tool has a sustainable operating path.
- **Production owner**: takes responsibility for external users, sensitive data, payments, safety, compliance, or operational dependence and brings in professional engineering, review, and formal lifecycle controls.

NIST’s secure software guidance reinforces that lower creation friction does not remove secure-development practices. Verification is not just “the page opens”; it asks whether the requirement is right, the data is authorized, the output is reviewable, failure is safe, and someone will maintain the system.

### Why the two ideas converge in the AI era
Digital assets and developer democratization converge in the AI era because AI lowers the cost of producing a first output while increasing the need for context, data, and organizational process. Without trusted data, domain knowledge, and reusable workflows, generated code is a one-off answer. With rights, versions, tests, and maintenance, it can become an operational digital asset.

#### Evidence and reality check
The WIPO 2026 scope matters: across the 29 economies covered in its sample, intangible investment exceeded USD 10 trillion in 2025, and software and databases were among the faster-growing intangible categories. That sample is not every economy, and it cannot by itself establish the commercial value of any specific project.

DORA’s 2025 report describes AI as an amplifier of existing organizational strengths and weaknesses; returns depend more on the underlying organizational system than on tools in isolation. Stack Overflow’s 2025 AI survey reports that 46% of respondents actively distrust the accuracy of AI-tool output while 33% trust it, with only a small fraction reporting high trust. That supports human verification; it does not prove that AI is ineffective.

GitHub’s Octoverse 2025 highlights a new developer joining GitHub every second and AI driving changes in language and tool choices. Platform participation, language preference, or account growth can signal broader participation, but they do not prove professional competence, production reliability, or accountability. Microsoft’s Power Platform Center of Excellence material is vendor guidance and case-context evidence: it points to governance, environment strategy, reusable components, expert support, identity and data management, and a lifecycle spanning development, testing, and production. It is not universal proof for every organization.

NIST’s SSDF organizes secure-development practices around preparing the organization, protecting the software, producing well-secured software, and responding to vulnerabilities. It also emphasizes adjusting practices to risk, cost, feasibility, and resources. The practical lesson for democratization is that creating is easier, while security, provenance, permission, testing, and vulnerability response still need design.

The OECD’s 2025 report notes strong interest in tokenisation while adoption remains scarce, and it draws a clearer distinction between crypto-assets and regulated tokenized assets. The BIS 2025 chapter describes tokenisation as recording claims on real or financial assets on a programmable platform and integrating messaging, reconciliation, and asset transfer. It also keeps institutional trust, public authority, and financial integrity at the center. Better transaction plumbing does not remove governance.

### Short term: What to focus on in the next 12–24 months
In the short term, I recommend active attention with bounded experiments, not indiscriminate migration. Start with recurring, low-to-medium-risk workflows whose outcomes can be observed: internal retrieval, structured reporting, work-order drafts, data cleaning, rule-based reminders, and assistance that does not directly drive physical equipment.

Before each experiment, define the problem, inputs, permitted tools, human review points, stop conditions, and accountable owner. Measure adoption, error rate, handling time, reduced rework, and continued use rather than only generated pages or lines of code. When external users, sensitive data, payments, safety, or operational dependence appear, a prototype should move to professional engineering review before it enters a critical workflow.

### Long term: What to invest in over the next 3–10 years
Over a longer horizon, the durable investments are owned data with clear rights, reusable workflows, maintained software, trusted distribution, organizational learning, and the ability to govern nonprofessional builders.

This does not mean professional developers disappear, and it does not imply a guaranteed tokenized economy. Professional developers will remain important for architecture, verification, integration, reliability, security, and complex accountability; domain people will participate more deeply in problem definition, data preparation, and feedback. The durable gap may be between those who can turn an output into trusted, maintained, compounding production capability and those who cannot.

### How individuals, small teams, and large enterprises should allocate resources
My suggested starting point is an author view, not an industry standard or a universal budget ratio. Time capacity, risk, and organizational maturity should change the table.

| Role | Short-term investment | Long-term investment | Main risks | Stop or escalate when |
| --- | --- | --- | --- | --- |
| Individual | Prioritize time before capital; select one real recurring problem and run a small experiment. | Create and maintain one to three owned, reusable assets with provenance, versions, and usage notes. | Put sensitive data into unapproved tools; treat speculative crypto exposure as capability building. | When external users, sensitive data, payments, safety, or operational dependence appear, seek professional review. |
| Small team | Run one or two workflow pilots with a business owner, domain expert, and technical reviewer. | Invest in repositories, tests, reusable components, data rights, documentation, and support ownership. | Let a pilot become shadow applications and data silos with no maintainer. | When external users, sensitive data, payments, safety, or operational dependence appear, move to professional engineering. |
| Large enterprise | Choose several controlled use cases across risk levels with human review and explicit business ownership. | Establish central governance with federated makers, approved connectors and models, identity and access controls, asset inventory, lineage, audit, secure SDLC, and a Center of Excellence. | Measure output volume while ignoring adoption, reliability, lifecycle cost, and cross-functional accountability. | When critical workflows, regulatory requirements, or multi-plant dependencies appear, complete governance and professional review before scaling. |

For an individual, the priority is usually time before capital. For a small team, the core is ownership of one or two workflows rather than more seats. For a large enterprise, the challenge is placing distributed creativity inside consistent identity, data, and lifecycle boundaries. The point is not tool count; it is an operating system in which useful output can be maintained.

### What investments are likely to become bubbles
Several investments can look busy without building capability:

- **Buying subscriptions without selecting a real recurring problem**: more seats do not prove better work.
- **Treating prompts or generated code as durable assets without context, rights, tests, or maintenance**: the output may be temporary.
- **Duplicating shadow applications and data silos**: each department builds a similar tool and fragments permissions, definitions, and ownership.
- **Measuring output volume rather than adoption, reliability, or avoided cost**: more pages, flows, or code do not automatically create value.
- **Confusing token price speculation with building productive digital capability**: financial risk judgment is not a substitute for software, data, process, or governance.
- **Letting a prototype become production-critical without ownership or lifecycle controls**: monitoring, backup, change, rollback, and exit paths are still required.

The two recurring traps are buying subscriptions without selecting a real recurring problem and measuring output volume rather than adoption, reliability, or avoided cost.

I would stop an investment when it has no real user, no accountable owner, no observable outcome, or no explainable data right. When the risk boundary rises, the next step is review and escalation, not more generated volume.

### My judgment
My judgment is that digital assets are not created by labeling more files as assets. They are created when rights, context, reuse, maintenance, value, and governance form a verifiable chain. Developer democratization is not a demand that everyone become a software specialist; it is an invitation for people who understand real problems to participate earlier while professional responsibility becomes clearer.

The future gap is not primarily between people who can and cannot generate code. It is between people and organizations that can or cannot turn digital output into trusted, maintained, compounding production capability.

### References
- [WIPO World Intangible Investment Highlights 2026](https://www.wipo.int/web-publications/world-intangible-investment-highlights-2026/en/key-trends-and-insights.html)
- [DORA State of AI-assisted Software Development 2025](https://dora.dev/research/2025/dora-report/)
- [Stack Overflow Developer Survey 2025 — AI](https://survey.stackoverflow.co/2025/ai)
- [GitHub Octoverse 2025](https://github.blog/octoverse/)
- [Microsoft Power Platform Center of Excellence guidance](https://learn.microsoft.com/en-us/power-platform/guidance/adoption/coe)
- [NIST Secure Software Development Framework](https://csrc.nist.gov/projects/ssdf)
- [OECD Tokenisation of assets and distributed ledger technologies in financial markets](https://www.oecd.org/en/publications/tokenisation-of-assets-and-distributed-ledger-technologies-in-financial-markets_40e7f217-en.html)
- [BIS Annual Economic Report 2025, Chapter III](https://www.bis.org/publ/arpdf/ar2025e3.htm)
`
  }
];

export const INITIAL_PLC_COMMITS: PlcCommit[] = [
  {
    id: 'c-108',
    hash: 'a9f23e1',
    message: 'feat(Openness): 自动化批量生成 8 条产线温控 PID 参数数据块 DB_ZoneTemp',
    messageEn: 'feat(Openness): Auto-generate DB_ZoneTemp PID parameter datablocks for 8 lines',
    author: '陈工 (Automation Lead)',
    date: '2025-08-20 14:32',
    branch: 'main',
    changedFiles: [
      {
        filename: 'DB_ZoneTemp_Line1.db',
        type: 'DB',
        status: 'added',
        additions: 48,
        deletions: 0,
        diffBefore: '// 空文件',
        diffAfter: `DATA_BLOCK "DB_ZoneTemp_Line1"
{ S7_Optimized_Access := 'TRUE' }
VERSION : 0.1
VAR 
   Kp : Real := 2.45; // 比例增益
   Tn : Time := T#14s; // 积分时间
   Tv : Time := T#1s; // 微分时间
   Setpoint : Real := 185.0; // 设定温度 ℃
   AlarmHighLimit : Real := 210.0;
   AlarmLowLimit : Real := 160.0;
END_VAR
BEGIN
END_DATA_BLOCK`
      },
      {
        filename: 'FB_ZonePidControl.scl',
        type: 'FB',
        status: 'modified',
        additions: 12,
        deletions: 3,
        diffBefore: `// 旧版本积分限制
#stat_IntegralSum := LIMIT(MN := -50.0, IN := #stat_IntegralSum + #i_Error, MX := 50.0);`,
        diffAfter: `// 新增抗积分饱和与死区抑制 (Deadband Suppression)
IF ABS(#i_Error) < 0.3 THEN
    #i_Error := 0.0; // 死区滤波
END_IF;
#stat_IntegralSum := LIMIT(MN := -80.0, IN := #stat_IntegralSum + (#i_Error * #i_CycleTime), MX := 80.0);`
      }
    ]
  },
  {
    id: 'c-107',
    hash: '7c40b82',
    message: 'fix(Safety): 修复主轴伺服急停连锁触发后的复位时序缺陷',
    messageEn: 'fix(Safety): Fix spindle servo reset timing defect following emergency stop trigger',
    author: '陈工 (Automation Lead)',
    date: '2025-08-18 09:15',
    branch: 'hotfix/safety-interlock',
    changedFiles: [
      {
        filename: 'FB_SpindleSafetyInterlock.scl',
        type: 'FB',
        status: 'modified',
        additions: 8,
        deletions: 2,
        diffBefore: `IF #i_ResetCmd THEN
    #q_AxisEnable := TRUE;
END_IF;`,
        diffAfter: `// 必须先确认急停回路已闭合且无主轴过载报警，方可上升沿复位使能
IF #i_ResetCmd AND #i_EStopRelayClosed AND NOT #i_SpindleDriveFault THEN
    #q_AxisEnable := TRUE;
    #stat_FaultLatched := FALSE;
END_IF;`
      }
    ]
  }
];

export const INITIAL_PLC_BLOCKS: PlcBlock[] = [
  {
    id: 'blk-1',
    name: 'FB_MotorDrive_VFD',
    type: 'FB',
    language: 'SCL',
    size: '4.2 KB',
    lastModified: '2025-08-20',
    opennessExported: true,
    content: `FUNCTION_BLOCK "FB_MotorDrive_VFD"
{ S7_Optimized_Access := 'TRUE' }
VAR_INPUT
   i_Start : Bool;
   i_Stop : Bool;
   i_SpeedSP : Real;
END_VAR
VAR_OUTPUT
   q_Running : Bool;
   q_ActualSpeed : Real;
END_VAR
BEGIN
   IF #i_Start AND NOT #i_Stop THEN
       #q_Running := TRUE;
       #q_ActualSpeed := #i_SpeedSP;
   ELSIF #i_Stop THEN
       #q_Running := FALSE;
       #q_ActualSpeed := 0.0;
   END_IF;
END_FUNCTION_BLOCK`
  },
  {
    id: 'blk-2',
    name: 'DB_ProductionBatchParams',
    type: 'DB',
    language: 'DB',
    size: '8.6 KB',
    lastModified: '2025-08-19',
    opennessExported: true,
    content: `DATA_BLOCK "DB_ProductionBatchParams"
{ S7_Optimized_Access := 'TRUE' }
VAR
   BatchID : String[32] := 'BATCH-2025-08-01';
   TargetSpeed : Real := 1450.0;
   PressureLimit : Real := 6.5; // Bar
   HeaterZone1_SP : Real := 185.0;
END_VAR
BEGIN
END_DATA_BLOCK`
  }
];

export const INITIAL_HARDWARE_PROJECTS: HardwareProject[] = [
  {
    id: 'hw-1',
    title: 'ThermoMod-8 工业级 8 通道热电偶温度采集模块 (100% 自研)',
    titleEn: 'ThermoMod-8 Industrial 8-Ch Thermocouple DAQ Board (100% In-House)',
    type: 'custom_designed',
    mcu: 'STM32G070RBT6 (ARM Cortex-M0+ @ 64MHz)',
    description: '针对注塑机模温与动力电池充放电热管理场景设计，具备 2500V 磁隔离与硬件抗干扰滤波。',
    descriptionEn: 'Engineered for injection molding mold temperature and battery pack thermal validation with 2500V magnetic isolation.',
    specs: {
      voltage: 'DC 9V ~ 36V (宽压工业输入，内置防反接与 1500W TVS)',
      interfaces: ['RS-485 (Modbus-RTU 标准从站协议)', 'CAN 2.0B 工业总线', 'Type-C 调试与固件升级'],
      pcbLayers: 4,
      dimensions: '105mm × 75mm × 22mm (标准 35mm 导轨卡扣安装)',
      samplingRate: '8 通道轮询采样周期 50ms (精度 ±0.5℃)',
      protection: '工业三防漆 + 磁隔离 + TVS 浪涌防护 (IEC 61000-4-5 Level 4)'
    },
    status: 'Mass Production',
    tags: ['4层PCB', 'STM32', 'Modbus-RTU', '光耦磁隔离', 'FreeRTOS'],
    schematicSummary: '采用 B0505S 隔离电源切断地回路噪声，ADuM1201 高速磁隔离芯片保护 MCU 串口；前端配有 RC 差分滤波与瞬态抑制二极管。',
    pinoutSummary: [
      'Pin 1-16: 8 对 K/J 型热电偶差分信号输入 (TC1+ ~ TC8-)',
      'Pin 17-18: RS-485 差分对 (A / B) 带终端 120Ω 跳线电阻',
      'Pin 19-20: 工业 24V 供电输入 (VCC / GND)',
      'SWD 接口: PA13 (SWDIO) / PA14 (SWCLK) 在线仿真引脚'
    ],
    firmwareStack: 'FreeRTOS v10 + 自研 Modbus 状态机 + 均值卡尔曼滤波算法',
    sampleCode: `// FreeRTOS 采样任务
void vTaskTemperatureSample(void *pvParameters) {
    TickType_t xLastWakeTime = xTaskGetTickCount();
    for(;;) {
        for(uint8_t ch = 0; ch < 8; ch++) {
            float rawTemp = Read_MAX31855_Channel(ch);
            // 卡尔曼一维平滑滤波
            g_fChannelTemp[ch] = Kalman_Filter_Update(&s_KalmanFilter[ch], rawTemp);
        }
        // 更新 Modbus 保持寄存器 (Holding Registers)
        Update_Modbus_Registers();
        vTaskDelayUntil(&xLastWakeTime, pdMS_TO_TICKS(50));
    }
}`
  },
  {
    id: 'hw-2',
    title: 'EdgeLink-ESP32 工业物联网无线协议网关 (开源深度二次开发)',
    titleEn: 'EdgeLink-ESP32 IIoT Gateway (Deep Open-Source Derivative)',
    type: 'opensource_derivative',
    mcu: 'ESP32-S3-WROOM-1 (Dual-Core 240MHz, 8MB PSRAM)',
    description: '基于开源硬件架构进行二次工业加固重构，将现场 Modbus/PLC 信号实时转换为 MQTT Sparkplug B 与 OPC UA 协议上报。',
    descriptionEn: 'Deep hardware and firmware re-engineering on open ESP32 platform, translating shopfloor Modbus/PLC to MQTT Sparkplug B & OPC UA.',
    specs: {
      voltage: 'DC 12V ~ 24V',
      interfaces: ['以太网 RJ45 (W5500 硬件 SPI)', 'Wi-Fi 802.11 b/g/n', '双路 RS-485 隔离串口', 'MicroSD 离线数据缓存'],
      pcbLayers: 4,
      dimensions: '88mm × 65mm × 20mm',
      protection: 'IP40 铝合金导轨外壳'
    },
    status: 'Testing',
    tags: ['ESP32-S3', 'MQTT-Sparkplug', 'FreeRTOS', 'W5500', '开源二次开发'],
    schematicSummary: '在开源 ESP32 核心板基础上重新布线，增加电源滤波去耦电容阵列，隔离 RS485 驱动芯片采用 MAX13487 自动流控。',
    pinoutSummary: [
      'SPI Bus (W5500 以太网): SCK(GPIO18), MISO(GPIO19), MOSI(GPIO23), CS(GPIO5)',
      'UART1 (RS485-A): TX(GPIO17), RX(GPIO16)',
      'UART2 (RS485-B): TX(GPIO4), RX(GPIO36)'
    ],
    firmwareStack: 'ESP-IDF v5.1 + CoreMQTT + Sparkplug B Payload C Encoder',
    sampleCode: `// Sparkplug B 消息打包与发布
void publish_sparkplug_birth() {
    org_eclipse_tahu_protobuf_Payload payload;
    get_payload(&payload, true);
    // 注入节点指标
    add_metric(&payload, "Line1/MotorSpeed", METRIC_DATA_TYPE_FLOAT, &g_motorSpeed);
    add_metric(&payload, "Line1/Pressure", METRIC_DATA_TYPE_FLOAT, &g_pressure);
    esp_mqtt_client_publish(mqtt_client, "spBv1.0/FactoryA/NBIRTH/EdgeLink01", (char*)buffer, len, 0, 0);
}`
  }
];

export const INITIAL_FUTURE_CARDS: FutureCard[] = [
  {
    id: 'f-1',
    title: '数字孪生 3D 虚拟调试 (Virtual Commissioning)',
    titleEn: 'Digital Twin 3D Virtual Commissioning',
    category: '数字孪生与仿真',
    categoryEn: 'Digital Twin & Simulation',
    status: 'In Research',
    description: '采用 NX MCD 与 SIMIT 建立机械运动学模型，与 TIA Portal PLC 程序进行硬件在环 (HiL) 虚拟联调。',
    descriptionEn: 'Building mechanical kinematic models in NX MCD & SIMIT for HiL virtual commissioning with TIA Portal PLC code.',
    techStack: ['NX MCD', 'SIMIT', 'PLCSIM Advanced', 'Three.js'],
    targetMilestone: '2026 Q4 完成整条装配线虚拟试车',
    iconName: 'Box'
  },
  {
    id: 'f-2',
    title: 'TSN 时间敏感网络与 PROFINET over TSN 工业总线',
    titleEn: 'TSN (Time-Sensitive Networking) & PROFINET over TSN',
    category: '下一代工业通信',
    categoryEn: 'Next-Gen Industrial Comms',
    status: 'Planning',
    description: '预研 IEEE 802.1Qbv 时间感知整形器机制，探索 IT/OT 流量在单根以太网缆线上的微秒级确定性混合传输。',
    descriptionEn: 'Researching IEEE 802.1Qbv time-aware shapers for deterministic microsecond IT/OT deterministic convergence.',
    techStack: ['IEEE 802.1Qbv', 'PROFINET TSN', 'C++ Linux RT-Preempt'],
    targetMilestone: '2027 Q1 搭建 TSN 抖动捕获实验平台',
    iconName: 'Network'
  },
  {
    id: 'f-3',
    title: 'Edge AI 视觉缺陷检测与轻量化 YOLO 部署',
    titleEn: 'Edge AI Vision Defect Inspection with Lightweight YOLO',
    category: '边缘机器视觉',
    categoryEn: 'Edge Machine Vision',
    status: 'In Research',
    description: '在英伟达 Jetson 边缘工控机上部署 TensorRT 优化的缺陷检测模型，通过 S7-1500 触发光电并毫秒级回传良率。',
    descriptionEn: 'Deploying TensorRT-optimized defect models on Jetson Orin with sub-10ms PLC trigger & defect classification.',
    techStack: ['YOLOv10', 'TensorRT', 'OpenCV', 'OPC-UA'],
    targetMilestone: '2026 Q3 完成电芯表面划痕在线检测',
    iconName: 'Eye'
  }
];

// Digital Twin Reality vs Hype Data
export const DIGITAL_TWIN_COMPARISONS: DigitalTwinComparisonItem[] = [
  {
    dimension: '模型本质与核心支撑',
    dimensionEn: 'Model Essence & Core Foundation',
    hype: '单纯 3D Max/Blender 渲染的美观厂房模型，无刚体重量、摩擦系数与运动学规律',
    hypeEn: 'Pure 3D cosmetic graphics, no mass, friction, or physics equations',
    reality: '基于物理机理方程、运动学副 (Joints)、惯性张量与动力学特性的高保真工程模型',
    realityEn: 'High-fidelity engineering models with kinematics, inertia tensors & dynamics',
    engineeringApproach: 'NX Mechatronics Concept Designer (MCD) + ANSYS 多物理场仿真',
    engineeringApproachEn: 'NX MCD + ANSYS Multiphysics'
  },
  {
    dimension: '数据交互与闭环控制',
    dimensionEn: 'Data Flow & Closed-Loop Control',
    hype: '单向读取几个传感器数值贴在 3D 浮窗上，无法将指令下发给设备',
    hypeEn: 'One-way static data tags on 3D HUD, cannot control equipment',
    reality: '毫秒级双向交互：虚拟传感器触发真实 PLC 逻辑，PLC 驱动虚拟伺服执行动作',
    realityEn: 'Millisecond bidirectional HiL: Virtual sensors feed real PLC, PLC drives virtual actuators',
    engineeringApproach: 'PLCSIM Advanced 共享内存通讯 + SIMIT 物理信号仿真',
    engineeringApproachEn: 'PLCSIM Adv Shared Memory + SIMIT Behavioral Simulation'
  },
  {
    dimension: '实际工业商业价值',
    dimensionEn: 'True Industrial Business Value',
    hype: '展厅接待面子工程，花费数百万元但产线工程师完全不用',
    hypeEn: 'Expensive showroom showcase, useless for shopfloor engineers',
    reality: '虚拟调试提前排查 95% 软件缺陷与机械干涉，现场调试时间缩短 60% 以上',
    realityEn: 'Virtual commissioning catches 95% bugs before steel cutting, cutting site time by 60%',
    engineeringApproach: '在设备机械加工同时进行代码编写与虚拟试车',
    engineeringApproachEn: 'Concurrent engineering: Write & verify code before machining'
  },
  {
    dimension: '预测性与工况推演',
    dimensionEn: 'Predictive Prognostics & What-If Analysis',
    hype: '只能回放过去已发生的数据，无法预测未来',
    hypeEn: 'Only replays historical data, zero predictive ability',
    reality: '结合退化机理与现场时序，推演设备剩余寿命 (RUL) 与极限工况承载',
    realityEn: 'Combines degradation models & live telemetry to predict Remaining Useful Life',
    engineeringApproach: '数字孪生时序模型 + 机器学习寿命预测算法',
    engineeringApproachEn: 'Physics-informed neural networks (PINNs) + RUL estimators'
  }
];

// ERP - MES Integration Steps
export const ERP_MES_FLOW_STEPS: ErpMesFlowStep[] = [
  {
    step: 1,
    level: 'Level 4 ERP',
    title: '销售订单与物料需求计划 (MRP)',
    titleEn: 'Sales Order & MRP Run',
    description: '根据客户交付周期与安全库存，运行 MRP 计算原料采购建议与总装生产订单。',
    descriptionEn: 'Calculates material requisitions and overall production orders based on demand.',
    dataExchanged: '生产订单号, 目标物料料号, 计划总产量, 计划交期'
  },
  {
    step: 2,
    level: 'Level 3 MES',
    title: '高级排产 (APS) 与工单下发',
    titleEn: 'Advanced Planning & Scheduling (APS)',
    description: '结合机台当前健康状态、模具齐套率及物料批次，分解为工序级派工单 (Work Order)。',
    descriptionEn: 'Decomposes plant order into station-level dispatches based on machine OEE & tooling readiness.',
    dataExchanged: '工序号, 指定机台编号, 操作人员资质, SOP 工艺指导书'
  },
  {
    step: 3,
    level: 'SCADA L2/L3 boundary',
    title: '工位防错防呆与参数下装',
    titleEn: 'Poka-Yoke & Recipe Download',
    description: '扫码枪校验物料条码，确认无误后通过 PLC 通信将配方参数（温控/压力/力矩）下发。',
    descriptionEn: 'Scans raw materials, validates lot genealogy, downloads recipe parameters to PLC.',
    dataExchanged: '配方参数包 (Recipe DB), 批次追溯条码 (Lot ID)'
  },
  {
    step: 4,
    level: 'Level 2 control',
    title: '硬实时加工与过程曲线采集',
    titleEn: 'Realtime Machining & Curve Ingestion',
    description: 'PLC 执行闭环控制，以 10ms 频率采集扭矩/压力/温度时序曲线并打上工件批次标签。',
    descriptionEn: 'PLC executes deterministic motion control, tagging 10ms process curves to work-in-progress.',
    dataExchanged: '实时 I/O 状态, 毫秒级质量波形, 生产计数'
  },
  {
    step: 5,
    level: 'Level 3 MES',
    title: '质量判定、过站记录与电子档案',
    titleEn: 'Quality Inspection & Genealogy Record',
    description: '判定良品/不良品，绑定单个工件的完整“数字出生证明”，自动触发返工或放行。',
    descriptionEn: 'Validates tolerances, binds complete digital birth certificate (Genealogy), routes pass/fail.',
    dataExchanged: '良品数, 报废数, 缺陷代码 (Defect Code), 实际耗时'
  },
  {
    step: 6,
    level: 'Level 4 ERP',
    title: '完工报工、实绩反冲与财务结算',
    titleEn: 'Production Backflush & Cost Settlement',
    description: 'MES 异步触发 ERP 接口：自动扣减原材料库存、增加成品库存、结算人工与机台电费成本。',
    descriptionEn: 'MES calls ERP APIs: decrements raw materials, increments finished goods, settles manufacturing cost.',
    dataExchanged: '反冲物料消耗量, 实际工时 (Labor Hours), 能源消耗量'
  }
];

// Initial Info Clips (资讯摘抄集散地)
export const INITIAL_INFO_CLIPS: InfoClip[] = [
  {
    id: 'clip-1',
    title: '西门子发布 TIA Portal V20：深度融合工业大模型 Copilot 与云端原生编译',
    titleEn: 'Siemens Announces TIA Portal V20: Deep Copilot AI Integration & Cloud Compiler',
    type: 'news',
    url: 'https://www.siemens.com/global/en/products/automation/industry-software/automation-software/tia-portal.html',
    rawContent: '西门子在汉诺威工博会上公布了 TIA Portal V20 的核心升级：正式将生成式 AI Industrial Copilot 引入 PLC 梯形图与 SCL 编程环境，支持自然语言一键生成状态机代码，并开放了 Web API 驱动的无头云端工程编译服务。',
    aiSummary: '西门子将大模型与 TIA Openness 生态深度融合，推动 PLC 编程从手写逻辑向“AI 辅助生成 + Git 协同构建”转型。',
    keyInsights: [
      'Industrial Copilot 原生支持从工艺文本描述生成标准 SCL 代码块',
      '无头云编译器允许在 Docker 容器流水线中执行 PLC 单元测试',
      '大幅降低非标自动化工程师的代码重复劳动'
    ],
    targetModule: 'plc',
    tags: ['Siemens', 'TIA-V20', 'Industrial-AI', 'SCL自动生成'],
    difficulty: 'Intermediate',
    authorOrSource: 'Siemens Industry News',
    addedDate: '2025-08-12',
    knowledgeNodes: ['TIA Portal', 'SCL 自动生成', '工业大模型', '无头 CI/CD', 'PLC 代码审查']
  },
  {
    id: 'clip-2',
    title: 'MIT 评选：为什么 90% 的“3D大屏数字孪生”项目都在第一年被工厂弃用？',
    titleEn: 'MIT Technology Review: Why 90% of 3D Dashboard Digital Twins Fail in Year One',
    type: 'paper',
    url: 'https://www.technologyreview.com/',
    rawContent: 'MIT 制造业数字化调研报告指出：大量制造业客户花费数百万建立基于游戏引擎的 3D 虚拟展厅，但由于缺乏底层 PLC 机理闭环、无法进行工况推演与故障反控，产线一旦发生工装变更，3D 模型便彻底过时，沦为沉没成本。真正的工业数字孪生必须建立在虚拟调试 (Virtual Commissioning) 与多物理场仿真之上。',
    aiSummary: '纯外观 3D 渲染无法带来生产效益，只有具备机理动力学与硬件在环控制的数字孪生才能真正降本增效。',
    keyInsights: [
      '缺乏物理机理的 3D 模型维护成本极高，无法应对产线柔性换线',
      '工业孪生核心在于虚实实时双向通讯与故障仿真 (HiL)',
      '虚拟调试 (Virtual Commissioning) 是目前唯一可被量化证明 ROI 的数字孪生落地点'
    ],
    targetModule: 'digital_twin',
    tags: ['数字孪生', '虚拟调试', 'ROI分析', 'MIT调研'],
    difficulty: 'Advanced',
    authorOrSource: 'MIT Tech Review & IIoT Journal',
    addedDate: '2025-08-16',
    knowledgeNodes: ['数字孪生辨析', '虚拟调试', 'SIMIT', '机理仿真', '产线换线成本']
  },
  {
    id: 'clip-3',
    title: '工业以太网新标杆：OPC UA over TSN 确定性通信延迟压降至 100 微秒以内实测',
    titleEn: 'Industrial Ethernet Benchmark: OPC UA over TSN Sub-100us Latency Benchmarks',
    type: 'tutorial',
    url: 'https://opcfoundation.org/',
    rawContent: 'OPC 基金会与 IEEE TSN 工作组联合发布了针对异构多轴运动控制的 OPC UA PubSub over TSN 实测白皮书。在 100 台跨品牌伺服控制器的严苛环境下，通过 IEEE 802.1Qbv 时间敏感整形，抖动被限制在 1 微秒以内，彻底打破了传统专有总线的厂商锁定壁垒。',
    aiSummary: 'OPC UA over TSN 正在成为统一现场总线与上层 SCADA/MES 通信的终极开放协议。',
    keyInsights: [
      '支持在同一根标准千兆以太网线上混合传输微秒级运动控制与上层 MES 视频流',
      '打破西门子 Profinet、倍福 EtherCAT、三菱 CC-Link 的私有生态壁垒',
      '采用统一的 OPC UA 信息模型，无需做复杂的数据格式转换'
    ],
    targetModule: 'scada',
    tags: ['OPC-UA', 'TSN', '实时以太网', '总线互联'],
    difficulty: 'Advanced',
    authorOrSource: 'OPC Foundation Working Group',
    addedDate: '2025-08-20',
    knowledgeNodes: ['OPC UA', 'TSN 时间敏感网络', 'SCADA 实时链路', '微秒级抖动', '互联互通']
  },
  {
    id: 'clip-4',
    title: 'SAP 与开源 MES 深度集成实战：利用 REST Webhook 与 RabbitMQ 实现工单即时下发',
    titleEn: 'Deep SAP & Open MES Integration: Instant Work Order Dispatch via RabbitMQ & Webhooks',
    type: 'repo',
    url: 'https://github.com/industrial-mesh/sap-mes-connector',
    rawContent: '开源项目 \`sap-mes-connector\` 演示了如何通过 SAP BAPI / IDoc 接口监听生产订单创建事件，将其转化为 JSON 格式推入 RabbitMQ 消息队列，MES 端通过微服务消费并完成工艺 BOM 展开与批次号分配，实现 100ms 内工单下达至现场触摸屏。',
    aiSummary: '展示了现代 IT 微服务架构与传统 ERP/MES 系统的轻量级异步高可用集成方案。',
    keyInsights: [
      '采用消息队列 RabbitMQ 削峰填谷，避免车间网络闪断导致 ERP 订单积压',
      '自动完成 SAP eBOM 向车间 mBOM 的工序属性映射',
      '完工后自动触发反冲接口扣减原材料库存'
    ],
    targetModule: 'erp_cloud',
    tags: ['SAP', 'MES', 'RabbitMQ', 'BOM展开', '系统集成'],
    difficulty: 'Intermediate',
    authorOrSource: 'GitHub / Industrial-Mesh',
    addedDate: '2025-08-22',
    knowledgeNodes: ['ERP 协同', 'MES 工单', 'BOM 转换', 'RabbitMQ 削峰', '库存反冲']
  }
];

// Navigation Bookmarks (工控与研发常用网站导航)
export const INITIAL_NAV_BOOKMARKS: NavBookmark[] = [
  // 1. PLC Automation Vendors & Communities
  {
    id: 'nav-1',
    name: '西门子工业支持中心 (Siemens SIOS)',
    nameEn: 'Siemens Industry Online Support (SIOS)',
    category: 'plc_automation',
    url: 'https://support.industry.siemens.com/',
    description: '官方 TIA Portal、S7-1200/1500、Openness API 编程手册、固件补丁与应用示例大全。',
    descriptionEn: 'Official Siemens manual, firmware updates, Openness API docs and application examples.',
    iconType: 'Cpu',
    tags: ['Siemens', 'TIA-Portal', 'SCL手册', '固件下载'],
    isPopular: true
  },
  {
    id: 'nav-2',
    name: '倍福在线信息系统 (Beckhoff InfoSys)',
    nameEn: 'Beckhoff Information System',
    category: 'plc_automation',
    url: 'https://infosys.beckhoff.com/',
    description: 'TwinCAT 3 软 PLC、EtherCAT 从站开发、C++/IEC 61131-3 库及运动控制权威文档。',
    descriptionEn: 'TwinCAT 3, EtherCAT slave development, CNC/Motion control and C++ library manuals.',
    iconType: 'Layers',
    tags: ['Beckhoff', 'TwinCAT', 'EtherCAT', '软PLC']
  },
  {
    id: 'nav-3',
    name: '汇川技术官方技术中心',
    nameEn: 'Inovance Automation Tech Portal',
    category: 'plc_automation',
    url: 'https://www.inovance.com/',
    description: '国产中大型 PLC、伺服驱动器与变频器通信协议文档及 InoProShop 编程套件。',
    descriptionEn: 'Leading Chinese PLC, servo drive and inverter programming software & documentation.',
    iconType: 'Zap',
    tags: ['汇川', '国产PLC', 'InoProShop', '伺服控制']
  },

  // 2. Protocols & Open Source
  {
    id: 'nav-4',
    name: 'OPC 基金会官方规范 (OPC Foundation)',
    nameEn: 'OPC Foundation Standards',
    category: 'protocols_opensource',
    url: 'https://opcfoundation.org/',
    description: 'OPC Unified Architecture (UA) 规范标准、信息模型定义、C#/Python/Rust 官方开源栈。',
    descriptionEn: 'Official OPC UA standards, information models, and open-source stacks in C#, Python & Rust.',
    iconType: 'Network',
    tags: ['OPC-UA', '工业互联', '信息模型', '开源SDK'],
    isPopular: true
  },
  {
    id: 'nav-5',
    name: 'Eclipse Sparkplug 工业 MQTT 规范',
    nameEn: 'Eclipse Sparkplug B (MQTT for IIoT)',
    category: 'protocols_opensource',
    url: 'https://sparkplug.eclipse.org/',
    description: '为工业现场定义规范化 MQTT Topic 与 Protobuf 负载格式，支持即插即用和离线状态管理。',
    descriptionEn: 'Normalized MQTT Topic & Protobuf payload standard for industrial IoT plug & play.',
    iconType: 'Radio',
    tags: ['MQTT', 'Sparkplug-B', 'IIoT', 'Protobuf']
  },
  {
    id: 'nav-6',
    name: 'Node-RED 工业低代码流引擎',
    nameEn: 'Node-RED Low-Code IoT Engine',
    category: 'protocols_opensource',
    url: 'https://nodered.org/',
    description: '基于事件驱动的轻量级物联网流程编排工具，内置 Modbus、S7、OPC UA 协议节点。',
    descriptionEn: 'Flow-based low-code programming for IIoT wiring devices, APIs and online services.',
    iconType: 'Code2',
    tags: ['Node-RED', '协议转换', '边缘流处理']
  },

  // 3. Embedded & Hardware EDA
  {
    id: 'nav-7',
    name: '立创开源硬件平台 (OSHWHub)',
    nameEn: 'OSHWHub Open Hardware Hub',
    category: 'embedded_eda',
    url: 'https://oshwhub.com/',
    description: '国内最活跃的硬件工程师开源电路、原理图与 PCB 共享社区，支持一键嘉立创打板。',
    descriptionEn: 'Thriving open-source hardware repository with schematics, PCB layouts and BOMs.',
    iconType: 'Cpu',
    tags: ['嘉立创', 'PCB开源', '原理图', '打样']
  },
  {
    id: 'nav-8',
    name: 'ST 意法半导体 STM32 官方社区',
    nameEn: 'STMicroelectronics STM32 Ecosystem',
    category: 'embedded_eda',
    url: 'https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus.html',
    description: 'STM32CubeMX 固件库、HAL 驱动、应用笔记与工业级 Cortex-M 系列 MCU 技术支持。',
    descriptionEn: 'STM32CubeMX, HAL drivers, application notes and Cortex-M industrial MCU resources.',
    iconType: 'ShieldCheck',
    tags: ['STM32', 'CubeMX', 'FreeRTOS', 'MCU']
  },
  {
    id: 'nav-9',
    name: '乐鑫 ESP-IDF 物联网开发框架',
    nameEn: 'Espressif ESP-IDF Documentation',
    category: 'embedded_eda',
    url: 'https://docs.espressif.com/projects/esp-idf/zh_CN/latest/esp32/',
    description: 'ESP32/ESP32-S3 官方 C/C++ 实时操作系统开发框架，全面支持 Wi-Fi/BLE 与工业网关。',
    descriptionEn: 'Official development framework for ESP32 SoC chips, FreeRTOS based with Wi-Fi/BLE.',
    iconType: 'Radio',
    tags: ['ESP32', 'ESP-IDF', 'Wi-Fi网关', '物联网芯片']
  },

  // 4. IIoT & Time-Series DB
  {
    id: 'nav-10',
    name: 'TDengine 涛思数据工业时序库',
    nameEn: 'TDengine Industrial Time-Series Database',
    category: 'iiot_database',
    url: 'https://tdengine.com/',
    description: '专为工业物联网设计的高性能时序数据库，支持“一个设备一张表”与极高写入吞吐率。',
    descriptionEn: 'High-performance time-series database tailored for IIoT with ultra-high write throughput.',
    iconType: 'TrendingUp',
    tags: ['TDengine', '时序数据库', '高频采集', '国产开源'],
    isPopular: true
  },
  {
    id: 'nav-11',
    name: 'EMQX 工业级分布式 MQTT 消息服务器',
    nameEn: 'EMQX Enterprise MQTT Broker',
    category: 'iiot_database',
    url: 'https://www.emqx.com/',
    description: '全球超千万级并发连接的开源 MQTT Broker，原生支持规则引擎与工业时序库持久化。',
    descriptionEn: 'Massively scalable distributed MQTT message broker for massive IIoT connections.',
    iconType: 'Network',
    tags: ['EMQX', 'MQTT-Broker', '高并发', '规则引擎']
  },

  // 5. Industrial AI & Vision
  {
    id: 'nav-12',
    name: 'Ultralytics YOLO 官方视觉模型库',
    nameEn: 'Ultralytics YOLO Vision Suite',
    category: 'ai_vision',
    url: 'https://www.ultralytics.com/',
    description: '工业产线缺陷检测、零件定位与安防识别首选的实时目标检测模型及 TensorRT 导出套件。',
    descriptionEn: 'State-of-the-art computer vision models for industrial defect inspection and sorting.',
    iconType: 'Eye',
    tags: ['YOLO', '缺陷检测', 'TensorRT', '边缘视觉'],
    isPopular: true
  },
  {
    id: 'nav-13',
    name: 'Google AI Studio & Gemini API',
    nameEn: 'Google AI Studio & Gemini API',
    category: 'ai_vision',
    url: 'https://aistudio.google.com/',
    description: '快速原型设计与调用多模态大模型，支持工业现场图纸问答、SOP 分析与多模态故障诊断。',
    descriptionEn: 'Rapid prototyping and multimodal LLM APIs for industrial RAG, SOP & diagnostics.',
    iconType: 'Sparkles',
    tags: ['Gemini', '多模态AI', '工业大模型', 'RAG']
  },

  // 6. Standards & Communities
  {
    id: 'nav-14',
    name: 'ISA 国际自动化协会 (ISA.org)',
    nameEn: 'International Society of Automation (ISA)',
    category: 'standards_community',
    url: 'https://www.isa.org/',
    description: '定义 ISA-95 (MES/MOM 模型)、ISA-88 (批处理控制)、ISA/IEC 62443 (工控网络安全) 的权威标准源头。',
    descriptionEn: 'Authoritative standards body defining ISA-95, ISA-88 batch control and IEC 62443 security.',
    iconType: 'FileText',
    tags: ['ISA-95', 'IEC62443', '国际标准', '工控安全']
  },
  {
    id: 'nav-15',
    name: '中国工控网 (Gongkong.com)',
    nameEn: 'Gongkong Chinese Industrial Portal',
    category: 'standards_community',
    url: 'http://www.gongkong.com/',
    description: '国内历史最悠久的工业自动化门户网站，汇集数万名现场工程师的疑难杂症与实战案例。',
    descriptionEn: 'China’s longest-running industrial automation portal and engineer discussion forum.',
    iconType: 'HelpCircle',
    tags: ['工控论坛', '现场经验', '技术社区']
  }
];

export const PLATFORM_COMPARISON_DATA = [
  {
    name: '通用博客 / 文档站 (Notion / 语雀 / 博客园)',
    pros: '开箱即用，富文本写作顺畅，支持移动端阅读',
    cons: '无法实现在线 PLC SCL 代码 Git Diff 审查，无法运行可交互的 SCADA/MES 仿真器，无法展示硬件 3D/引脚拓扑',
    recommendationScore: '适合日常草稿记录 (70分)'
  },
  {
    name: '代码托管平台 (GitHub / Gitee 仓库)',
    pros: '原生 Git 版本控制，极客工程师认可度高，便于管理开源固件与 C# 插件',
    cons: '对非技术人员（业务、HR、客户）极不友好；无法直观展示 ISA-95 架构图与 SCADA 实时波形动画',
    recommendationScore: '适合存放底层源码 (80分)'
  },
  {
    name: '低代码大屏工具 (DataV / 简道云 / Grafana)',
    pros: '图表丰富，制作 SCADA 看板相对容易',
    cons: '无法承载深度长文与工程思考，无法定制自研硬件展厅，缺乏对 Openness 与 Git 协同的垂直集成',
    recommendationScore: '只能作为局部数据看板 (65分)'
  },
  {
    name: '★ 自建专属工业4.0智造工坊 (本系统 / Web App)',
    pros: '100% 自主定制！同时打通：① SCL/Git 在线审查 ② SCADA-MES 实时联动交互 ③ 自研硬件电路拓扑 ④ 知识网图谱 ⑤ 双视角自适应浏览',
    cons: '需要前期全栈架构设计（但本工程已为你全部搭建完成）',
    recommendationScore: '终极推荐：个人工业品牌护城河 (99分)'
  }
];

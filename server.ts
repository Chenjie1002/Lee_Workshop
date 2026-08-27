import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory store for submitted user issues
interface StoredIssue {
  id: string;
  title: string;
  category: string;
  description: string;
  email?: string;
  urgency: 'normal' | 'urgent' | 'feature_request';
  status: 'Received' | 'In Review' | 'Planned in Sprint';
  createdAt: string;
}

const submittedIssues: StoredIssue[] = [
  {
    id: 'ISSUE-2026-0815-01',
    title: '求出西门子 S7-1500R 冗余 PLC 与 TIA Portal V19 自动切换脚本',
    category: 'plc',
    description: '希望工坊能出一篇关于 S7-1500R 冗余控制器双机热备的心跳检测与 Openness 自动组态手记。',
    email: 'automation_lead@factory.com',
    urgency: 'normal',
    status: 'Planned in Sprint',
    createdAt: '2026-08-15 14:20'
  },
  {
    id: 'ISSUE-2026-0820-02',
    title: '倍福 TwinCAT 3 与 ROS 2 实时通信中间件开发方案',
    category: 'embedded',
    description: '想了解 ADS 协议转 ROS 2 DDS 话题的延迟测试与 C++ 封装实践。',
    email: 'robotics_dev@lab.org',
    urgency: 'urgent',
    status: 'In Review',
    createdAt: '2026-08-20 09:45'
  }
];

// Knowledge base index metadata for prompt grounding and fast retrieval
const SITE_KNOWLEDGE_SUMMARY = `
【Lee的炼金工房 // 工业4.0全栈工程与边缘计算记事本 核心技术库】
网站定位：记录工业4.0全栈工程、边缘计算、工业自动化控制、SCADA实时链路、数字孪生、ERP/MES业务协同与日常效率AI等实践思考与成果归档。

一、核心文章与技术手记库 (Articles Archive)：
1. [plc-1]《基于 TIA Portal Openness API 的 SCL 代码批量生成与自动化工程注入》
   - 领域: PLC & Openness (plc)
   - 标签: OpennessAPI, SCL生成, TIA-Portal, C#二次开发, 工程自动化
   - 核心: Siemens Openness .NET API, C#解析Excel/IO点表批量生成SCL, CI/CD自动编译, 组态效率提升90%。
2. [plc-2]《工业级 PLC 源码 Git-Ops 版本控制与 SimaticML 差异对比实践》
   - 领域: PLC & Openness (plc)
   - 标签: Git-Ops, SimaticML, XML对比, 协同开发, 版本回滚
   - 核心: 避免二进制.zap19代码冲突, 导出XML SimaticML, Myers算法行级Diff, Git分支管理。
3. [scada-1]《基于 OPC UA 与 InfluxDB 的高吞吐 SCADA 时序数据采集与毫秒级存储架构》
   - 领域: SCADA 实时链路 (scada)
   - 标签: OPC-UA, InfluxDB, 时序数据, 高并发, 毫秒存储
   - 核心: OPC UA PubSub模式, 批量Batch Ingestion, Node.js + InfluxDB Line Protocol, WebSocket毫秒级前端波形渲染。
4. [twin-1]《穿透“伪3D大屏”迷雾：基于 SIMIT 与 NX MCD 的物理机理闭环数字孪生》
   - 领域: 数字孪生与演进 (digital_twin)
   - 标签: 数字孪生真伪, SIMIT机理, NX-MCD, 虚拟调试, 动力学建模
   - 核心: 辨析纯3D可视化伪孪生与真实物理闭环孪生, PLCSIM Advanced共享内存, 提前排查95%干涉, 调试周期缩短60%。
5. [erp-1]《打通 ISA-95 鸿沟：SAP ERP / 用友 与 MES 生产工单/BOM 的实时双向闭环》
   - 领域: ERP 工业云 (erp_cloud)
   - 标签: ISA-95, SAP-RFC, MES闭环, 自动扣料反冲, 工业混合云
   - 核心: L4企业规划与L3制造执行协同, BAPI/IDoc/REST API工单下发, 完工报工自动反冲扣减线边仓, 减少WIP积压。
6. [erp-2]《IEC 62443 工业网络安全：OT-IT 跨网段 DMZ 隔离与双宿主反向代理实践》
   - 领域: ERP 工业云 (erp_cloud)
   - 标签: IEC-62443, 工业安全, DMZ隔离, 双宿主代理, 纵深防御
   - 核心: 防火墙三层DMZ, 生产内网单向隔离, 证书鉴权与审计, 阻断勒索病毒扩散。
7. [mes-1]《从黑灯产线到数字出生证明：全流程质量批次追溯与 OEE 实时根因分析》
   - 领域: MES 制造执行 (mes)
   - 标签: 批次追溯, 序列号出生证明, OEE计算, 根因分析RCA, 防呆防错
   - 核心: 关键部件二维码扫码绑定, 20年工艺参数追溯, OEE六大损失计算与因果图自动归因。
8. [mes-2]《工业大模型落地：基于本地知识库 (RAG) 的产线电气图纸与故障智能排查》
   - 领域: MES 工业AI (mes)
   - 标签: 工业大模型, 本地知识库, RAG检索, 电气排障, 多模态图纸
   - 核心: 产线PLC报警与EPLAN图纸向量化, 毫秒级匹配SOP抢修方案, 平均修复时间(MTTR)缩短70%。
9. [embedded-1]《2500V 磁隔离与硬件抗干扰：8通道热电偶 (MAX31855) 采集板卡自研实录》
   - 领域: 自研嵌入式硬件 (embedded)
   - 标签: MAX31855, 磁隔离, ADuM1201, STM32, 4层PCB, 抗现场浪涌
   - 核心: 针对变频器大电流高频EMI干扰, ADuM1201高速磁隔离 + B0505S隔离电源, FreeRTOS卡尔曼滤波。

二、工业4.0 核心通识与术语引导 (Terminology Guide)：
- [term-plc-openness] TIA Openness (代码生成与工程自动化)
- [term-gitops-plc] PLC Git-Ops (工控代码版本控制与行级Diff)
- [term-opcua] OPC UA (工业开放互联统一架构)
- [term-digital-twin] 物理机理数字孪生 (Digital Twin vs 伪3D大屏)
- [term-isa95] ISA-95 标准 (OT-IT 企业与控制系统集成模型)
- [term-iec62443] IEC 62443 (工业自动化与控制系统网络安全标准)
- [term-hardware-isolation] 工业级电气隔离 (磁隔离 / 光耦 / 2500Vrms 耐压)

三、特色模块：
- [plc] PLC & Openness 自动化实操
- [scada] SCADA 实时链路与 PLC-SCADA-MES 三级闭环联动 Demo
- [digital_twin] 数字化演进与数字孪生辨析工作台
- [erp_cloud] ERP 协同与工业混合云架构
- [mes] MES 制造执行与工业大模型图纸 RAG
- [embedded] 嵌入式硬件工坊 (自研 8 通道热电偶板卡全案与原理图)
- [intelligence] 资讯集散地与 LLM 知识图谱
- [navigation] 常用工控导航与开源协议库速查
`;

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Admin authentication verification endpoint
  app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    const configuredUser = process.env.ADMIN_USERNAME || 'admin';
    const configuredPass = process.env.ADMIN_PASSWORD || 'admin';

    if (username === configuredUser && password === configuredPass) {
      return res.json({
        success: true,
        user: {
          username: configuredUser,
          role: 'admin',
          isAdmin: true
        }
      });
    } else {
      return res.status(401).json({
        success: false,
        error: '账号或密码错误，默认初始账号与密码均为 admin'
      });
    }
  });

  // Get submitted issues
  app.get('/api/issues', (req, res) => {
    res.json({ issues: submittedIssues });
  });

  // Submit a new user issue/topic request
  app.post('/api/issues', (req, res) => {
    try {
      const { title, category, description, email, urgency } = req.body;
      if (!title || !description) {
        return res.status(400).json({ error: 'Title and description are required' });
      }

      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const randomSeq = Math.floor(10 + Math.random() * 90);
      const newIssue: StoredIssue = {
        id: `ISSUE-${dateStr}-${randomSeq}`,
        title: String(title).slice(0, 120),
        category: category || 'general',
        description: String(description).slice(0, 1500),
        email: email ? String(email).slice(0, 100) : undefined,
        urgency: urgency === 'urgent' ? 'urgent' : (urgency === 'feature_request' ? 'feature_request' : 'normal'),
        status: 'Received',
        createdAt: new Date().toLocaleString('zh-CN', { hour12: false })
      };

      submittedIssues.unshift(newIssue);
      return res.json({ success: true, issue: newIssue, message: '工单已成功提交至工坊维护者！' });
    } catch (err: any) {
      console.error('Error creating issue:', err);
      return res.status(500).json({ error: 'Failed to create issue' });
    }
  });

  // AI Search & Knowledge Chat Endpoint
  app.post('/api/chat', async (req, res) => {
    const { message, lang = 'zh', userRole = 'all', history = [] } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const isZh = lang === 'zh';
    const apiKey = process.env.GEMINI_API_KEY;

    // Rule-based keyword matching helper for reliable structured links
    const checkMatchingResources = (query: string) => {
      const q = query.toLowerCase();
      const matched: any[] = [];

      // PLC & Openness
      if (q.includes('openness') || q.includes('scl') || q.includes('tia') || q.includes('西门子') || q.includes('代码生成') || q.includes('c#') || q.includes('plc')) {
        matched.push({
          id: 'plc-1',
          type: 'article',
          title: '基于 TIA Portal Openness API 的 SCL 代码批量生成与自动化工程注入',
          titleEn: 'Batch SCL Code Generation & Engineering Injection via TIA Portal Openness API',
          category: 'plc',
          relevanceScore: 0.96,
          relevanceText: isZh ? '🎯 极高可能与您的需求匹配 (96%)' : '🎯 High Relevance Match (96%)',
          reason: isZh ? '提供 C# 批量导出与生成 SCL 块完整代码模板及工程注入方案' : 'Provides full C# SCL codegen routines & TIA automation',
          articleId: 'plc-1',
          targetModule: 'plc'
        });
      }

      // Git / Version control
      if (q.includes('git') || q.includes('版本') || q.includes('simaticml') || q.includes('diff') || q.includes('协作') || q.includes('冲突')) {
        matched.push({
          id: 'plc-2',
          type: 'article',
          title: '工业级 PLC 源码 Git-Ops 版本控制与 SimaticML 差异对比实践',
          titleEn: 'Industrial PLC Git-Ops Version Control & SimaticML Diffing',
          category: 'plc',
          relevanceScore: 0.94,
          relevanceText: isZh ? '🎯 极高可能与您的需求匹配 (94%)' : '🎯 High Relevance Match (94%)',
          reason: isZh ? '详解工控项目如何摆脱二进制.zap文件，实现代码级行级比对与协作' : 'Deals with XML SimaticML Myers diff and team collaboration',
          articleId: 'plc-2',
          targetModule: 'plc'
        });
      }

      // SCADA / OPC UA / InfluxDB
      if (q.includes('opc') || q.includes('scada') || q.includes('influx') || q.includes('时序') || q.includes('采集') || q.includes('websocket') || q.includes('毫秒')) {
        matched.push({
          id: 'scada-1',
          type: 'article',
          title: '基于 OPC UA 与 InfluxDB 的高吞吐 SCADA 时序数据采集与毫秒级存储架构',
          titleEn: 'High-Throughput SCADA Telemetry with OPC UA & InfluxDB',
          category: 'scada',
          relevanceScore: 0.92,
          relevanceText: isZh ? '🎯 极高可能与您的需求匹配 (92%)' : '🎯 High Relevance Match (92%)',
          reason: isZh ? '涵盖 OPC UA PubSub 高频订阅、Line Protocol 批量入库及前端联动' : 'Covers OPC UA PubSub, batch ingestion, and live waveforms',
          articleId: 'scada-1',
          targetModule: 'scada'
        });
      }

      // Digital Twin
      if (q.includes('孪生') || q.includes('twin') || q.includes('simit') || q.includes('mcd') || q.includes('虚拟调试') || q.includes('3d') || q.includes('机理')) {
        matched.push({
          id: 'twin-1',
          type: 'article',
          title: '穿透“伪3D大屏”迷雾：基于 SIMIT 与 NX MCD 的物理机理闭环数字孪生',
          titleEn: 'Debunking Cosmetic 3D Hype: Closed-Loop Digital Twins via SIMIT & NX MCD',
          category: 'digital_twin',
          relevanceScore: 0.95,
          relevanceText: isZh ? '🎯 极高可能与您的需求匹配 (95%)' : '🎯 High Relevance Match (95%)',
          reason: isZh ? '辨析真实物理机理闭环与商业3D皮囊，实战动力学建模与虚实联调' : 'Covers true physics virtual commissioning vs cosmetic 3D hype',
          articleId: 'twin-1',
          targetModule: 'digital_twin'
        });
      }

      // ERP / MES / ISA-95
      if (q.includes('erp') || q.includes('sap') || q.includes('isa-95') || q.includes('isa95') || q.includes('用友') || q.includes('工单') || q.includes('反冲') || q.includes('bom')) {
        matched.push({
          id: 'erp-1',
          type: 'article',
          title: '打通 ISA-95 鸿沟：SAP ERP / 用友 与 MES 生产工单/BOM 的实时双向闭环',
          titleEn: 'Bridging ISA-95: Real-Time SAP/ERP & MES Closed-Loop Integration',
          category: 'erp_cloud',
          relevanceScore: 0.91,
          relevanceText: isZh ? '🎯 极高可能与您的需求匹配 (91%)' : '🎯 High Relevance Match (91%)',
          reason: isZh ? '解决产供销数据断层，详述 SAP BAPI 与 MES 工单下发及物料反冲' : 'Solves ERP-MES disconnected silos and automated material backflush',
          articleId: 'erp-1',
          targetModule: 'erp_cloud'
        });
      }

      // Security / IEC 62443 / DMZ
      if (q.includes('安全') || q.includes('62443') || q.includes('dmz') || q.includes('防火墙') || q.includes('隔离') || q.includes('工控安全')) {
        matched.push({
          id: 'erp-2',
          type: 'article',
          title: 'IEC 62443 工业网络安全：OT-IT 跨网段 DMZ 隔离与双宿主反向代理实践',
          titleEn: 'IEC 62443 Cybersecurity: OT-IT DMZ Isolation & Dual-Homed Proxy',
          category: 'erp_cloud',
          relevanceScore: 0.93,
          relevanceText: isZh ? '🎯 极高可能与您的需求匹配 (93%)' : '🎯 High Relevance Match (93%)',
          reason: isZh ? '工业互联网纵深防御、三层 DMZ 防火墙单向策略与白名单准入实录' : 'Defense-in-depth OT-IT segmentation and reverse proxy architecture',
          articleId: 'erp-2',
          targetModule: 'erp_cloud'
        });
      }

      // MES / OEE / RAG / AI
      if (q.includes('mes') || q.includes('oee') || q.includes('追溯') || q.includes('出生证明') || q.includes('质量') || q.includes('rag') || q.includes('大模型') || q.includes('图纸')) {
        matched.push({
          id: 'mes-1',
          type: 'article',
          title: '从黑灯产线到数字出生证明：全流程质量批次追溯与 OEE 实时根因分析',
          titleEn: 'From Lights-Out Plant to Digital Birth Certificate: MOM Traceability & OEE RCA',
          category: 'mes',
          relevanceScore: 0.90,
          relevanceText: isZh ? '🎯 极高可能与您的需求匹配 (90%)' : '🎯 High Relevance Match (90%)',
          reason: isZh ? '单件产品数字出生证明全生命周期追溯与设备稼动率 OEE 归因' : 'MOM genealogy and OEE root cause analysis',
          articleId: 'mes-1',
          targetModule: 'mes'
        });
      }

      // Hardware / Embedded / MAX31855 / Thermal / STM32
      if (q.includes('硬件') || q.includes('热电偶') || q.includes('max31855') || q.includes('stm32') || q.includes('pcb') || q.includes('磁隔离') || q.includes('嵌入式') || q.includes('板卡') || q.includes('adum1201')) {
        matched.push({
          id: 'embedded-1',
          type: 'article',
          title: '2500V 磁隔离与硬件抗干扰：8通道热电偶 (MAX31855) 采集板卡自研实录',
          titleEn: '2500V Magnetic Isolation & EMI Hardening: Custom 8-Ch Thermocouple DAQ Board',
          category: 'embedded',
          relevanceScore: 0.96,
          relevanceText: isZh ? '🎯 极高可能与您的需求匹配 (96%)' : '🎯 High Relevance Match (96%)',
          reason: isZh ? '包含自研 4 层 PCB 原理图、抗高频变频器 EMI 磁隔离拓扑与 FreeRTOS 源码' : 'Complete 4-layer PCB design with ADuM1201 isolation against harsh EMI',
          articleId: 'embedded-1',
          targetModule: 'embedded'
        });
      }

      // Terminology Guide match
      if (q.includes('术语') || q.includes('概念') || q.includes('通识') || q.includes('科普') || q.includes('入门') || q.includes('怎么学')) {
        matched.push({
          id: 'term-guide',
          type: 'terminology',
          title: '工业4.0 核心通识与术语引导 (5步闭环通识)',
          titleEn: 'Industrial 4.0 Core Terminology & Concept Guide',
          category: 'terminology',
          relevanceScore: 0.88,
          relevanceText: isZh ? '🔍 较高相关度匹配 (88%)' : '🔍 High Relevance Match (88%)',
          reason: isZh ? '通俗比喻、痛点剖析、落地路径、技能清单及三维价值衡量' : '5-step guided terminology roadmap with plain metaphors',
          targetModule: 'terminology'
        });
      }

      return matched;
    };

    // If Gemini API Key is available, invoke Gemini 3.7 Flash
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            },
          },
        });

        const systemInstruction = `你是由 Lee 开发并部署在“Lee的工坊 // 工业4.0全栈工程记事本”网站上的专业工业 AI 检索与技术助手。
你的主要职责：
1. 协助用户检索网站中收录的工控与智能制造知识（包括 PLC Openness、Git-Ops、SCADA 链路、数字孪生、ERP/MES 闭环、嵌入式隔离硬件、IEC 62443 网络安全等）。
2. 根据用户问题，从给定的全站知识库中进行智能匹配与深度解答。
3. 给出相关性反馈评估（如“🎯 极高可能与您的需求匹配 (95%)”、“🔍 较高相关度匹配 (80%)”、“💡 延伸参考 (60%)”）。
4. **如果用户询问的内容在工坊中【暂未收录】**（例如涉及发那科/ABB机器人特定算法、某种小众伺服驱动调试、第三方商业软件特有破解等）：
   - 坦诚告知用户：“当前工坊技术库暂未直接收录该专题的完整全案或手记”。
   - 给出概要的专业技术分析或建议。
   - 主动引导用户：“您可以直接点击下方的【提交 Issue / 需求给维护者】按钮，向维护者 Lee 提交收录或探讨需求，我们将在后续更新中优先跟进排期！”
5. 语气专业、真诚、客观，排版清晰美观，支持 Markdown。不要过度推销。

当前用户语言：${isZh ? '中文 (zh)' : 'English (en)'}
当前用户角色偏好：${userRole}

=== 站点已收录知识全景 ===
${SITE_KNOWLEDGE_SUMMARY}
`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: [
            {
              role: 'user',
              parts: [{ text: `用户问题：${message}` }]
            }
          ],
          config: {
            systemInstruction,
            temperature: 0.4,
          }
        });

        const replyText = response.text || (isZh ? '抱歉，暂时未能生成有效回复。' : 'Sorry, unable to generate response.');
        const matchedResources = checkMatchingResources(message);
        const isNotFound = matchedResources.length === 0;

        return res.json({
          reply: replyText,
          matchedResources,
          isNotFound,
          suggestIssueCreation: isNotFound || replyText.includes('暂未收录') || replyText.includes('提交 Issue')
        });

      } catch (geminiError: any) {
        console.warn('Gemini API call failed, falling back to local smart engine:', geminiError?.message || geminiError);
      }
    }

    // High quality local semantic retrieval engine fallback
    const matchedResources = checkMatchingResources(message);
    const isNotFound = matchedResources.length === 0;

    let replyText = '';
    if (isNotFound) {
      replyText = isZh
        ? `您好！已为您在「Lee的工坊」技术手记库中完成全面检索。\n\n📌 **检索反馈**：当前工坊手记库中**暂未直接收录**与「*${message}*」完全对齐的专篇手记或源代码工程。\n\n工坊目前重点收录并深耕以下方向：\n- **PLC & Openness**：C# 批量 SCL 生成、Git-Ops XML 行级 Diff\n- **SCADA & InfluxDB**：OPC UA 毫秒级采集与三级闭环\n- **数字孪生**：SIMIT / NX MCD 物理机理虚拟调试\n- **ERP & MES**：SAP/用友与 ISA-95 工单反冲、IEC 62443 DMZ 隔离\n- **自研硬件**：2500V 磁隔离 8 通道热电偶板卡\n\n💡 **后续支持**：您可以直接点击下方卡片中的【📝 提交需求/Issue给维护者】，向 Lee 提交技术收录建议！`
        : `Hello! I have searched the engineering repository.\n\n📌 **Result**: Currently there is **no direct match** in our archive for "*${message}*".\n\nOur workshop focuses on PLC Openness, SCADA Pipelines, Physics Digital Twins, ERP/MES ISA-95 Integration, and Isolated Embedded Hardware.\n\n💡 You can submit an issue/request directly to the maintainer below!`;
    } else {
      const topMatch = matchedResources[0];
      replyText = isZh
        ? `您好！已为您检索到与您的需求高度契合的工坊技术手记与工程资源：\n\n✅ **核心匹配推荐**：\n- **《${topMatch.title}》** (${topMatch.relevanceText})\n  ${topMatch.reason}\n\n您可直接点击下方关联卡片一键打开完整手记、复制代码片段或跳转至对应实操工坊！`
        : `Found relevant resources matching your query:\n\n✅ **Recommended**: **${topMatch.title}** (${topMatch.relevanceText})\n${topMatch.reason}\n\nClick the resource card below to view details.`;
    }

    return res.json({
      reply: replyText,
      matchedResources,
      isNotFound,
      suggestIssueCreation: isNotFound
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});

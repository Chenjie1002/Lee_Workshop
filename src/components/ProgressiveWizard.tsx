import React, { useEffect, useRef, useState } from 'react';
import { 
  Sparkles, 
  HelpCircle, 
  ArrowRight, 
  ChevronLeft,
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  Zap, 
  Cpu, 
  FileSpreadsheet, 
  BarChart, 
  Terminal, 
  Bot, 
  Compass, 
  Radio 
} from 'lucide-react';
import { ModuleCategory, AppLanguage } from '../types';

interface GuidedTopic {
  id: string;
  navLabelZh: string;
  navLabelEn: string;
  titleZh: string;
  titleEn: string;
  readTime: string;
  roleZh: string;
  roleEn: string;
  metaphorZh: string;
  metaphorEn: string;
  whyZh: string;
  whyEn: string;
  perspectiveTitleZh: string;
  perspectiveTitleEn: string;
  perspectiveZh: string;
  perspectiveEn: string;
  targetModule: ModuleCategory;
  tagsZh: string[];
  tagsEn: string[];
}

// 2-minute snackable explanations for the ISA-95 baseline and non-numbered extension planes
const INDUSTRY_STACK_STORIES: GuidedTopic[] = [
  {
    id: 'story-layer0',
    navLabelZh: '传感与控制',
    navLabelEn: 'Sensing & Control',
    titleZh: '传感器与现场控制器：把真实世界变成系统能够理解和执行的信号',
    titleEn: 'Sensors and Field Controllers: Turning the Physical World into Signals a System Can Understand and Act On',
    readTime: '2 min',
    roleZh: '传感器把温度、压力、位置、速度等现场状态转换为可读取的信号；现场控制器依据设定规则处理这些信号，并协调相应的执行动作。它们共同连接物理过程与数字控制系统。',
    roleEn: 'Sensors convert field conditions such as temperature, pressure, position, and speed into readable signals; field controllers process those signals according to configured rules and coordinate the corresponding actions. Together they connect the physical process to digital control systems.',
    metaphorZh: '自动感应门可以帮助理解这条链路：传感器发现有人靠近，控制器判断是否满足开门条件，执行机构再把门打开。工业现场的对象更复杂，但“感知—判断—动作”的关系相似。',
    metaphorEn: 'An automatic door helps illustrate the chain: a sensor detects someone approaching, the controller checks whether the opening conditions are met, and the actuator opens the door. Industrial objects are more complex, but the relationship among sensing, deciding, and acting is similar.',
    whyZh: '机器本身不会理解“过热”“到位”或“压力不足”。只有先可靠地感知现场状态，再把控制意图转换成动作，后续的 PLC、监控和生产管理系统才有可信的输入与实际的作用对象。',
    whyEn: 'A machine does not understand “overheated,” “in position,” or “insufficient pressure” by itself. It must first sense field conditions reliably and then turn control intent into action; only then do the PLC, supervisory, and production-management systems have trustworthy inputs and real objects to act on.',
    perspectiveTitleZh: '选择与应用时关注什么？',
    perspectiveTitleEn: 'What should guide selection and application?',
    perspectiveZh: '通常需要综合考虑测量对象、量程与精度、响应速度、现场环境、信号和接口兼容性、安装维护条件以及可靠性要求。具体选型取决于工艺、风险和系统边界，不能仅凭某一个参数决定。',
    perspectiveEn: 'Selection usually considers the measured object, range and accuracy, response speed, field conditions, signal and interface compatibility, installation and maintenance conditions, and reliability requirements. The right choice depends on the process, risks, and system boundary rather than on a single parameter.',
    targetModule: 'embedded',
    tagsZh: ['传感器', '现场控制', '信号链路'],
    tagsEn: ['Sensors', 'Field Control', 'Signal Chain']
  },
  {
    id: 'story-layer1',
    navLabelZh: 'PLC',
    navLabelEn: 'PLC',
    titleZh: 'PLC：面向工业现场的确定性控制核心',
    titleEn: 'PLC: A Deterministic Control Core for Industrial Operations',
    readTime: '2 min',
    roleZh: 'PLC 按可预测的控制周期读取输入、执行逻辑并更新输出，用来完成设备顺序控制、联锁、状态判断和过程调节。它通常处在现场信号与上层监控、生产系统之间。',
    roleEn: 'A PLC reads inputs, executes logic, and updates outputs on a predictable control cycle. It handles equipment sequencing, interlocks, state decisions, and process regulation, and usually sits between field signals and supervisory or production systems.',
    metaphorZh: '它可以类比为人的反射系统：面对需要立即处理的现场条件，先按照已经确认的规则稳定响应，而不是等待复杂分析完成后再行动。',
    metaphorEn: 'It can be compared with a human reflex system: when a field condition needs an immediate response, it follows an established rule and responds steadily instead of waiting for a complex analysis to finish.',
    whyZh: '普通计算机的通用算力往往更强，但工业控制关注的不只是计算速度，还包括时序可预测、工业 I/O、故障行为、长期运行、在线维护和工程人员能够持续接管。正因为这些要求，PLC 仍是许多机器和产线的核心控制平台；通用计算机和边缘设备更多是补充，而不是简单替换。',
    whyEn: 'A general-purpose computer may offer more general computing power, but industrial control is concerned not only with speed. Predictable timing, industrial I/O, fault behavior, long-term operation, online maintenance, and continued takeover by engineering teams also matter. These requirements are why PLCs remain the core control platform for many machines and lines; general-purpose computers and edge devices are more often complements than simple replacements.',
    perspectiveTitleZh: '行业正在怎样发展？',
    perspectiveTitleEn: 'How is the industry evolving?',
    perspectiveZh: '行业正在把成熟的控制能力与软件化工程结合起来，例如虚拟 PLC、PC-based control、版本管理、自动化测试、集中部署和边缘管理。西门子 SIMATIC AX 与 S7-1500V、倍福 TwinCAT、施耐德 EcoStruxure Automation Expert、罗克韦尔 FactoryTalk Design Studio 是不同路径的代表；这里仅用于说明趋势，不构成厂商排名或选型建议。',
    perspectiveEn: 'The industry is combining mature control capabilities with software-based engineering, including virtual PLCs, PC-based control, version management, automated testing, centralized deployment, and edge management. Siemens SIMATIC AX and S7-1500V, Beckhoff TwinCAT, Schneider Electric EcoStruxure Automation Expert, and Rockwell FactoryTalk Design Studio represent different paths; these examples describe a trend and are not a vendor ranking or a selection recommendation.',
    targetModule: 'plc',
    tagsZh: ['PLC', '确定性控制', '工业 I/O'],
    tagsEn: ['PLC', 'Deterministic Control', 'Industrial I/O']
  },
  {
    id: 'story-layer2',
    navLabelZh: '数据与边缘',
    navLabelEn: 'Data & Edge',
    titleZh: '数据采集与边缘计算：在设备附近整理、保存和处理数据',
    titleEn: 'Data Collection and Edge Computing: Organizing, Storing, and Processing Data Near Equipment',
    readTime: '2 min',
    roleZh: '数据采集负责持续接收现场信号，边缘计算则在靠近设备的位置完成协议转换、数据清洗、实时分析或本地推理。根据任务规模，代表性设备可以包括 ST MCU、Raspberry Pi 和 NVIDIA Jetson 等不同能力层级的平台。',
    roleEn: 'Data collection continuously receives field signals, while edge computing near the equipment handles protocol conversion, data cleaning, real-time analysis, or local inference. Depending on the task scale, representative device families can include ST MCU, Raspberry Pi, and NVIDIA Jetson at different capability levels.',
    metaphorZh: '它更像门店的后场分拣台：前台不断收到货物和信息，后场先就地核对、分类并暂存，只把整理后的结果和需要协同的事项发送给总部；即使总部连接短暂中断，门店仍能保留现场记录。',
    metaphorEn: 'It is like a store backroom sorting station: the front counter receives goods and information continuously, while the backroom checks, classifies, and temporarily stores them locally, sending headquarters only organized results and items that need coordination. Even if the connection to headquarters is briefly interrupted, the store can retain its local records.',
    whyZh: '现场数据产生速度、网络条件和响应要求并不相同。把所有原始数据立即交给远端系统既不稳定，也可能没有必要，因此需要在本地先完成采集、筛选、缓存和部分分析，再按业务需要向上传递。',
    whyEn: 'The rate at which field data is produced, the network conditions, and the required response are not always the same. Sending every raw value immediately to a remote system may be unstable or unnecessary, so local collection, filtering, buffering, and some analysis can happen first, followed by transmission according to the business need.',
    perspectiveTitleZh: '它通常承担什么角色？',
    perspectiveTitleEn: 'What role does it usually play?',
    perspectiveZh: '边缘设备可以承担实时采集、实时分析和实时推理，并作为数据采集与追溯系统和上层 MES 之间的中间者。本地保存生产过程与产品数据可以降低网络波动的影响，再通过受控接口与 MES 同步。它不应被笼统描述为替代 PLC、安全控制、SCADA 或 MES。',
    perspectiveEn: 'An edge device can handle real-time collection, real-time analysis, and real-time inference, and can mediate between data-collection and traceability systems and the upper-level MES. Keeping production-process and product data locally can reduce the impact of network fluctuations, followed by synchronization with MES through controlled interfaces. It should not be described broadly as a replacement for PLCs, safety control, SCADA, or MES.',
    targetModule: 'edge_ai',
    tagsZh: ['数据采集', '边缘计算', '本地推理'],
    tagsEn: ['Data Collection', 'Edge Computing', 'Local Inference']
  },
  {
    id: 'story-layer3',
    navLabelZh: 'MES',
    navLabelEn: 'MES',
    titleZh: 'MES：把生产计划变成可协调、可追踪的现场执行',
    titleEn: 'MES: Turning Production Plans into Coordinated, Traceable Execution',
    readTime: '2 min',
    roleZh: 'MES 面向制造运营，协调工单、人员、物料、设备、工艺和质量活动，并记录在制品从投产到完工的过程状态。它关注的是生产怎样被执行，而不是直接完成毫秒级设备控制。',
    roleEn: 'MES serves manufacturing operations by coordinating work orders, people, materials, equipment, processes, and quality activities, while recording the in-process status from launch to completion. It focuses on how production is executed rather than directly performing millisecond-level equipment control.',
    metaphorZh: '它可以类比餐厅的出餐协调台：接收订单，安排制作顺序，确认原料和工序状态，记录每道菜当前做到哪里，并把完成结果反馈给前台和管理系统。',
    metaphorEn: 'It can be compared with a restaurant expediting station: it receives orders, arranges the preparation sequence, checks ingredients and process status, records where each dish stands, and sends completion results back to the front desk and management systems.',
    whyZh: 'ERP 能给出订单和资源计划，PLC 能控制具体设备，但两者之间仍需要一个制造运营层，把业务要求转换为现场可以执行和追踪的任务，并把生产、质量和物料事实整理后反馈给企业系统。',
    whyEn: 'ERP can provide orders and resource plans, and a PLC can control specific equipment, but a manufacturing-operations layer is still needed between them. It turns business requirements into tasks that the shop floor can execute and trace, then organizes production, quality, and material facts for the enterprise systems.',
    perspectiveTitleZh: '建设与应用时关注什么？',
    perspectiveTitleEn: 'What should guide implementation and use?',
    perspectiveZh: '应先明确业务流程、系统责任和主数据，再确定工单、物料、质量、设备与追溯信息怎样交换。MES 的价值来自流程和数据一致性，而不是界面数量；具体功能范围应随行业、工艺和管理成熟度逐步确定。',
    perspectiveEn: 'First clarify the business processes, system responsibilities, and master data. Then define how work orders, materials, quality, equipment, and traceability information will be exchanged. The value of MES comes from process and data consistency, not from the number of screens; the functional scope should develop with the industry, process, and management maturity.',
    targetModule: 'mes',
    tagsZh: ['MES', '制造运营', '过程追踪'],
    tagsEn: ['MES', 'Manufacturing Operations', 'Process Traceability']
  },
  {
    id: 'story-layer4',
    navLabelZh: 'ERP',
    navLabelEn: 'ERP',
    titleZh: 'ERP：统一企业计划、资源与经营记录',
    titleEn: 'ERP: Unifying Enterprise Plans, Resources, and Business Records',
    readTime: '2 min',
    roleZh: 'ERP 面向企业经营，组织订单、采购、库存、成本、财务和供应链等业务活动，为不同部门提供一致的计划与交易记录。它通常处理企业级业务节奏，而不是直接控制设备。',
    roleEn: 'ERP serves enterprise operations by organizing orders, procurement, inventory, costs, finance, and supply-chain activities, giving different departments consistent plans and transaction records. It usually works at the enterprise business cadence rather than directly controlling equipment.',
    metaphorZh: '它可以类比连锁餐饮总部的经营系统：汇总各门店订单与库存，安排采购和补货，记录成本与收入，并为下一阶段经营计划提供统一依据。',
    metaphorEn: 'It can be compared with the operating system at a chain restaurant headquarters: it consolidates orders and inventory across locations, coordinates purchasing and replenishment, records costs and revenue, and provides a shared basis for the next operating plan.',
    whyZh: '生产、采购、仓储、销售和财务如果各自维护一套口径，企业就难以形成一致的资源计划和经营事实。ERP 用共同的业务对象和流程连接这些部门，并接收 MES 等系统反馈的生产结果。',
    whyEn: 'If production, procurement, warehousing, sales, and finance each maintain different definitions, the enterprise cannot easily form a consistent resource plan or business record. ERP connects these departments through shared business objects and processes, and receives production results from systems such as MES.',
    perspectiveTitleZh: '建设与应用时关注什么？',
    perspectiveTitleEn: 'What should guide implementation and use?',
    perspectiveZh: '重点通常包括主数据口径、部门职责、业务流程、交易一致性以及与 MES 等系统的接口边界。生产完成、物料消耗和库存变化可以通过约定流程同步，但不能把“每产出一个产品就必然实时自动扣料”描述为所有企业的统一做法。',
    perspectiveEn: 'Key considerations usually include master-data definitions, departmental responsibilities, business processes, transaction consistency, and interface boundaries with systems such as MES. Production completion, material consumption, and inventory changes can be synchronized through agreed processes, but it is not a universal practice that every product output must trigger an immediate automatic material deduction.',
    targetModule: 'erp_cloud',
    tagsZh: ['ERP', '企业计划', '经营记录'],
    tagsEn: ['ERP', 'Enterprise Planning', 'Business Records']
  },
  {
    id: 'story-layer5',
    navLabelZh: '工业云与 AI',
    navLabelEn: 'Cloud & AI',
    titleZh: '工业云与企业级 AI：连接跨工厂数据、算力与知识的扩展能力',
    titleEn: 'Industrial Cloud and Enterprise AI: Extension Capabilities for Cross-Factory Data, Compute, and Knowledge',
    readTime: '2 min',
    roleZh: '工业云为跨工厂的数据存储、计算、模型管理和协同提供共享能力，企业级 AI 可以在治理后的数据和知识基础上支持分析、检索与辅助决策。它们是跨层扩展能力，不是 ISA-95 的固定新层级。',
    roleEn: 'Industrial cloud provides shared capabilities for cross-factory data storage, computing, model management, and collaboration. Enterprise AI can support analysis, retrieval, and assisted decisions on governed data and knowledge. They are cross-layer extension capabilities, not a fixed numbered level in ISA-95.',
    metaphorZh: '它可以类比集团共享的图书馆和分析中心：各工厂保留自己的现场运行能力，同时把适合共享的资料送入统一目录，让不同团队能够检索、比较和复用。',
    metaphorEn: 'It can be compared with a group-wide library and analysis center: each factory keeps its own local operating capability while sending suitable shared materials into a common catalog so different teams can retrieve, compare, and reuse them.',
    whyZh: '单个现场系统适合处理本地运行，但跨工厂比较、长期数据分析、统一模型管理和知识协作需要更大范围的存储与计算资源。云服务可以降低部分集中基础设施的建设门槛，但并不自动适合所有控制或敏感数据。',
    whyEn: 'A local system is well suited to on-site operation, but cross-factory comparison, long-term analysis, unified model management, and knowledge collaboration need storage and computing resources at a broader scale. Cloud services can lower the barrier to some shared infrastructure, but they are not automatically suitable for every control function or sensitive dataset.',
    perspectiveTitleZh: '采用时关注什么？',
    perspectiveTitleEn: 'What should guide adoption?',
    perspectiveZh: '需要共同评估数据治理、网络依赖、网络安全、成本、模型生命周期和业务连续性。常见方向是边缘与云协同：实时控制和必要的本地自治留在现场，适合集中处理的数据与模型再进入云端或企业平台。该判断属于架构与管理视角，不是 ISA-95 标准结论。',
    perspectiveEn: 'Evaluate data governance, network dependence, cybersecurity, cost, model lifecycle, and business continuity together. A common direction is edge-cloud collaboration: real-time control and necessary local autonomy remain on site, while data and models suited to centralized processing move to the cloud or an enterprise platform. This is an architectural and management perspective, not a conclusion of the ISA-95 standard.',
    targetModule: 'erp_cloud',
    tagsZh: ['工业云', '企业级 AI', '边云协同'],
    tagsEn: ['Industrial Cloud', 'Enterprise AI', 'Edge-Cloud Collaboration']
  }
];

interface ProgressiveWizardProps {
  lang: AppLanguage;
  onNavigateTab: (tab: ModuleCategory) => void;
  onSkipWizard: () => void;
}

export const ProgressiveWizard: React.FC<ProgressiveWizardProps> = ({
  lang,
  onNavigateTab,
  onSkipWizard
}) => {
  const isZh = lang === 'zh';

  // Step 1: User Persona / Identity
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null);
  // Step 2: Immediate learning goal
  // Active story reader modal / popover
  const [activeStory, setActiveStory] = useState<GuidedTopic | null>(null);
  const storyRailRef = useRef<HTMLDivElement | null>(null);
  const storyButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const selectStory = (story: GuidedTopic) => {
    setActiveStory(story);
  };

  const activeStoryIndex = activeStory
    ? INDUSTRY_STACK_STORIES.findIndex((story) => story.id === activeStory.id)
    : -1;
  const canGoPrevious = activeStoryIndex > 0;
  const canGoNext = activeStoryIndex >= 0 && activeStoryIndex < INDUSTRY_STACK_STORIES.length - 1;

  const moveStory = (direction: -1 | 1) => {
    const nextIndex = activeStoryIndex + direction;
    if (nextIndex < 0 || nextIndex >= INDUSTRY_STACK_STORIES.length) return;
    selectStory(INDUSTRY_STACK_STORIES[nextIndex]);
  };

  useEffect(() => {
    if (!activeStory || !storyRailRef.current) return;

    storyButtonRefs.current[activeStory.id]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center'
    });
  }, [activeStory?.id]);

  const personas = [
    {
      id: 'non_tech',
      icon: BookOpen,
      titleZh: '通识爱好者 / 业务与管理者',
      titleEn: 'Explorer / Business & Management',
      descZh: '想用通俗易懂的大白话理解工业概念、系统角色、边界与应用价值',
      descEn: 'Want clear everyday explanations of industrial roles, boundaries, and application value'
    },
    {
      id: 'daily_ai',
      icon: FileSpreadsheet,
      titleZh: '日常办公 & 效率工具爱好者',
      titleEn: 'Office Productivity & AI Enthusiast',
      descZh: '想用 AI 把 Excel 数据秒变漂亮 HTML 网页与 Echarts 动态看板',
      descEn: 'Want to turn Excel sheets into stunning HTML reports & Echarts dashboards'
    },
    {
      id: 'edge_embedded',
      icon: Cpu,
      titleZh: '嵌入式 & 边缘计算开发者',
      titleEn: 'Embedded HW & Edge AI Engineer',
      descZh: '关注设备附近的数据采集、边缘分析与嵌入式系统边界',
      descEn: 'Explore data collection, edge analysis, and embedded-system boundaries near equipment'
    },
    {
      id: 'it_ai_pro',
      icon: Terminal,
      titleZh: 'IT 开发者 & 大模型极客',
      titleEn: 'Software Engineer & LLM Hacker',
      descZh: '关注开源模型（DeepSeek/Qwen）本地部署、量化调优与 RAG 知识库',
      descEn: 'Explore local open-source LLMs (DeepSeek/Qwen), quantization & RAG'
    }
  ];

  const goalsByPersona: Record<string, { id: string; titleZh: string; titleEn: string; descZh: string; descEn: string; target: ModuleCategory | 'concept_story'; icon: any }[]> = {
    non_tech: [
      {
        id: 'g_concept',
        icon: HelpCircle,
        titleZh: '2 分钟搞懂：ISA-95 Level 0–4 与非编号扩展平面',
        titleEn: '2-Min Primer: ISA-95 Levels 0–4 and non-numbered extensions',
        descZh: '用生活化比喻逐层理解现场设备、PLC、SCADA、MES、ERP 与工业云的角色、边界和应用价值。',
        descEn: 'Use everyday analogies to understand the roles, boundaries, and application value of field devices, PLCs, SCADA, MES, ERP, and industrial cloud.',
        target: 'concept_story'
      },
      {
        id: 'g_terms',
        icon: Sparkles,
        titleZh: '浏览 5 步通识术语词典（带比喻与三维价值）',
        titleEn: 'Interactive Terminology Guide (with metaphors & ROI)',
        descZh: '包含生活化比喻、实施步骤、所需技能树与美观/效率/规范三维量化分析。',
        descEn: '5-step closed-loop terminology dictionary with triad value quantification.',
        target: 'terminology'
      },
      {
        id: 'g_archive',
        icon: BookOpen,
        titleZh: '直接阅读工坊精选技术手记',
        titleEn: 'Read Curated Technical Records Archive',
        descZh: '精选技术记录与落地成果全案归档。',
        descEn: 'Explore curated engineering notebooks and case studies.',
        target: 'articles_archive'
      }
    ],
    daily_ai: [
      {
        id: 'g_excel_html',
        icon: FileSpreadsheet,
        titleZh: 'Excel 表格一键生成高颜值 HTML 交互式报告',
        titleEn: 'Convert Excel to Sleek Responsive HTML Reports',
        descZh: '学会用 AI 将枯燥的数据表格转化为自带筛选与漂亮排版的现代网页。',
        descEn: 'Step-by-step prompt & code to transform raw Excel into styled web reports.',
        target: 'productivity_ai'
      },
      {
        id: 'g_echarts',
        icon: BarChart,
        titleZh: '融入 Echarts 打造多维动态汇报看板',
        titleEn: 'Build Interactive Echarts Visual Dashboards',
        descZh: '零门槛让日常汇报具备科技大屏级图表交互体验。',
        descEn: 'Empower everyday business presentations with interactive charts.',
        target: 'productivity_ai'
      }
    ],
    edge_embedded: [
      {
        id: 'g_stm32_ai',
        icon: Cpu,
        titleZh: '理解设备附近的边缘智能链路',
        titleEn: 'Understand the edge-intelligence path near equipment',
        descZh: '从数据采集、清洗到本地分析，理解边缘能力在现场系统中的位置。',
        descEn: 'Follow data collection, cleaning, and local analysis to see where edge capabilities fit on site.',
        target: 'edge_ai'
      },
      {
        id: 'g_nanoedge',
        icon: Zap,
        titleZh: '了解本地分析与模型部署的边界',
        titleEn: 'Explore the boundary between local analysis and model deployment',
        descZh: '认识实时采集、本地推理、缓存和向上同步之间的责任分工。',
        descEn: 'Map the responsibilities across real-time collection, local inference, buffering, and upstream sync.',
        target: 'edge_ai'
      },
      {
        id: 'g_hw_lab',
        icon: Radio,
        titleZh: '认识嵌入式采集系统的工程约束',
        titleEn: 'Recognize engineering constraints in embedded collection systems',
        descZh: '从测量对象、接口、环境和维护条件理解现场采集系统的取舍。',
        descEn: 'Consider measurement objects, interfaces, field conditions, and maintenance when evaluating collection systems.',
        target: 'embedded'
      }
    ],
    it_ai_pro: [
      {
        id: 'g_local_llm',
        icon: Terminal,
        titleZh: '开源大模型 (DeepSeek/Qwen) 本地部署与选型',
        titleEn: 'Local Open-Source LLMs (DeepSeek/Qwen) Deployment',
        descZh: 'Ollama/vLLM 零门槛部署、4-bit GGUF 量化与消费级显卡性价比建议。',
        descEn: 'Ollama/vLLM setup, 4-bit GGUF quantization and GPU hardware advice.',
        target: 'ai_it'
      },
      {
        id: 'g_rag_sop',
        icon: Bot,
        titleZh: '构建工控图纸与维修 SOP 本地知识库 (RAG)',
        titleEn: 'Industrial RAG Knowledge Base for Blueprints & SOPs',
        descZh: '基于向量数据库实现毫秒级排障问答与精准多模态定位。',
        descEn: 'Vector DB embedding for millisecond troubleshooting and schematic QA.',
        target: 'ai_it'
      }
    ]
  };

  const currentGoals = selectedPersona ? (goalsByPersona[selectedPersona] || []) : [];

  return (
    <div 
      id="progressive-explorer-wizard"
      className="p-5 sm:p-7 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-xl text-zinc-900 dark:text-zinc-100 space-y-6 transition-all relative overflow-hidden"
    >
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header with Title & Skip Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isZh ? '定制化渐进探索向导' : 'Personalized Explorer Wizard'}</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {isZh ? '想先从哪个切入点开始探索？' : 'Where would you like to begin your exploration?'}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {isZh 
              ? '告诉我们您的兴趣背景，我们将为您递进推荐适合的内容，避免一上来被深奥名词困扰。' 
              : 'Select your interest to explore step-by-step without cognitive overload.'}
          </p>
        </div>

        {/* Skip Wizard Button */}
        <div className="flex items-center gap-2 shrink-0">
          {selectedPersona && (
            <button
              onClick={() => {
                setSelectedPersona(null);
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isZh ? '重选角色' : 'Reset'}</span>
            </button>
          )}
          <button
            onClick={onSkipWizard}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white hover:bg-zinc-50 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 hover:border-blue-400 dark:hover:border-blue-500 transition-all shadow-xs cursor-pointer group"
          >
            <Compass className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 group-hover:rotate-45 transition-transform duration-300" />
            <span>{isZh ? '跳过向导，自由浏览全部专区 ➔' : 'Skip Wizard, Browse All ➔'}</span>
          </button>
        </div>
      </div>

      {/* Step 1: Select Persona (Always visible or compact when chosen) */}
      {!selectedPersona ? (
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 font-mono">
            {isZh ? '第 1 步：选择最贴合您的视角或兴趣' : 'Step 1: Choose your background & primary interest'}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {personas.map((p) => {
              const Icon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedPersona(p.id)}
                  className="p-4 rounded-2xl text-left border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 hover:bg-white dark:bg-zinc-800/40 dark:hover:bg-zinc-800 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md transition-all group flex flex-col justify-between space-y-3 cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {isZh ? p.titleZh : p.titleEn}
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                        {isZh ? p.descZh : p.descEn}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 pt-2 border-t border-zinc-200/60 dark:border-zinc-750">
                    <span>{isZh ? '选择此路径' : 'Select'}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Step 2: Tailored Action Goals */
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-700 dark:text-zinc-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>
                {isZh ? '当前视角：' : 'Selected Focus: '}
                <strong className="text-blue-600 dark:text-blue-400 font-bold">
                  {isZh 
                    ? personas.find((p) => p.id === selectedPersona)?.titleZh 
                    : personas.find((p) => p.id === selectedPersona)?.titleEn}
                </strong>
              </span>
            </div>

            <span className="text-xs text-zinc-400 font-mono">
              {isZh ? '第 2 步：选择推荐内容' : 'Step 2: Pick recommended topic'}
            </span>
          </div>

          {/* Goal Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {currentGoals.map((g) => {
              const Icon = g.icon;
              return (
                <div
                  key={g.id}
                  className="p-4 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-800/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
                        {isZh ? g.titleZh : g.titleEn}
                      </div>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {isZh ? g.descZh : g.descEn}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-700/60 flex items-center justify-between">
                    {g.target === 'concept_story' ? (
                      <button
                        onClick={() => setActiveStory(INDUSTRY_STACK_STORIES[0])}
                        className="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>{isZh ? '开启 2 分钟通识拆解 ➔' : 'Start 2-Min Primer ➔'}</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => onNavigateTab(g.target as ModuleCategory)}
                        className="w-full py-2 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                      >
                        <span>{isZh ? '进入该专区查看成果' : 'Explore Domain Hub'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2-Minute Story Reader Modal (Accessible to non-technical readers) */}
      {activeStory && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl lg:max-w-4xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl animate-scaleUp text-zinc-900 dark:text-zinc-100 flex min-h-0 flex-col max-h-[85vh]">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/80 dark:bg-zinc-850/80">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {isZh ? '工业架构 2 分钟通识故事卡片' : '2-Min Industrial Stack Primer'}
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  ({activeStory.readTime})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 text-sm font-bold px-2 py-1"
                aria-label={isZh ? '关闭故事阅读器' : 'Close story reader'}
              >
                ✕
              </button>
            </div>

            {/* Story Navigation Tabs */}
            <div
              ref={storyRailRef}
              aria-label={isZh ? '工业架构故事步骤导航' : 'Industrial stack story step navigation'}
              className="w-full shrink-0 overflow-x-auto p-2 bg-zinc-100/60 dark:bg-zinc-950/60 border-b border-zinc-200 dark:border-zinc-800 no-scrollbar"
            >
              <div className="flex w-max min-w-full items-center gap-1">
              {INDUSTRY_STACK_STORIES.map((s, idx) => {
                const isActive = activeStory.id === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    ref={(element) => {
                      storyButtonRefs.current[s.id] = element;
                    }}
                    onClick={() => selectStory(s)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-xs font-bold'
                      : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                    }`}
                  >
                    {idx + 1}. {isZh ? s.navLabelZh : s.navLabelEn}
                  </button>
                );
              })}
              </div>
            </div>

            {/* Story Body Content */}
            <div className="flex min-h-0 flex-1 overflow-hidden">
              <div className="flex shrink-0 items-center px-1 sm:px-3">
                <button
                  type="button"
                  onClick={() => moveStory(-1)}
                  disabled={!canGoPrevious}
                  aria-label={isZh ? '上一个概念' : 'Previous concept'}
                  data-testid="story-previous"
                  className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors sm:h-12 sm:w-12 ${
                    canGoPrevious
                      ? 'border-zinc-200 bg-white text-zinc-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-blue-700 dark:hover:bg-blue-950/40 dark:hover:text-blue-300'
                      : 'cursor-not-allowed border-zinc-200 bg-zinc-100 text-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-700'
                  }`}
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mx-auto min-w-0 w-full max-w-[72ch] overflow-y-auto p-5 text-left sm:p-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                    {isZh ? activeStory.titleZh : activeStory.titleEn}
                  </h3>

                  {/* Role statement */}
                  <section className="space-y-2">
                    <h4 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                      {isZh ? '它用来做什么？' : 'What does it do?'}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {isZh ? activeStory.roleZh : activeStory.roleEn}
                    </p>
                  </section>

                  {/* Neutral everyday analogy */}
                  <div className="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
                    <strong className="font-semibold block mb-1">
                      {isZh ? '生活化类比' : 'Everyday analogy'}
                    </strong>
                    {isZh ? activeStory.metaphorZh : activeStory.metaphorEn}
                  </div>

                  {/* Neutral explanation */}
                  <div className="p-3.5 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60 text-xs sm:text-sm text-blue-900 dark:text-blue-200 leading-relaxed">
                    <strong className="font-semibold block mb-1">
                      {isZh ? '为什么要有它？' : 'Why does it exist?'}
                    </strong>
                    {isZh ? activeStory.whyZh : activeStory.whyEn}
                  </div>

                  {/* Layer-specific perspective */}
                  <div className="p-3.5 rounded-2xl bg-zinc-100/80 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                    <strong className="font-semibold block mb-1">
                      {isZh ? activeStory.perspectiveTitleZh : activeStory.perspectiveTitleEn}
                    </strong>
                    {isZh ? activeStory.perspectiveZh : activeStory.perspectiveEn}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center px-1 sm:px-3">
                <button
                  type="button"
                  onClick={() => moveStory(1)}
                  disabled={!canGoNext}
                  aria-label={isZh ? '下一个概念' : 'Next concept'}
                  data-testid="story-next"
                  className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors sm:h-12 sm:w-12 ${
                    canGoNext
                      ? 'border-zinc-200 bg-white text-zinc-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-blue-700 dark:hover:bg-blue-950/40 dark:hover:text-blue-300'
                      : 'cursor-not-allowed border-zinc-200 bg-zinc-100 text-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-700'
                  }`}
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Modal Footer with Actions */}
            <div className="flex items-center justify-end border-t border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-850">
              <button
                type="button"
                onClick={() => {
                  const target = activeStory.targetModule;
                  setActiveStory(null);
                  onNavigateTab(target);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5"
              >
                <span>{isZh ? '前往该专区查看实战成果' : 'Explore Hands-on Hub'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

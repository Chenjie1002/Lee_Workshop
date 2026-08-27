import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  HelpCircle, 
  ArrowRight, 
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  Zap, 
  Cpu, 
  Cloud, 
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
  titleZh: string;
  titleEn: string;
  readTime: string;
  metaphorZh: string;
  metaphorEn: string;
  painPointZh: string;
  painPointEn: string;
  solutionZh: string;
  solutionEn: string;
  targetModule: ModuleCategory;
  tagsZh: string[];
  tagsEn: string[];
}

// 2-minute snackable explanations explaining the 6 universal industrial stacks
const INDUSTRY_STACK_STORIES: GuidedTopic[] = [
  {
    id: 'story-layer0',
    titleZh: '1. 传感器 / 控制器：工业现场的“感知与执行手足”',
    titleEn: '1. Sensors & Controllers: Physical Perception & Actuation',
    readTime: '2 min',
    metaphorZh: '👀 就像人类的眼睛、皮肤感官与手指肌肉——实时感知温度、压力、振动，并驱动电机或阀门动作。',
    metaphorEn: '👀 Like human senses and muscles—detecting temperature, pressure, vibration and driving motors.',
    painPointZh: '现场强电磁干扰和高温震动环境下，普通家用传感器信号失真、易被烧毁，导致控制系统无法获取真实的物理量。',
    painPointEn: 'Harsh industrial EMI and thermal noise distort non-industrial signals, causing critical measurement failures.',
    solutionZh: '采用 2500V 磁隔离、4-20mA 恒流环与工业级差分电路，保障极端恶劣环境下的超低噪声精准采集。',
    solutionEn: '2500V galvanic isolation and 4-20mA current loops ensure noise-immune, robust data acquisition.',
    targetModule: 'embedded',
    tagsZh: ['传感器/执行器', '磁隔离', '抗干扰'],
    tagsEn: ['Sensors', 'Galvanic Isolation', 'EMI Immune']
  },
  {
    id: 'story-layer1',
    titleZh: '2. PLC (可编程逻辑控制器)：毫秒级确定性“无意识反射弧”',
    titleEn: '2. PLC: Deterministic Millisecond Reflex Arc',
    readTime: '2 min',
    metaphorZh: '🏭 就像人体的脊髓反射——手指碰到滚烫铁水瞬间缩回，根本不需要等大脑慢慢思考。',
    metaphorEn: '🏭 Like a human reflex arc—pulling your hand back from boiling water in milliseconds without brain delay.',
    painPointZh: '现场机械手臂以每秒数米高速运动，如果用普通电脑控制，一旦操作系统卡顿或死机 0.1 秒，就会发生严重的机床撞击甚至伤人事故。',
    painPointEn: 'High-speed industrial robots crash catastrophically if standard PC operating systems freeze for even 100ms.',
    solutionZh: '工控设计师发明了 PLC 与硬件中断周期，保证每 1~2 毫秒必定执行完一遍控制循环，永不死机、绝对准时。',
    solutionEn: 'PLC provides guaranteed hard real-time execution every 1-2 milliseconds with deterministic reliability.',
    targetModule: 'plc',
    tagsZh: ['PLC', '硬实时', '绝对准时'],
    tagsEn: ['PLC', 'Hard Real-Time', 'Deterministic']
  },
  {
    id: 'story-layer2',
    titleZh: '3. 数据采集 / 边缘计算：现场就近过滤的“就地交警”',
    titleEn: '3. Data Acquisition & Edge Computing: Local Traffic Officer',
    readTime: '2 min',
    metaphorZh: '⚡ 就像十字路口的现场交警——红绿灯故障或车辆急刹时就地指挥，不需要把每个车轮转速都汇报给市政总指挥部。',
    metaphorEn: '⚡ Like an on-site traffic officer making split-second decisions at an intersection without calling headquarters.',
    painPointZh: '高频振动与温度传感器每秒产生数百兆字节数据，全部传上云不仅带宽费用高昂，而且几十毫秒的网络延迟无法满足急停保护。',
    painPointEn: 'Streaming raw high-frequency sensor streams to cloud costs excessive bandwidth and introduces unacceptable latency.',
    solutionZh: '利用 STM32 等边缘 MCU（TinyML）在现场 4 毫秒内完成电机磨损异常推理，仅将提取的特征健康指标向上传输。',
    solutionEn: 'STM32 TinyML microcontrollers run inference in 4ms locally, uploading only filtered health indicators.',
    targetModule: 'edge_ai',
    tagsZh: ['数据采集', '边缘计算', 'STM32 TinyML'],
    tagsEn: ['DAQ', 'Edge Computing', 'TinyML']
  },
  {
    id: 'story-layer3',
    titleZh: '4. 制造执行系统 (MES)：车间生产与质量的“电子病历本”',
    titleEn: '4. Manufacturing Execution (MES): Digital Health Record for Production',
    readTime: '2 min',
    metaphorZh: '📋 就像医院的电子病历系统——哪位医生、在什么时间、用了哪批批号的心脏支架，全程终身可查。',
    metaphorEn: '📋 Like a hospital surgical record—tracking exactly who operated, when, and with which serialized part batch.',
    painPointZh: '一旦某批汽车刹车盘出现裂纹，若只看监控大屏，根本查不出这批零件是哪个工人、哪批钢材、哪台冲压机生产的，只能全厂盲目召回。',
    painPointEn: 'Without MES, defective batch root causes cannot be localized, forcing costly full-product recalls.',
    solutionZh: 'MES 赋予每个零件唯一的“数字身份证”，扫码上料、记录每道工序工艺参数，实现防呆防错与终身质量反查。',
    solutionEn: 'MES assigns digital product passports to every serial number, validating recipes and enforcing traceability.',
    targetModule: 'mes',
    tagsZh: ['MES', '批次追溯', '防错防漏'],
    tagsEn: ['MES', 'Traceability', 'Poka-Yoke']
  },
  {
    id: 'story-layer4',
    titleZh: '5. 企业资源计划 (ERP)：商业运营与财务扣料的“收银总账”',
    titleEn: '5. Enterprise Resource Planning (ERP): Business & Financial Ledger',
    readTime: '2 min',
    metaphorZh: '💼 就像餐厅的收银与供应链总账——前台卖出一份牛排，后厨仓库自动扣除一块牛肉库存并生成财务利润报表。',
    metaphorEn: '💼 Like an automated restaurant ERP—selling one steak automatically deducts beef inventory and records profit.',
    painPointZh: '过去车间做完了订单，月末还要靠人工手写单据给财务，往往导致库存对不上、缺料停产、交期严重延误。',
    painPointEn: 'Manual paper handovers between shop-floor and accounting cause chronic inventory mismatches and stockout delays.',
    solutionZh: '通过 ISA-95 标准将 ERP 与 MES 打通，车间每产出一个合格品，ERP 自动实时反冲扣减原材料库存，产供销财务实时一体。',
    solutionEn: 'ISA-95 bridges ERP with MES, automatically backflushing raw materials in real-time as units finish.',
    targetModule: 'erp_cloud',
    tagsZh: ['ERP', '自动扣料', '实时财务'],
    tagsEn: ['ERP', 'Backflushing', 'Supply Chain']
  },
  {
    id: 'story-layer5',
    titleZh: '6. 工业云 (Cloud)：多厂协同与全局智能的“大脑指挥中心”',
    titleEn: '6. Industrial Cloud: Enterprise Intelligence Center',
    readTime: '2 min',
    metaphorZh: '🌐 就像集团的中央总调度室——统筹分布在全国十几个工厂的产能负荷、物料调配与全局大模型知识沉淀。',
    metaphorEn: '🌐 Like a central airline control tower—coordinating fleet logistics, schedules, and global maintenance.',
    painPointZh: '单个工厂的数据处于孤岛状态，专家经验无法沉淀，跨区域产能调配与大模型深度分析缺乏统一底座。',
    painPointEn: 'Siloed plant data prevents enterprise-wide benchmarking, cross-factory scheduling, and centralized AI analytics.',
    solutionZh: '利用工业云统一汇总各厂脱敏指标，支撑大模型知识库（RAG）、设备寿命预测与全局供应链敏捷调度。',
    solutionEn: 'Industrial Cloud unifies cross-plant telemetry for enterprise RAG knowledge bases and predictive analytics.',
    targetModule: 'erp_cloud',
    tagsZh: ['工业云', '多厂协同', '云端大模型'],
    tagsEn: ['Cloud', 'Multi-Plant', 'Cloud AI']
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
  // Step 2: Immediate Goal / Pain point
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  // Active story reader modal / popover
  const [activeStory, setActiveStory] = useState<GuidedTopic | null>(null);

  const personas = [
    {
      id: 'non_tech',
      icon: BookOpen,
      titleZh: '通识爱好者 / 业务与管理者',
      titleEn: 'Explorer / Business & Management',
      descZh: '想用通俗易懂的大白话搞懂工业概念、技术栈痛点与商业价值',
      descEn: 'Want intuitive metaphors & clear business ROI without confusing jargon'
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
      descZh: '关注 STM32 MCU 跑 TinyML 小模型、意法半导体 Cube.AI 与板卡硬件',
      descEn: 'Interested in STM32 TinyML on microcontrollers, Cube.AI & isolated hardware'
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
        titleZh: '2 分钟搞懂：工业 5 层堆栈与工业云是干什么的？',
        titleEn: '2-Min Primer: Why did designers define the 5 ISA-95 stacks?',
        descZh: '用生活比喻逐层拆解现场设备、PLC、SCADA、MES、ERP 与工业云的痛点与解决思路。',
        descEn: 'Step-by-step metaphors explaining field, PLC, SCADA, MES, ERP & Cloud.',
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
        titleZh: '意法半导体 STM32Cube.AI 小模型部署全流程',
        titleEn: 'STM32Cube.AI TinyML MCU Deployment Guide',
        descZh: '详解如何将神经网络压缩为 C 代码并烧录至 STM32 单片机。',
        descEn: 'Compressing neural networks into C routines on low-power STM32 MCUs.',
        target: 'edge_ai'
      },
      {
        id: 'g_nanoedge',
        icon: Zap,
        titleZh: 'ST NanoEdge AI 振动异常与预测性维护实战',
        titleEn: 'ST NanoEdge AI Vibration Predictive Maintenance',
        descZh: '零 AI 门槛在 MCU 上通过加速度传感器实现电机磨损健康度监控。',
        descEn: 'Anomaly detection for motors on microcontrollers with zero AI expertise.',
        target: 'edge_ai'
      },
      {
        id: 'g_hw_lab',
        icon: Radio,
        titleZh: '自研 8 通道热电偶 2500V 磁隔离采集板卡',
        titleEn: 'Proprietary 8-Ch Thermocouple Isolated DAQ Board',
        descZh: '抗工业强电磁干扰、MAX31855 与 FreeRTOS 固件架构。',
        descEn: '2500Vrms magnetic isolation, MAX31855 & FreeRTOS firmware design.',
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
                setSelectedGoal(null);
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
          <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden animate-scaleUp text-zinc-900 dark:text-zinc-100 flex flex-col max-h-[85vh]">
            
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
                onClick={() => setActiveStory(null)}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 text-sm font-bold px-2 py-1"
              >
                ✕
              </button>
            </div>

            {/* Story Navigation Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto p-2 bg-zinc-100/60 dark:bg-zinc-950/60 border-b border-zinc-200 dark:border-zinc-800 no-scrollbar">
              {INDUSTRY_STACK_STORIES.map((s, idx) => {
                const isActive = activeStory.id === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveStory(s)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-xs font-bold'
                        : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                    }`}
                  >
                    {idx + 1}. {isZh ? s.titleZh.split('：')[0] : s.titleEn.split(':')[0]}
                  </button>
                );
              })}
            </div>

            {/* Story Body Content */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-left">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                {isZh ? activeStory.titleZh : activeStory.titleEn}
              </h3>

              {/* Metaphor Callout */}
              <div className="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
                <strong className="font-semibold block mb-1">
                  {isZh ? '💡 生活化通俗比喻：' : '💡 Intuitive Metaphor:'}
                </strong>
                {isZh ? activeStory.metaphorZh : activeStory.metaphorEn}
              </div>

              {/* Problem Pain Point */}
              <div className="p-3.5 rounded-2xl bg-rose-50/80 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-900/60 text-xs sm:text-sm text-rose-900 dark:text-rose-200 leading-relaxed">
                <strong className="font-semibold block mb-1">
                  {isZh ? '⚠️ 工业界遇到了什么痛点？为什么必须要有它？' : '⚠️ What pain point forced engineers to invent this?'}
                </strong>
                {isZh ? activeStory.painPointZh : activeStory.painPointEn}
              </div>

              {/* The Engineering Solution */}
              <div className="p-3.5 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60 text-xs sm:text-sm text-blue-900 dark:text-blue-200 leading-relaxed">
                <strong className="font-semibold block mb-1">
                  {isZh ? '✅ 最终的设计解决方案与成效：' : '✅ The Architectural Solution & Gain:'}
                </strong>
                {isZh ? activeStory.solutionZh : activeStory.solutionEn}
              </div>
            </div>

            {/* Modal Footer with Actions */}
            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 flex items-center justify-between">
              <button
                onClick={() => {
                  const currIdx = INDUSTRY_STACK_STORIES.findIndex(s => s.id === activeStory.id);
                  const nextIdx = (currIdx + 1) % INDUSTRY_STACK_STORIES.length;
                  setActiveStory(INDUSTRY_STACK_STORIES[nextIdx]);
                }}
                className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-blue-600"
              >
                {isZh ? '看下一个概念 ➔' : 'Next Concept ➔'}
              </button>

              <button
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

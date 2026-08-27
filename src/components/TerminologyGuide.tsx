import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  TrendingUp, 
  Workflow, 
  GraduationCap, 
  Sparkles, 
  Cpu, 
  Layers, 
  Cloud, 
  Radio, 
  ShieldCheck, 
  Search, 
  Zap, 
  ExternalLink,
  ChevronRight,
  Lightbulb,
  Building2,
  Factory,
  Database,
  ArrowDown,
  Clock,
  Globe2,
  CheckCircle2,
  Bot,
  Compass,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { TerminologyItem, ModuleCategory, AppLanguage, UserRole } from '../types';
import { INITIAL_TERMINOLOGY_ITEMS } from '../data/terminologyData';

interface TerminologyGuideProps {
  onNavigateTab: (tab: ModuleCategory) => void;
  lang: AppLanguage;
  userRole: UserRole;
}

export const TerminologyGuide: React.FC<TerminologyGuideProps> = ({
  onNavigateTab,
  lang
}) => {
  const isZh = lang === 'zh';
  const [selectedTermId, setSelectedTermId] = useState<string>(INITIAL_TERMINOLOGY_ITEMS[0].id);
  const [activeStepTab, setActiveStepTab] = useState<number>(1);

  const currentTerm = useMemo(() => {
    return INITIAL_TERMINOLOGY_ITEMS.find(t => t.id === selectedTermId) || INITIAL_TERMINOLOGY_ITEMS[0];
  }, [selectedTermId]);

  const currentIndex = INITIAL_TERMINOLOGY_ITEMS.findIndex(t => t.id === currentTerm.id);

  const handlePrevLayer = () => {
    if (currentIndex > 0) {
      setSelectedTermId(INITIAL_TERMINOLOGY_ITEMS[currentIndex - 1].id);
      setActiveStepTab(1);
    }
  };

  const handleNextLayer = () => {
    if (currentIndex < INITIAL_TERMINOLOGY_ITEMS.length - 1) {
      setSelectedTermId(INITIAL_TERMINOLOGY_ITEMS[currentIndex + 1].id);
      setActiveStepTab(1);
    }
  };

  // Stack layer icons & colors mapping
  const getLayerMeta = (level: string) => {
    switch (level) {
      case 'L0_SENSOR':
        return { icon: Radio, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-950/40', border: 'border-amber-200 dark:border-amber-800' };
      case 'L1_PLC':
        return { icon: Cpu, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-950/40', border: 'border-emerald-200 dark:border-emerald-800' };
      case 'L2_EDGE':
        return { icon: Zap, color: 'text-cyan-500', bg: 'bg-cyan-50 dark:bg-cyan-950/40', border: 'border-cyan-200 dark:border-cyan-800' };
      case 'L2_SCADA':
        return { icon: Database, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/40', border: 'border-blue-200 dark:border-blue-800' };
      case 'L3_MES':
        return { icon: Factory, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-950/40', border: 'border-purple-200 dark:border-purple-800' };
      case 'L4_ERP':
        return { icon: Building2, color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-950/40', border: 'border-indigo-200 dark:border-indigo-800' };
      case 'L5_CLOUD':
        return { icon: Cloud, color: 'text-sky-500', bg: 'bg-sky-50 dark:bg-sky-950/40', border: 'border-sky-200 dark:border-sky-800' };
      default:
        return { icon: Layers, color: 'text-zinc-500', bg: 'bg-zinc-50 dark:bg-zinc-800', border: 'border-zinc-200 dark:border-zinc-700' };
    }
  };

  // Generate dynamic tabs based on stack layer
  const stepTabs = useMemo(() => {
    switch (currentTerm.stackLevel) {
      case 'L0_SENSOR':
        return [
          { step: 1, labelZh: '1. 它是什么与生活比喻', labelEn: '1. What Is It & Analogy', icon: BookOpen },
          { step: 2, labelZh: '2. 工业螺丝装配落地案例', labelEn: '2. Tightening Case Study', icon: Sparkles },
          { step: 3, labelZh: '3. 核心功能与抗扰机制', labelEn: '3. Function & Immunity', icon: ShieldCheck }
        ];
      case 'L1_PLC':
        return [
          { step: 1, labelZh: '1. 它是什么与生活比喻', labelEn: '1. What Is It & Analogy', icon: BookOpen },
          { step: 2, labelZh: '2. 为什么工业喜欢 PLC', labelEn: '2. Why Industry Chooses PLC', icon: TrendingUp },
          { step: 3, labelZh: '3. 必备技能树', labelEn: '3. Required Skills', icon: GraduationCap },
          { step: 4, labelZh: '4. 智能化展望 (Agent/Openness/Git-Ops)', labelEn: '4. Intelligent Outlook', icon: Bot }
        ];
      case 'L2_EDGE':
        return [
          { step: 1, labelZh: '1. 它是什么与生活比喻', labelEn: '1. What Is It & Analogy', icon: BookOpen },
          { step: 2, labelZh: '2. 为什么需要边缘计算', labelEn: '2. Why Edge Computing', icon: TrendingUp },
          { step: 3, labelZh: '3. 落地实施流程', labelEn: '3. Implementation Flow', icon: Workflow },
          { step: 4, labelZh: '4. 必备技能树', labelEn: '4. Required Skills', icon: GraduationCap },
          { step: 5, labelZh: '5. 智能化展望 (端云协同/多模态)', labelEn: '5. Edge AI Outlook', icon: Bot }
        ];
      case 'L2_SCADA':
        return [
          { step: 1, labelZh: '1. 它是什么与生活比喻', labelEn: '1. What Is It & Analogy', icon: BookOpen },
          { step: 2, labelZh: '2. 为什么需要 SCADA 数据中枢', labelEn: '2. Why SCADA Pipeline', icon: TrendingUp },
          { step: 3, labelZh: '3. 落地实施流程', labelEn: '3. Implementation Flow', icon: Workflow },
          { step: 4, labelZh: '4. 必备技能树', labelEn: '4. Required Skills', icon: GraduationCap },
          { step: 5, labelZh: '5. 智能化展望 (WebGPU 3D/AI降噪)', labelEn: '5. SCADA AI Outlook', icon: Bot }
        ];
      case 'L3_MES':
        return [
          { step: 1, labelZh: '1. 它是什么与生活比喻', labelEn: '1. What Is It & Analogy', icon: BookOpen },
          { step: 2, labelZh: '2. 为什么必须建设 MES 系统', labelEn: '2. Why Deploy MES', icon: TrendingUp },
          { step: 3, labelZh: '3. 落地实施流程', labelEn: '3. Implementation Flow', icon: Workflow },
          { step: 4, labelZh: '4. 必备技能树', labelEn: '4. Required Skills', icon: GraduationCap },
          { step: 5, labelZh: '5. 智能化展望 (AI-APS/无感视觉)', labelEn: '5. MES AI Outlook', icon: Bot }
        ];
      case 'L4_ERP':
        return [
          { step: 1, labelZh: '1. 它是什么与基础概念', labelEn: '1. Core Concepts & Backflush', icon: BookOpen },
          { step: 2, labelZh: '2. 国内外常用服务提供商', labelEn: '2. Global & Domestic Vendors', icon: Globe2 }
        ];
      case 'L5_CLOUD':
        return [
          { step: 1, labelZh: '1. 它是什么与宏伟概念', labelEn: '1. Macro Cloud Vision', icon: BookOpen },
          { step: 2, labelZh: '2. 宏大愿景与前沿探索方向', labelEn: '2. Grand Frontiers & Digital Thread', icon: Sparkles }
        ];
      default:
        return [
          { step: 1, labelZh: '1. 它是什么', labelEn: '1. What Is It', icon: BookOpen }
        ];
    }
  }, [currentTerm.stackLevel]);

  return (
    <div className="space-y-8 text-zinc-900 dark:text-zinc-100 transition-colors animate-fadeIn">
      
      {/* Header Banner */}
      <section className="p-6 sm:p-8 rounded-3xl bg-linear-to-br from-amber-50/70 via-blue-50/30 to-white dark:from-zinc-900 dark:via-zinc-900/90 dark:to-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-xs relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-800 text-xs font-semibold text-blue-700 dark:text-blue-300">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isZh ? '工业 4.0 垂直堆栈 // 自上而下通识科普与实战指引' : 'INDUSTRIAL 4.0 VERTICAL STACK GUIDE'}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {isZh ? '从 L0 现场感知，到 L5 全局工业云' : 'From L0 Physical Sensing to L5 Industrial Cloud'}
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {isZh 
              ? '按照人类自上而下的阅读逻辑排序：从 L0 现场物理信号感知与抗干扰，到 L1 毫秒级硬实时 PLC 控制，再到 L2 边缘计算、L2.5 SCADA 数据中枢、L3 MES 车间防错，并延伸至 L4 ERP 业务运营与 L5 宏观工业云脑。'
              : 'Structured top-down from L0 physical sensing and L1 real-time PLCs up to L2 edge computing, L2.5 SCADA, L3 MES, L4 ERP, and L5 industrial cloud.'}
          </p>
        </div>

        {/* Depth Progression Indicator Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 mt-6 text-xs">
          <div className="p-3.5 rounded-2xl bg-white/90 dark:bg-zinc-800/90 border border-zinc-200/80 dark:border-zinc-700/80 shadow-2xs space-y-1">
            <span className="text-zinc-500 dark:text-zinc-400 block text-xs font-medium">{isZh ? '阅读顺序' : 'Flow Order'}</span>
            <div className="text-sm sm:text-base font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
              <span className="font-mono">L0 ➔ L5</span>
              <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400">{isZh ? '(共 7 层)' : '(7 Layers)'}</span>
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/90 dark:bg-zinc-800/90 border border-zinc-200/80 dark:border-zinc-700/80 shadow-2xs space-y-1">
            <span className="text-zinc-500 dark:text-zinc-400 block text-xs font-medium">{isZh ? '认知递进' : 'Progression'}</span>
            <div className="text-sm sm:text-base font-bold text-indigo-600 dark:text-indigo-400">
              {isZh ? '微观物理 ➔ 宏观云脑' : 'Micro to Macro'}
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/90 dark:bg-zinc-800/90 border border-zinc-200/80 dark:border-zinc-700/80 shadow-2xs space-y-1">
            <span className="text-zinc-500 dark:text-zinc-400 block text-xs font-medium">{isZh ? '时效与确定性' : 'Determinism'}</span>
            <div className="text-sm sm:text-base font-bold text-emerald-600 dark:text-emerald-400">
              {isZh ? '微秒硬实时 ➔ 天级统计' : 'μs to Days'}
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/90 dark:bg-zinc-800/90 border border-zinc-200/80 dark:border-zinc-700/80 shadow-2xs space-y-1">
            <span className="text-zinc-500 dark:text-zinc-400 block text-xs font-medium">{isZh ? '通俗易懂' : 'Explainability'}</span>
            <div className="text-sm sm:text-base font-bold text-amber-600 dark:text-amber-400">
              {isZh ? '人话比喻 + 严谨定义' : 'Analogy + Real Cases'}
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Stack Layout: Left Stack Ladder + Right Progressive Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Industrial 4.0 Vertical Stack Navigation (7 Layers Stepper) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-mono flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>{isZh ? '工业4.0 垂直堆栈 (L0 ➔ L5)' : 'ISA-95 Vertical Stack'}</span>
            </h2>
            <span className="text-[10px] font-mono text-zinc-400">
              {currentIndex + 1} / {INITIAL_TERMINOLOGY_ITEMS.length}
            </span>
          </div>

          <div className="space-y-2 relative">
            {/* Visual connecting vertical line */}
            <div className="absolute left-6.5 top-4 bottom-4 w-0.5 bg-zinc-200 dark:bg-zinc-800 -z-0" />

            {INITIAL_TERMINOLOGY_ITEMS.map((item) => {
              const isSelected = item.id === selectedTermId;
              const meta = getLayerMeta(item.stackLevel);
              const ItemIcon = meta.icon;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedTermId(item.id);
                    setActiveStepTab(1);
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl transition-all duration-300 relative z-10 cursor-pointer flex items-center gap-3 border ${
                    isSelected
                      ? 'bg-white dark:bg-zinc-900 border-blue-500 dark:border-blue-500 shadow-md ring-2 ring-blue-500/25 -translate-y-0.5'
                      : 'bg-zinc-50/90 dark:bg-zinc-900/80 border-zinc-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-850 hover:border-blue-400/80 dark:hover:border-blue-500/70 hover:shadow-lg hover:shadow-blue-500/10 dark:hover:shadow-blue-500/15 hover:-translate-y-1 hover:ring-1 hover:ring-blue-400/30'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-105 ${
                    isSelected ? 'bg-blue-600 text-white border-blue-600 shadow-xs' : `${meta.bg} ${meta.color} ${meta.border}`
                  }`}>
                    <ItemIcon className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className={`text-xs font-bold truncate ${isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-900 dark:text-zinc-100'}`}>
                        {isZh ? item.stackLayerNameZh : item.stackLayerNameEn}
                      </span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-200/60 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-medium shrink-0">
                        {item.timeResolution.split(' ')[0]}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                      {isZh ? item.shortTag : item.termEn}
                    </p>
                  </div>

                  {isSelected && (
                    <ChevronRight className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Scope guidance card */}
          <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-zinc-800 border border-blue-200/80 dark:border-zinc-700 text-xs space-y-2 shadow-2xs">
            <div className="font-bold flex items-center gap-1.5 text-zinc-900 dark:text-white">
              <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>{isZh ? '学习建议：由微观到宏观' : 'Recommended Study Path'}</span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-200">
              {isZh 
                ? '先理解 L0 物理世界传感器和 L1 PLC 的毫秒确定性控制，再看 L2 边缘计算与 L2.5 SCADA 数据链路，最后了解 L3 MES 车间防错与 L4/L5 商业云脑。'
                : 'Master L0 sensing and L1 PLC determinism first, then explore L2 edge, L2.5 SCADA pipelines, and upper enterprise MES/ERP/Cloud systems.'}
            </p>
          </div>
        </div>

        {/* Right Column: Layer Detailed Deep-Dive Workbench */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Active Layer Header Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-sm space-y-4">
            
            {/* Top row: Stack Badge + Depth Scope + Time Latency */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-xl text-xs font-mono font-extrabold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                  {currentTerm.stackLevel.replace('_', ' ')}
                </span>
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  {isZh ? currentTerm.stackLayerNameZh : currentTerm.stackLayerNameEn}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>{isZh ? '响应时延：' : 'Latency: '} {currentTerm.timeResolution}</span>
              </div>
            </div>

            {/* Title & Metaphor summary */}
            <div className="space-y-2.5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">
                {isZh ? currentTerm.term : currentTerm.termEn}
              </h2>
              
              {/* Everyday Metaphor Card */}
              <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/40 text-amber-900 dark:text-amber-200 text-xs sm:text-sm flex items-start gap-3">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <div className="font-bold text-amber-800 dark:text-amber-300 mb-1">
                    {isZh ? '💡 生活大白话比喻（让人人秒懂）：' : '💡 Intuitive Everyday Analogy:'}
                  </div>
                  {isZh ? currentTerm.metaphor : currentTerm.metaphorEn}
                </div>
              </div>

              {/* Depth Scope description */}
              <div className="text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800/60 p-3.5 rounded-2xl border border-zinc-100 dark:border-zinc-800 leading-relaxed">
                {isZh ? currentTerm.depthScopeZh : currentTerm.depthScopeEn}
              </div>
            </div>

            {/* Dynamic Learning Tabs Navigation */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-zinc-100 dark:border-zinc-800 no-scrollbar">
              {stepTabs.map((tab) => {
                const TabIcon = tab.icon;
                const isActive = activeStepTab === tab.step;
                return (
                  <button
                    key={tab.step}
                    type="button"
                    onClick={() => setActiveStepTab(tab.step)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                        : 'bg-zinc-100/80 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                  >
                    <TabIcon className="w-3.5 h-3.5" />
                    <span>{isZh ? tab.labelZh : tab.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tab Dynamic Content Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-sm min-h-[300px]">
            
            {/* ==========================================
                TAB 1: What is it & Definitions
               ========================================== */}
            {activeStepTab === 1 && (
              <div className="space-y-5 animate-fadeIn">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-500" />
                    <span>{isZh ? '严谨专业描述与技术本质' : 'Rigorous Engineering Definition'}</span>
                  </h3>
                  <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {isZh ? currentTerm.whatIsIt : currentTerm.whatIsItEn}
                  </p>
                </div>

                {/* Purpose & Function (if available) */}
                {currentTerm.purposeAndFunction && (
                  <div className="p-4 rounded-2xl bg-zinc-50/90 dark:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-700 shadow-2xs space-y-1.5">
                    <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>{isZh ? '它用来干什么？' : 'Primary Objective:'}</span>
                    </div>
                    <p className="text-xs text-zinc-700 dark:text-zinc-200 leading-relaxed pl-5.5">
                      {isZh ? currentTerm.purposeAndFunction : currentTerm.purposeAndFunctionEn}
                    </p>
                  </div>
                )}

                {/* Example scenario (Practical industry case study) */}
                {currentTerm.exampleScenario && currentTerm.stackLevel !== 'L0_SENSOR' && (
                  <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/50 space-y-1.5">
                    <div className="text-xs font-bold text-blue-800 dark:text-blue-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isZh ? '实际工业落地场景案例：' : 'Practical Industry Case Study:'}</span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {isZh ? currentTerm.exampleScenario : currentTerm.exampleScenarioEn}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* ==========================================
                TAB 2: L0 Tightening Case OR Why Industry Needs It / ERP Vendors / Cloud Vision
               ========================================== */}
            {activeStepTab === 2 && currentTerm.stackLevel === 'L0_SENSOR' && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>{isZh ? '实际工业落地案例：装配工艺 —— 螺丝拧紧' : 'Industrial Case: Screw Tightening'}</span>
                </h3>

                <div className="p-5 rounded-2xl bg-linear-to-br from-amber-50/50 via-white to-amber-50/30 dark:from-zinc-800/80 dark:via-zinc-850 dark:to-zinc-800 border border-amber-200/80 dark:border-zinc-700 space-y-3">
                  <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                    {isZh ? currentTerm.exampleScenario : currentTerm.exampleScenarioEn}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                    <div className="p-3 rounded-xl bg-white dark:bg-zinc-800 border border-amber-100 dark:border-zinc-700">
                      <div className="font-bold text-amber-600 dark:text-amber-400">1. 扭矩传感器</div>
                      <div className="text-zinc-500 dark:text-zinc-400 text-[11px] mt-1">毫秒采集动态扭力曲线 (5.0 N·m)</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-zinc-800 border border-amber-100 dark:border-zinc-700">
                      <div className="font-bold text-amber-600 dark:text-amber-400">2. 角度编码器</div>
                      <div className="text-zinc-500 dark:text-zinc-400 text-[11px] mt-1">记录螺丝旋转圈数与角度 (720°)</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-zinc-800 border border-amber-100 dark:border-zinc-700">
                      <div className="font-bold text-amber-600 dark:text-amber-400">3. 到位接近开关</div>
                      <div className="text-zinc-500 dark:text-zinc-400 text-[11px] mt-1">吹送螺丝落座与夹紧物理确认</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Why Industry Needs It (for L1, L2, L2.5, L3) */}
            {activeStepTab === 2 && currentTerm.whyNeedItPoints && currentTerm.stackLevel !== 'L0_SENSOR' && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <span>{isZh ? (currentTerm.whyNeedItTitleZh || '为什么需要它') : (currentTerm.whyNeedItTitleEn || 'Why Need It')}</span>
                </h3>
                
                <div className="grid grid-cols-1 gap-3.5">
                  {currentTerm.whyNeedItPoints.map((point, i) => (
                    <div 
                      key={i}
                      className="p-4 rounded-2xl bg-zinc-50/90 dark:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-700 space-y-1.5 shadow-2xs"
                    >
                      <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-md bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span>{isZh ? point.titleZh : point.titleEn}</span>
                      </div>
                      <p className="text-xs text-zinc-700 dark:text-zinc-200 leading-relaxed pl-7">
                        {isZh ? point.descZh : point.descEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* L4 ERP Vendors (Tab 2) */}
            {activeStepTab === 2 && currentTerm.erpVendors && (
              <div className="space-y-5 animate-fadeIn">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Globe2 className="w-4 h-4 text-indigo-500" />
                  <span>{isZh ? '国内外常用主流 ERP 服务提供商' : 'Global & Domestic ERP Vendors Landscape'}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentTerm.erpVendors.map((cat, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-3">
                      <div className="text-xs font-extrabold text-zinc-900 dark:text-zinc-100 border-b border-zinc-200 dark:border-zinc-700 pb-2">
                        {isZh ? cat.categoryZh : cat.categoryEn}
                      </div>
                      <div className="space-y-2.5">
                        {cat.vendors.map((v, vIdx) => (
                          <div key={vIdx} className="p-2.5 rounded-xl bg-white dark:bg-zinc-850 border border-zinc-150 dark:border-zinc-750 text-xs">
                            <div className="font-bold text-indigo-600 dark:text-indigo-400 flex items-center justify-between">
                              <span>{v.name}</span>
                              <span className="text-[10px] font-mono text-zinc-400">{v.country}</span>
                            </div>
                            <p className="text-zinc-600 dark:text-zinc-400 text-[11px] mt-1 leading-relaxed">
                              {isZh ? v.highlightZh : v.highlightEn}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* L5 Grand Cloud Vision (Tab 2) */}
            {activeStepTab === 2 && currentTerm.grandVisionPoints && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-sky-500" />
                  <span>{isZh ? '工业云宏大愿景与前沿探索方向' : 'Industrial Cloud Grand Frontiers'}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentTerm.grandVisionPoints.map((point, i) => (
                    <div 
                      key={i}
                      className="p-4 rounded-2xl bg-sky-50/40 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/40 space-y-1.5"
                    >
                      <div className="text-xs font-bold text-sky-900 dark:text-sky-300">
                        {isZh ? point.titleZh : point.titleEn}
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {isZh ? point.descZh : point.descEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==========================================
                TAB 3: L0 Immunity OR Implementation Flow (L2, L2.5, L3) OR L1 Skills
               ========================================== */}
            {activeStepTab === 3 && currentTerm.stackLevel === 'L0_SENSOR' && currentTerm.whyNeedItPoints && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  <span>{isZh ? 'L0 核心功能与硬件抗扰机制' : 'L0 Core Functions & Galvanic Isolation'}</span>
                </h3>

                <div className="grid grid-cols-1 gap-3">
                  {currentTerm.whyNeedItPoints.map((point, i) => (
                    <div 
                      key={i}
                      className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/70 space-y-1"
                    >
                      <div className="text-xs font-bold text-amber-700 dark:text-amber-300">
                        {isZh ? point.titleZh : point.titleEn}
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {isZh ? point.descZh : point.descEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Application Flow (L2, L2.5, L3 - Tab 3) */}
            {activeStepTab === 3 && currentTerm.applicationFlow && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-indigo-500" />
                  <span>{isZh ? '工程落地实施标准工序' : 'Implementation Engineering Flow'}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentTerm.applicationFlow.map((flow) => (
                    <div 
                      key={flow.step}
                      className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/70 space-y-2 flex flex-col justify-between"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-md bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                            {flow.step}
                          </span>
                          <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                            {isZh ? flow.title : flow.titleEn}
                          </h4>
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                          {isZh ? flow.desc : flow.descEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* L1 Skills (Tab 3) */}
            {activeStepTab === 3 && currentTerm.stackLevel === 'L1_PLC' && currentTerm.prerequisites && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-emerald-500" />
                  <span>{isZh ? 'PLC 必备技能树清单' : 'Required PLC Skill Tree'}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentTerm.prerequisites.map((req, i) => (
                    <div 
                      key={i}
                      className="p-4 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 space-y-2.5"
                    >
                      <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                        {isZh ? req.field : req.fieldEn}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {req.skills.map((s, idx) => (
                          <span 
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-emerald-100 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==========================================
                TAB 4: Skills (L2, L2.5, L3) OR Intelligent Outlook (L1)
               ========================================== */}
            {activeStepTab === 4 && currentTerm.stackLevel === 'L1_PLC' && currentTerm.intelligentOutlook && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Bot className="w-4 h-4 text-blue-500" />
                  <span>{isZh ? '智能化展望（AI Agent、Openness 与 Git-Ops）' : 'Intelligent Outlook (Agent & Git-Ops)'}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentTerm.intelligentOutlook.map((item, idx) => (
                    <div 
                      key={idx}
                      className="p-4 rounded-2xl bg-blue-50/40 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-blue-900 dark:text-blue-300">
                          {isZh ? item.titleZh : item.titleEn}
                        </div>
                        {item.tagZh && (
                          <span className="px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900 text-[10px] font-mono font-bold text-blue-700 dark:text-blue-300">
                            {isZh ? item.tagZh : item.tagEn}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {isZh ? item.descZh : item.descEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Required Skills (L2, L2.5, L3 - Tab 4) */}
            {activeStepTab === 4 && currentTerm.stackLevel !== 'L1_PLC' && currentTerm.prerequisites && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-purple-500" />
                  <span>{isZh ? 'OT-IT 跨界必备前置技能树清单' : 'Required Cross-Domain Skill Tree'}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentTerm.prerequisites.map((req, i) => (
                    <div 
                      key={i}
                      className="p-4 rounded-2xl bg-purple-50/40 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/40 space-y-2.5"
                    >
                      <div className="text-xs font-bold text-purple-800 dark:text-purple-300">
                        {isZh ? req.field : req.fieldEn}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {req.skills.map((s, idx) => (
                          <span 
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-purple-100 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==========================================
                TAB 5: Intelligent Outlook (L2, L2.5, L3)
               ========================================== */}
            {activeStepTab === 5 && currentTerm.intelligentOutlook && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Bot className="w-4 h-4 text-cyan-500" />
                  <span>{isZh ? '智能化展望与前沿融合' : 'Intelligent Outlook & AI Frontiers'}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentTerm.intelligentOutlook.map((item, idx) => (
                    <div 
                      key={idx}
                      className="p-4 rounded-2xl bg-cyan-50/40 dark:bg-cyan-950/20 border border-cyan-100 dark:border-cyan-900/40 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-cyan-900 dark:text-cyan-300">
                          {isZh ? item.titleZh : item.titleEn}
                        </div>
                        {item.tagZh && (
                          <span className="px-1.5 py-0.5 rounded bg-cyan-100 dark:bg-cyan-900 text-[10px] font-mono font-bold text-cyan-700 dark:text-cyan-300">
                            {isZh ? item.tagZh : item.tagEn}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {isZh ? item.descZh : item.descEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Actions: Prev Layer / Next Layer / Jump to Practical Lab */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-zinc-100 dark:border-zinc-800 mt-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevLayer}
                  disabled={currentIndex === 0}
                  className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{isZh ? '上一层堆栈' : 'Previous Layer'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextLayer}
                  disabled={currentIndex === INITIAL_TERMINOLOGY_ITEMS.length - 1}
                  className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>{isZh ? '下一层堆栈' : 'Next Layer'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {currentTerm.relatedModule && (
                <button
                  type="button"
                  onClick={() => onNavigateTab(currentTerm.relatedModule!)}
                  className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{isZh ? '直达该层实操工坊' : 'Open Practical Module'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

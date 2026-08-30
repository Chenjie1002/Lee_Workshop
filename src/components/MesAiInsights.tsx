import React, { useState } from 'react';
import { 
  BrainCircuit, 
  Sparkles, 
  Layers, 
  FileText, 
  Cpu, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  HelpCircle, 
  ArrowRight, 
  CheckCircle2, 
  Send,
  Loader2,
  Bookmark,
  Share2,
  Copy,
  Check
} from 'lucide-react';
import { Article } from '../types';

interface MesAiInsightsProps {
  articles: Article[];
  onOpenArticle: (article: Article) => void;
  onOpenNewArticle: () => void;
}

export const MesAiInsights: React.FC<MesAiInsightsProps> = ({
  articles,
  onOpenArticle,
  onOpenNewArticle
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'insights' | 'ai_trends' | 'copilot'>('insights');
  
  // Copilot State
  const [scenarioInput, setScenarioInput] = useState<string>('');
  const [selectedPreset, setSelectedPreset] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedSolution, setGeneratedSolution] = useState<{
    scenarioName: string;
    level1_data: string;
    level2_edge: string;
    level3_mes: string;
    level4_ai: string;
    roiExpectation: string;
  } | null>({
    scenarioName: '新能源电池模组注塑模具过热与缺陷根因预测',
    level1_data: '通过 S7-1500 + 自研 ThermoMod-8 板卡采集 8 通道模温与注塑压力曲线 (采样率 50ms)。',
    level2_edge: '在边缘网关进行温度梯度微积分计算与特征提取，经由 OPC UA Sparkplug B 上报。',
    level3_mes: 'MES 实时将模温偏差与当前工单批次绑定；当预测温度超出 3σ 时，发出受控停机请求并派发维护工单，实际联锁由控制/安全系统执行。',
    level4_ai: '采用 LightGBM 异常时序回归 + LLM 故障知识库 RAG，自动输出《模温异常分析报告》及维修 SOP。',
    roiExpectation: '模具寿命延长 22%，废品率从 1.8% 压降至 0.28%，年节约损耗 80+ 万元。'
  });

  const [copiedSolution, setCopiedSolution] = useState(false);

  const mesArticles = articles.filter(a => a.category === 'mes');

  const presets = [
    {
      id: 'p1',
      title: '注塑车间模温异常与制品变形预测',
      desc: '注塑模具温差过大导致良品率波动，希望利用时序温度+AI预测变形'
    },
    {
      id: 'p2',
      title: '数控机床主轴刀具磨损预测性维护 (PdM)',
      desc: '通过主轴三相电流畸变与振动加速度特征，实现刀具剩余寿命 (RUL) 预警'
    },
    {
      id: 'p3',
      title: 'SMT 表面贴装产线多维质量追溯与动态排产',
      desc: '面对紧急插单与物料批次缺料，实现 MES 自适应重排产与防错防呆'
    }
  ];

  const handleGenerateCopilot = (customText?: string) => {
    const text = customText || scenarioInput || '标准注塑车间生产异常诊断';
    setIsGenerating(true);

    setTimeout(() => {
      setGeneratedSolution({
        scenarioName: text,
        level1_data: `【现场感知与控制（Level 0–2）】：采用 PLC 实时采集设备 ${text} 相关的核心物理量（包括压力、电流波形、脉冲计数），通过 SCL 高频中断实现 10ms 环形缓存。`,
        level2_edge: `【边缘智能与 SCADA（按功能落在 Level 2 或 Level 3）】：边缘网关执行 FFT 快速傅里叶变换提取谐波能量，通过 OPC UA / MQTT Sparkplug 格式发布至时序存储。`,
        level3_mes: `【MES 运营层 L3】：MES 调度引擎将工艺参数与工单 (Work Order) 精准对齐，建立数字物料批次身份证 (Lot Genealogy)，异常时自动闭环调度。`,
        level4_ai: `【工业云与企业级 AI（非编号扩展平面）】：部署基于工业大模型 + RAG 知识图谱的专家诊断智能体，5秒内完成多维报警时序根因排查 (RCA)，并生成维修指引。`,
        roiExpectation: `综合设备综合效率 OEE 提升 8~12%，突发非计划停机减少 40% 以上。`
      });
      setIsGenerating(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner (Apple Style) */}
      <div className="rounded-3xl bg-gradient-to-b from-[#1c1c1e] to-[#121214] border border-white/10 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#bf5af2]/10 text-[#bf5af2] border border-[#bf5af2]/20">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              MES 制造执行系统 & AI 智造洞察
            </h1>
          </div>
          <p className="text-xs text-[#86868b] max-w-2xl leading-relaxed">
            以 ISA-95 Level 0–4 为基准，并把 AI 作为跨层扩展平面，探讨传统 MES 痛点演进与现代智能制造闭环
          </p>
        </div>

        {/* Sub-tab Navigation (Apple Segmented Bar) */}
        <div className="flex items-center gap-1 bg-[#161617] p-1 rounded-full border border-white/10 shrink-0">
          <button
            id="subtab-mes-insights"
            onClick={() => setActiveSubTab('insights')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSubTab === 'insights'
                ? 'bg-[#2c2c2e] text-white shadow-sm border border-white/15'
                : 'text-[#86868b] hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>MES 核心理解与文章 ({mesArticles.length})</span>
          </button>

          <button
            id="subtab-ai-trends"
            onClick={() => setActiveSubTab('ai_trends')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSubTab === 'ai_trends'
                ? 'bg-[#2c2c2e] text-white shadow-sm border border-white/15'
                : 'text-[#86868b] hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#bf5af2]" />
            <span>AI 工业大模型洞察</span>
          </button>

          <button
            id="subtab-copilot"
            onClick={() => setActiveSubTab('copilot')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSubTab === 'copilot'
                ? 'bg-[#2c2c2e] text-white shadow-sm border border-white/15'
                : 'text-[#86868b] hover:text-white'
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5 text-[#2997ff]" />
            <span>AI 方案蓝图生成器</span>
          </button>
        </div>
      </div>

      {/* Subtab 1: MES Insights Articles */}
      {activeSubTab === 'insights' && (
        <div className="space-y-6">
          
          {/* ISA-95 Functional Model Visual Matrix */}
          <div className="p-6 rounded-3xl bg-[#161617] border border-white/10 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#bf5af2]" />
                我对 ISA-95 标准在制造现场落地的核心理解架构
              </h3>
              <span className="text-[11px] text-[#86868b] font-mono">MOM / MES 核心活动模型</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="p-4 rounded-2xl bg-[#1c1c1e] border border-white/5 space-y-1.5">
                <div className="text-xs font-semibold text-[#64d2ff] font-mono">1. 详细生产排程 (APS)</div>
                <p className="text-[11px] text-[#a1a1a6] leading-relaxed">
                  不再是静态的 Excel 表格，而是基于设备实时状态与物料齐套率的自适应动态插单引擎。
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#1c1c1e] border border-white/5 space-y-1.5">
                <div className="text-xs font-semibold text-[#30d158] font-mono">2. 全生命周期质量追溯</div>
                <p className="text-[11px] text-[#a1a1a6] leading-relaxed">
                  正反向穿透：通过二维码/RFID将单个电芯或总成与毫秒级焊接电流曲线建立精确绑定。
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#1c1c1e] border border-white/5 space-y-1.5">
                <div className="text-xs font-semibold text-[#ff9f0a] font-mono">3. 综合设备效率 (OEE)</div>
                <p className="text-[11px] text-[#a1a1a6] leading-relaxed">
                  可用率(A) × 表现性(P) × 质量(Q)，结合微小停机秒级抓取，彻底消除隐形效率黑洞。
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#1c1c1e] border border-white/5 space-y-1.5">
                <div className="text-xs font-semibold text-[#da8fff] font-mono">4. 现场防错与 SOP 协同</div>
                <p className="text-[11px] text-[#a1a1a6] leading-relaxed">
                  力矩枪联动、扫码防呆校验，将工艺工程师的严格规范强制落地到每个工位执行端。
                </p>
              </div>
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {mesArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => onOpenArticle(art)}
                className="group p-6 rounded-2xl bg-[#161617] border border-white/10 hover:border-[#bf5af2]/50 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#2c2c2e] text-[#da8fff] border border-white/10 font-medium">
                      MES 深度剖析
                    </span>
                    <span className="text-xs text-[#86868b]">{art.date} • {art.readTime}</span>
                  </div>

                  <h3 className="text-base font-semibold text-white group-hover:text-[#da8fff] transition-colors">
                    {art.title}
                  </h3>

                  <p className="text-xs text-[#a1a1a6] leading-relaxed line-clamp-3">
                    {art.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {art.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#1c1c1e] text-[#86868b]">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/10 text-xs">
                  <span className="text-[#86868b] font-mono">作者: {art.author}</span>
                  <span className="text-[#bf5af2] font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>阅读全文</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Subtab 2: AI Trends & Insights */}
      {activeSubTab === 'ai_trends' && (
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            <div className="p-6 rounded-2xl bg-[#161617] border border-white/10 space-y-3 shadow-lg">
              <div className="p-2.5 rounded-xl bg-[#bf5af2]/10 text-[#bf5af2] w-fit">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-white">
                1. 工业现场知识库问答 (RAG)
              </h3>
              <p className="text-xs text-[#a1a1a6] leading-relaxed">
                将西门子/ABB 变频器说明书、产线电气图纸及数十万条历史维修工单通过 Embedding 存入向量库。维修电工现场拍照或提问，AI 5 秒内精准定位故障代码排查 SOP。
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#161617] border border-white/10 space-y-3 shadow-lg">
              <div className="p-2.5 rounded-xl bg-[#2997ff]/10 text-[#2997ff] w-fit">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-white">
                2. SCL / PLC 代码智能重构
              </h3>
              <p className="text-xs text-[#a1a1a6] leading-relaxed">
                利用微调后的代码大模型，自动将非标设备的工艺流程描述转化为符合 IEC 61131-3 标准的 SCL 代码块，并自动注入单元测试逻辑与 Openness 导出标签。
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#161617] border border-white/10 space-y-3 shadow-lg">
              <div className="p-2.5 rounded-xl bg-[#30d158]/10 text-[#30d158] w-fit">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-white">
                3. 报警根因分析 (RCA 智能体)
              </h3>
              <p className="text-xs text-[#a1a1a6] leading-relaxed">
                解决 SCADA “报警风暴”痛点：当十几台设备连锁停机时，AI 自动在毫秒级时序拓扑中追溯出最初的单点诱发源（如气压波动导致夹爪失步），过滤冗余次生报警。
              </p>
            </div>

          </div>

          {/* Deep Insight Paper Box */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#241a2e] to-[#161617] border border-[#bf5af2]/30 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#bf5af2]/20 text-[#da8fff]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white tracking-tight">
                我的工业 4.0 核心哲学：物理机理 (Physics) 与数据智能 (AI) 的双螺旋结合
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-[#d2d2d7] leading-relaxed">
              纯粹的黑盒机器学习模型在工业现场容易出现“幻觉”导致灾难性事故，而单纯的传统 PID / 阈值报警又无法应对复杂非线性退化。
              真正的智能制造在于：<strong className="text-white font-medium">以 PLC/嵌入式底层的硬实时机理控制为安全基石，以边缘网关的高频时序特征为纽带，由 MES 与 AI 大模型负责高维决策和预测性自适应。</strong>
            </p>
          </div>

        </div>
      )}

      {/* Subtab 3: Industrial AI Solution Blueprint Generator */}
      {activeSubTab === 'copilot' && (
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Input & Presets (5 cols) */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#161617] border border-white/10 space-y-4 shadow-lg">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-[#bf5af2]" />
                <h3 className="text-sm font-semibold text-white">
                  工业场景 + AI 方案蓝图生成器
                </h3>
              </div>

              <p className="text-xs text-[#86868b]">
                输入或选择一个制造业实际痛点，自动生成贯通 ISA-95 Level 0–4 与 AI 扩展平面的解决方案架构
              </p>

              {/* Presets */}
              <div className="space-y-2.5">
                <label className="block text-xs font-semibold text-[#d2d2d7]">
                  选择典型工业场景预设:
                </label>
                <div className="space-y-2">
                  {presets.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setSelectedPreset(p.id);
                        setScenarioInput(p.title);
                        handleGenerateCopilot(p.title);
                      }}
                      className={`p-3.5 rounded-2xl border text-xs cursor-pointer transition-all ${
                        selectedPreset === p.id
                          ? 'bg-[#241a2e] border-[#bf5af2] text-white shadow-md'
                          : 'bg-[#1c1c1e] border-white/5 text-[#d2d2d7] hover:border-white/15'
                      }`}
                    >
                      <div className="font-semibold text-white mb-0.5">{p.title}</div>
                      <div className="text-[11px] text-[#86868b]">{p.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Custom Input */}
              <div className="space-y-2 pt-3 border-t border-white/10">
                <label className="block text-xs font-semibold text-[#d2d2d7]">
                  或者自定义工业痛点需求:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={scenarioInput}
                    onChange={(e) => setScenarioInput(e.target.value)}
                    placeholder="如：锂电池卷绕机张力波动与极片打皱识别..."
                    className="flex-1 px-3.5 py-2 bg-[#1c1c1e] border border-white/10 rounded-full text-xs text-white focus:outline-none focus:border-[#bf5af2]"
                  />
                  <button
                    onClick={() => handleGenerateCopilot()}
                    disabled={isGenerating}
                    className="px-4 py-2 bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-40 text-white rounded-full text-xs font-medium flex items-center gap-1 shadow-md transition-all shrink-0"
                  >
                    {isGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                    <span>生成</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Right: Generated Output Card (7 cols) */}
            <div className="lg:col-span-7 rounded-2xl bg-[#0e0e10] border border-white/10 p-6 space-y-4 flex flex-col justify-between shadow-2xl">
              {generatedSolution ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div>
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#1c1c1e] text-[#da8fff] border border-white/10 uppercase font-medium">
                        AI 智能制造方案蓝图
                      </span>
                      <h4 className="text-sm font-semibold text-white mt-1.5">
                        {generatedSolution.scenarioName}
                      </h4>
                    </div>
                    <button
                      onClick={() => {
                        const txt = `方案：${generatedSolution.scenarioName}\n${generatedSolution.level1_data}\n${generatedSolution.level2_edge}\n${generatedSolution.level3_mes}\n${generatedSolution.level4_ai}\n预期效益：${generatedSolution.roiExpectation}`;
                        navigator.clipboard.writeText(txt);
                        setCopiedSolution(true);
                        setTimeout(() => setCopiedSolution(false), 2000);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1c1c1e] hover:bg-[#2c2c2e] text-xs text-[#d2d2d7] border border-white/10 transition-colors"
                    >
                      {copiedSolution ? <Check className="w-3.5 h-3.5 text-[#30d158]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedSolution ? '已复制' : '复制方案'}</span>
                    </button>
                  </div>

                  <div className="space-y-3 text-xs leading-relaxed">
                    <div className="p-3.5 rounded-2xl bg-[#161617] border border-white/5 text-[#d2d2d7]">
                      <span className="text-[#64d2ff] font-semibold block mb-1">
                        🔹 1. 设备与现场采集层 (Level 0–2)
                      </span>
                      {generatedSolution.level1_data}
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#161617] border border-white/5 text-[#d2d2d7]">
                      <span className="text-[#30d158] font-semibold block mb-1">
                        🔹 2. 边缘智能与 SCADA（功能边界 Level 2/3）
                      </span>
                      {generatedSolution.level2_edge}
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#161617] border border-white/5 text-[#d2d2d7]">
                      <span className="text-[#bf5af2] font-semibold block mb-1">
                        🔹 3. MES 生产执行与工单闭环 (L3)
                      </span>
                      {generatedSolution.level3_mes}
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#161617] border border-white/5 text-[#d2d2d7]">
                      <span className="text-[#ff375f] font-semibold block mb-1">
                        🔹 4. 工业云与企业级 AI（非编号扩展平面）
                      </span>
                      {generatedSolution.level4_ai}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#30d158]/10 border border-[#30d158]/20 text-xs text-[#a3f7be]">
                    <strong className="text-white font-medium">💰 预期生产回报 (ROI 预估)：</strong> {generatedSolution.roiExpectation}
                  </div>
                </div>
              ) : (
                <div className="py-20 text-center text-xs text-[#86868b]">
                  请在左侧选择场景或输入需求以生成方案蓝图
                </div>
              )}
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

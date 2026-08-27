import React, { useState } from 'react';
import { 
  Box, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  Activity, 
  Sparkles, 
  FileText, 
  Plus, 
  ArrowRight,
  TrendingUp,
  Cpu,
  RefreshCw,
  Sliders,
  Play,
  Pause,
  Maximize2
} from 'lucide-react';
import { Article, AppLanguage, UserRole } from '../types';
import { DIGITAL_TWIN_COMPARISONS } from '../data/initialData';

interface DigitalTwinHubProps {
  articles: Article[];
  onOpenArticle: (article: Article) => void;
  onOpenNewArticle: () => void;
  lang: AppLanguage;
  userRole: UserRole;
}

export const DigitalTwinHub: React.FC<DigitalTwinHubProps> = ({
  articles,
  onOpenArticle,
  onOpenNewArticle,
  lang,
  userRole
}) => {
  const isZh = lang === 'zh';
  const [activeStage, setActiveStage] = useState<number>(3);
  const [simRunning, setSimRunning] = useState<boolean>(true);
  const [virtualLoad, setVirtualLoad] = useState<number>(68);

  const dtArticles = articles.filter(a => a.category === 'digital_twin');

  const evolutionStages = [
    {
      level: 'L1',
      name: isZh ? '单机自动化' : 'Standalone Automation',
      tech: 'PLC / Relay / Sensor',
      status: isZh ? '设备基石' : 'Baseline',
      desc: isZh ? '单台设备实现电气顺序控制与互锁保护，但数据停留在现场，形成信息孤岛。' : 'Individual machines running ladder logic/SCL with no external data connectivity.'
    },
    {
      level: 'L2',
      name: isZh ? '数字化点检' : 'Digitization & SCADA',
      tech: 'SCADA / HMI / OPC-DA',
      status: isZh ? '数据可视' : 'Visualized',
      desc: isZh ? '通过组态大屏实现车间级监控与告警，取代手工纸质抄表，数据单向汇聚。' : 'Centralized screen monitoring replacing paper sheets with one-way data polling.'
    },
    {
      level: 'L3',
      name: isZh ? '网络化协同' : 'Cyber-Physical Network',
      tech: 'OPC UA / IIoT / MES / ERP',
      status: isZh ? '业务闭环' : 'Integrated',
      desc: isZh ? '打通 ERP-MES-PLC 全链路，实时排产、质量批次追溯与设备 OEE 计算。' : 'Complete IT/OT integration bridging ERP dispatch, MES execution and shopfloor PLCs.'
    },
    {
      level: 'L4',
      name: isZh ? '智能真孪生' : 'Intelligent Digital Twin',
      tech: 'NX MCD / SIMIT / HiL / AI',
      status: isZh ? '机理自适应' : 'Predictive & HiL',
      desc: isZh ? '具备多物理场机理动力学仿真、虚拟调试与寿命推演，实现毫秒级虚实双向闭环。' : 'Physics-based multi-body kinematics, virtual commissioning, and predictive lifetime prognostics.'
    }
  ];

  return (
    <div className="space-y-8 text-zinc-900 dark:text-zinc-100 transition-colors">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-zinc-100/70 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <Box className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {isZh ? '数字化演进与机理孪生' : 'Digitalization & Physical Twin'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            {isZh ? '工业数字化成熟度演进与数字孪生深度辨析' : 'Digital Transformation Maturity & Digital Twin Reality'}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {isZh 
              ? '戳破纯 3D 视觉大屏的虚假繁荣，探索基于物理机理动力学、SIMIT 过程仿真与 PLC 虚拟调试（Virtual Commissioning）的真实降本增效路径。'
              : 'Cutting through superficial 3D gaming graphics hype. Engineering real industrial twins with SIMIT physics, NX MCD kinematics, and PLC Software-in-the-Loop.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={onOpenNewArticle}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 text-xs font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>{isZh ? '记录孪生实践' : 'Add Case Study'}</span>
          </button>
        </div>
      </div>

      {/* Section 1: Digital Transformation Maturity 4-Level Roadmap */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              <span>{isZh ? '工业数字化发展的四大演进阶段' : '4 Stages of Industrial Digitalization'}</span>
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isZh ? '不可逾越的技术沉淀路径：从现场控制到机理闭环' : 'The progressive milestone from shopfloor control to physics-closed loop'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {evolutionStages.map((stg, idx) => {
            const isCurrent = activeStage === idx;
            return (
              <div
                key={stg.level}
                onClick={() => setActiveStage(idx)}
                className={`p-5 rounded-xl border transition-all cursor-pointer select-none space-y-3 ${
                  isCurrent 
                    ? 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-300 dark:border-blue-700/60 shadow-xs ring-1 ring-blue-400/20' 
                    : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    {stg.level}
                  </span>
                  <span className={`text-[11px] font-medium ${isCurrent ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-400'}`}>
                    {stg.status}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {stg.name}
                  </h3>
                  <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {stg.tech}
                  </div>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {stg.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: Reality vs Hype Matrix (伪数字孪生 vs 工业真孪生) */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-500" />
              <span>{isZh ? '数字孪生辨析矩阵：虚假宣传 (Hype) vs 工业实战 (Reality)' : 'Digital Twin Matrix: Hype vs Industrial Reality'}</span>
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isZh ? '拒绝动辄数百万的纯 3D 展厅，聚焦真正可量化证明 ROI 的工程技术' : 'Differentiating cosmetic 3D gaming dashboards from high-fidelity engineering models'}
            </p>
          </div>
          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            {isZh ? '评估依据：ISA-95 & Siemens PLM 规范' : 'Criteria: ISA-95 & Industrial Standards'}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-300">
                <th className="p-3.5 font-semibold">{isZh ? '对比维度' : 'Dimension'}</th>
                <th className="p-3.5 font-semibold text-rose-600 dark:text-rose-400">{isZh ? '⚠️ 行业常见伪孪生 (Hype)' : '⚠️ The Cosmetic Hype'}</th>
                <th className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">{isZh ? '✅ 工业落地真孪生 (Reality)' : '✅ Industrial Real Twin'}</th>
                <th className="p-3.5 font-semibold">{isZh ? '关键工程工具链' : 'Core Toolchain'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {DIGITAL_TWIN_COMPARISONS.map((item, idx) => (
                <tr key={idx} className="hover:bg-zinc-50/60 dark:hover:bg-zinc-800/40 transition-colors">
                  <td className="p-3.5 font-medium text-zinc-900 dark:text-zinc-100 align-top whitespace-nowrap">
                    {isZh ? item.dimension : item.dimensionEn}
                  </td>
                  <td className="p-3.5 text-zinc-600 dark:text-zinc-400 align-top leading-relaxed bg-rose-50/20 dark:bg-rose-950/10">
                    {isZh ? item.hype : item.hypeEn}
                  </td>
                  <td className="p-3.5 text-zinc-800 dark:text-zinc-200 font-medium align-top leading-relaxed bg-emerald-50/20 dark:bg-emerald-950/10">
                    {isZh ? item.reality : item.realityEn}
                  </td>
                  <td className="p-3.5 text-zinc-500 dark:text-zinc-400 font-mono text-[11px] align-top whitespace-nowrap">
                    {isZh ? item.engineeringApproach : item.engineeringApproachEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 3: Interactive Virtual Commissioning Simulation Panel */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-500" />
              <span>{isZh ? '数字孪生核心实践：虚拟调试 (Virtual Commissioning) 交互链路' : 'Core Twin Practice: Virtual Commissioning Sandbox'}</span>
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isZh ? '真实 PLC 运行时 (PLCSIM Adv) ⇄ SIMIT 物理信号模拟 ⇄ 3D 机械运动学模型' : 'Real PLC Runtime (PLCSIM Adv) ⇄ SIMIT Process Physics ⇄ 3D MCD Kinematics'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSimRunning(!simRunning)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                simRunning 
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                  : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              {simRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{simRunning ? (isZh ? 'HiL 联动仿真中' : 'HiL Sim Active') : (isZh ? '仿真已暂停' : 'Sim Paused')}</span>
            </button>
          </div>
        </div>

        {/* 3-Tier Pipeline Visualization */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Step 1: PLCSIM Adv */}
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-bold text-blue-600 dark:text-blue-400">1. 控制律层 (Control Law)</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300">
                PLCSIM Adv v5.0
              </span>
            </div>
            <div className="text-xs space-y-1.5 text-zinc-600 dark:text-zinc-300">
              <div>• CPU: S7-1518F 虚拟实例</div>
              <div>• 扫描周期: <strong className="text-zinc-900 dark:text-white font-mono">1.2 ms</strong> (硬实时)</div>
              <div>• SCL 梯形图: 100% 真实编译二进制</div>
            </div>
            <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700 text-[11px] text-zinc-500">
              输出: QW256 (伺服位置给定 1450.0mm)
            </div>
          </div>

          {/* Step 2: SIMIT Physics */}
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">2. 过程机理层 (Behavior)</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
                SIMIT Simulation
              </span>
            </div>
            <div className="text-xs space-y-1.5 text-zinc-600 dark:text-zinc-300">
              <div>• 电磁阀响应延迟: 15ms 阻尼曲线</div>
              <div>• 气缸压力曲线: 0.62 MPa (非线性)</div>
              <div>• 传感器假故障注入: <span className="text-emerald-600 dark:text-emerald-400">支持断线模拟</span></div>
            </div>
            <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700 text-[11px] text-zinc-500">
              反馈: IW128 (光电传感器到达信号)
            </div>
          </div>

          {/* Step 3: NX MCD */}
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-bold text-purple-600 dark:text-purple-400">3. 3D运动学层 (MCD)</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
                NX Mechatronics
              </span>
            </div>
            <div className="text-xs space-y-1.5 text-zinc-600 dark:text-zinc-300">
              <div>• 刚体碰撞干涉: <span className="text-emerald-600 dark:text-emerald-400">无碰撞 0 警告</span></div>
              <div>• 机械手节拍: 4.8s / 件</div>
              <div>• 虚拟工件流转: 连续输送测试</div>
            </div>
            <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700 text-[11px] text-zinc-500">
              结果: 提前发现 3 处机械限位干涉
            </div>
          </div>

        </div>

        {/* Dynamic ROI Metric Summary */}
        <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="space-y-0.5">
            <span className="font-semibold text-blue-700 dark:text-blue-300">
              {isZh ? '💡 虚拟调试量化收益实测：' : '💡 Quantified ROI from Virtual Commissioning:'}
            </span>
            <p className="text-zinc-600 dark:text-zinc-400">
              {isZh 
                ? '在机械加工出图阶段即完成 95% PLC 逻辑调试，现场调试周期缩短 60%，单条产线挽回潜在干涉撞机损失约 20~50 万元。'
                : 'Catches 95% of PLC logic defects prior to physical assembly, shortening site commissioning by 60%.'}
            </p>
          </div>
        </div>

      </div>

      {/* Section 4: Related Knowledge Articles */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
          <FileText className="w-4 h-4 text-zinc-500" />
          <span>{isZh ? '数字孪生与演进专题长文' : 'Digital Twin Research Articles'}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dtArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => onOpenArticle(art)}
              className="p-5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/50 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 space-y-3 group shadow-xs"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono font-medium px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60">
                  {art.category.toUpperCase()}
                </span>
                <span className="text-zinc-400">{art.date}</span>
              </div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {isZh ? art.title : (art.titleEn || art.title)}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                {isZh ? art.summary : (art.summaryEn || art.summary)}
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                {art.tags.map((t) => (
                  <span key={t} className="text-[10px] text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

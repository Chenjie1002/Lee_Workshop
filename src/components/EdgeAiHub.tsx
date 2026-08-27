import React, { useState } from 'react';
import { 
  Zap, 
  Cpu, 
  Layers, 
  Activity, 
  ShieldCheck, 
  ArrowRight, 
  Eye, 
  BookOpen, 
  Sliders, 
  CheckCircle2, 
  Sparkles, 
  Radio, 
  Maximize2,
  Server,
  Network,
  CpuIcon,
  RefreshCw,
  HardDrive
} from 'lucide-react';
import { AppLanguage, Article } from '../types';

interface EdgeAiHubProps {
  lang: AppLanguage;
  articles: Article[];
  onOpenArticle: (article: Article) => void;
}

export const EdgeAiHub: React.FC<EdgeAiHubProps> = ({
  lang,
  articles,
  onOpenArticle
}) => {
  const isZh = lang === 'zh';
  const relevantArticles = articles.filter((a) => a.category === 'edge_ai');

  // Subcategory filter inside Edge Computing Hub
  const [activeVendorTab, setActiveVendorTab] = useState<'all' | 'st' | 'nxp' | 'esp32' | 'gateway'>('all');

  // Interactive Live Simulator for STM32 TinyML Anomaly Detection
  const [motorState, setMotorState] = useState<'normal' | 'wear' | 'eccentric'>('normal');

  const simulationData = {
    normal: {
      similarityScore: 98.6,
      statusText: isZh ? '正常运行 (Normal Baseline)' : 'Normal Baseline',
      statusClass: 'bg-emerald-500 text-white',
      flashUsage: '42.8 KB (Flash: 8.3%)',
      ramUsage: '12.4 KB (SRAM: 9.6%)',
      inferenceLatency: '4.2 ms',
      vibrationWave: [12, 14, 13, 15, 14, 12, 13, 14, 15, 13, 14, 12]
    },
    wear: {
      similarityScore: 61.4,
      statusText: isZh ? '⚠️ 轴承微弱磨损预警 (Bearing Wear Alert)' : '⚠️ Bearing Wear Alert',
      statusClass: 'bg-amber-500 text-white',
      flashUsage: '42.8 KB (Flash: 8.3%)',
      ramUsage: '12.4 KB (SRAM: 9.6%)',
      inferenceLatency: '4.5 ms',
      vibrationWave: [12, 28, 9, 35, 11, 42, 8, 38, 14, 45, 12, 39]
    },
    eccentric: {
      similarityScore: 32.8,
      statusText: isZh ? '🚨 动平衡偏心严重 (Eccentric Fault Danger)' : '🚨 Eccentric Fault Danger',
      statusClass: 'bg-rose-600 text-white',
      flashUsage: '42.8 KB (Flash: 8.3%)',
      ramUsage: '12.4 KB (SRAM: 9.6%)',
      inferenceLatency: '4.8 ms',
      vibrationWave: [4, 65, 3, 72, 5, 80, 2, 75, 4, 88, 3, 78]
    }
  };

  const currentSim = simulationData[motorState];

  const vendorEcosystems = [
    {
      id: 'st',
      name: isZh ? '意法半导体 (ST)' : 'STMicroelectronics',
      chip: 'STM32G4 / H7 / STM32N6 (NPU)',
      tool: 'NanoEdge AI Studio & STM32Cube.AI',
      focus: isZh ? '电机高频振动自学习、电流谐波监测与微秒级急停' : 'Vibration & Current Anomaly Detection',
      icon: Cpu,
      color: 'border-cyan-200 dark:border-cyan-900 bg-cyan-50/50 dark:bg-cyan-950/20'
    },
    {
      id: 'nxp',
      name: isZh ? '恩智浦 (NXP)' : 'NXP Semiconductors',
      chip: 'i.MX RT1170 / MCX-N 系列',
      tool: 'eIQ ML Software Development Environment',
      focus: isZh ? '跨界双核实时控制 + 端侧轻量视觉缺陷检测' : 'Real-time Cross-over MCU & Vision Defect AI',
      icon: Layers,
      color: 'border-indigo-200 dark:border-indigo-900 bg-indigo-50/50 dark:bg-indigo-950/20'
    },
    {
      id: 'esp32',
      name: isZh ? '乐鑫科技 (Espressif)' : 'Espressif Systems',
      chip: 'ESP32-S3 / ESP32-P4',
      tool: 'ESP-DL & ESP-NN 矢量指令集',
      focus: isZh ? 'Wi-Fi/BLE 工业传感边缘网关与低成本离线语音' : 'Wireless Sensor Gateway & Offline Speech AI',
      icon: Radio,
      color: 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20'
    },
    {
      id: 'gateway',
      name: isZh ? '工业边缘网关生态' : 'Industrial Edge Gateways',
      chip: 'ARM Cortex-A / x86 嵌入式工控机',
      tool: 'Docker / Node-RED / eKuiper / EdgeX',
      focus: isZh ? '现场多协议聚合转换、边缘流计算与时序数据降频入湖' : 'Protocol Translation & Edge Stream Analytics',
      icon: Server,
      color: 'border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/20'
    }
  ];

  return (
    <div id="edge-ai-hub" className="space-y-8 animate-fadeIn text-zinc-900 dark:text-zinc-100">
      
      {/* Hero Section */}
      <div className="p-6 sm:p-8 rounded-3xl bg-linear-to-br from-cyan-50/80 via-white to-blue-50/40 dark:from-cyan-950/30 dark:via-zinc-900 dark:to-blue-950/20 border border-cyan-100 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-900/60 text-cyan-800 dark:text-cyan-300 text-xs font-mono font-bold">
          <Zap className="w-3.5 h-3.5" />
          <span>{isZh ? '工业边缘计算 (Edge Computing) & 端侧 TinyML 矩阵' : 'INDUSTRIAL EDGE COMPUTING & EMBEDDED TINYML MATRIX'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          {isZh 
            ? '从现场边缘网关到几十元 MCU：工业边缘计算的全栈落地实践' 
            : 'From Edge Gateways to Cost-effective MCUs: Industrial Edge Computing in Action'}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
          {isZh
            ? '边缘计算不是单一芯片厂商的专属，而是涵盖 ST、NXP、ESP32 等端侧微控制器与工业边缘网关的完整体系。通过将算法前置部署在离物理传感器最近的边缘端，实现微秒级故障急停、100% 数据隐私保护与 90% 工业云带宽降本。'
            : 'Edge computing spans microcontrollers (ST, NXP, ESP32) and industrial edge gateways, bringing real-time anomaly detection, protocol aggregation, and sub-millisecond interlocks directly to the machine.'}
        </p>

        {/* 4 Ecosystem Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-cyan-100 dark:border-zinc-800">
          {vendorEcosystems.map((eco) => {
            const Icon = eco.icon;
            return (
              <div 
                key={eco.id}
                className={`p-4 rounded-2xl border ${eco.color} space-y-2 flex flex-col justify-between transition-all`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">{eco.name}</span>
                    <Icon className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                  </div>
                  <div className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 font-semibold mt-1">
                    {eco.chip}
                  </div>
                  <div className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">
                    {eco.focus}
                  </div>
                </div>
                <div className="text-[10px] font-mono text-zinc-400 border-t border-zinc-200/50 dark:border-zinc-800/50 pt-1.5">
                  Tool: {eco.tool.split('&')[0]}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive STM32 TinyML Simulation Lab */}
      <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-ping" />
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                {isZh ? '端侧微控制器 (MCU) 推理实时仿真实验室' : 'Embedded MCU TinyML Real-time Simulator'}
              </h2>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isZh ? '模拟 Cortex-M4 运行振动自学习算法与 128点 FFT 频域特征提取' : 'Simulating ARM Cortex-M inference with CMSIS-NN acceleration'}
            </p>
          </div>

          {/* Preset Fault Injection Buttons */}
          <div className="flex items-center gap-1.5 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-2xl">
            <button
              type="button"
              onClick={() => setMotorState('normal')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                motorState === 'normal'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {isZh ? '正常基准波形' : 'Normal Baseline'}
            </button>
            <button
              type="button"
              onClick={() => setMotorState('wear')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                motorState === 'wear'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {isZh ? '注入轴承磨损' : 'Inject Wear'}
            </button>
            <button
              type="button"
              onClick={() => setMotorState('eccentric')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                motorState === 'eccentric'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {isZh ? '注入偏心故障' : 'Inject Eccentric'}
            </button>
          </div>
        </div>

        {/* Live MCU Metrics & Waveform Display */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Diagnostic Result Card */}
          <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono">
              {isZh ? 'MCU 决策输出' : 'MCU Inference Output'}
            </div>
            
            <div className="space-y-2 text-center py-2">
              <div className="text-3xl font-extrabold font-mono text-zinc-900 dark:text-white">
                {currentSim.similarityScore}%
              </div>
              <div className="text-xs text-zinc-500 font-mono">
                {isZh ? '健康相似度打分 (Similarity Index)' : 'Health Similarity Index'}
              </div>
              <div className="pt-2">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${currentSim.statusClass}`}>
                  {currentSim.statusText}
                </span>
              </div>
            </div>

            <div className="border-t border-zinc-200 dark:border-zinc-700 pt-3 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 font-mono">
              <div className="flex justify-between">
                <span>MCU 推理延时:</span>
                <strong className="text-cyan-600 dark:text-cyan-400">{currentSim.inferenceLatency}</strong>
              </div>
              <div className="flex justify-between">
                <span>模型 Flash 占用:</span>
                <span>{currentSim.flashUsage}</span>
              </div>
              <div className="flex justify-between">
                <span>激活 RAM 消耗:</span>
                <span>{currentSim.ramUsage}</span>
              </div>
            </div>
          </div>

          {/* Real-time Simulated Waveform */}
          <div className="lg:col-span-2 p-5 rounded-2xl bg-zinc-900 text-zinc-100 border border-zinc-800 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-zinc-200">
                  {isZh ? '3轴宽频振动采样波形 (128-Point FFT 频域)' : 'Live 3-Axis FFT Telemetry'}
                </span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400">
                Sample Rate: 26.7 kHz · SPI 10MHz
              </span>
            </div>

            {/* Visual Waveform Bars */}
            <div className="h-28 flex items-end justify-between gap-1 px-2 pt-4 pb-2 bg-zinc-950/80 rounded-xl border border-zinc-800">
              {currentSim.vibrationWave.map((h, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                  <div
                    className={`w-full rounded-t-sm transition-all duration-300 ${
                      motorState === 'normal' 
                        ? 'bg-cyan-400' 
                        : motorState === 'wear' 
                        ? 'bg-amber-400' 
                        : 'bg-rose-500'
                    }`}
                    style={{ height: `${h}%` }}
                  />
                  <span className="text-[8px] font-mono text-zinc-500 opacity-60">F{idx+1}</span>
                </div>
              ))}
            </div>

            <div className="text-[11px] text-zinc-400 flex items-center justify-between border-t border-zinc-800/80 pt-2 font-mono">
              <span>✦ CMSIS-NN Hardware Acceleration: ACTIVE</span>
              <span className="text-cyan-400">Target: ARM Cortex-M4 @ 170MHz</span>
            </div>
          </div>

        </div>
      </div>

      {/* Featured Curated Articles */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-500" />
            <span>{isZh ? '边缘计算实战手记与代码沉淀' : 'Edge Computing Case Studies'}</span>
          </h2>
          <span className="text-xs text-zinc-400 font-mono">
            {relevantArticles.length} {isZh ? '篇深度技术沉淀' : 'articles'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {relevantArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => onOpenArticle(art)}
              className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 hover:border-cyan-400 dark:hover:border-cyan-600 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <span className="px-2 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 font-bold">
                    {art.readTime}
                  </span>
                  <span>· {art.date}</span>
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors leading-snug">
                  {isZh ? art.title : art.titleEn || art.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {isZh ? art.summary : art.summaryEn || art.summary}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                <span>{isZh ? '阅读完整技术手记与工程源码' : 'Read Full Notes & Source Code'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

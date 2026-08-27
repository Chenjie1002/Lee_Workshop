import React from 'react';
import { AppLanguage } from '../types';

interface IndustrialSketchDiagramProps {
  lang: AppLanguage;
}

export const IndustrialSketchDiagram: React.FC<IndustrialSketchDiagramProps> = ({ lang }) => {
  const isZh = lang === 'zh';

  return (
    <div className="w-full flex items-center justify-center p-2">
      {/* Hand-drawn technical pencil sketch container */}
      <div className="w-full max-w-[480px] aspect-[4/3.3] rounded-2xl bg-[#faf8f5] dark:bg-[#151619] border border-zinc-300/80 dark:border-zinc-700/80 p-3.5 shadow-sm relative overflow-hidden flex flex-col justify-between select-none">
        
        {/* Subtle Engineering Grid Paper Background */}
        <div 
          className="absolute inset-0 opacity-[0.07] dark:opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, #2c3e50 1px, transparent 1px),
              linear-gradient(to bottom, #2c3e50 1px, transparent 1px)
            `,
            backgroundSize: '16px 16px'
          }}
        />

        {/* Top Blueprint Title / Sketch Note */}
        <div className="relative z-10 flex items-center justify-between border-b border-dashed border-zinc-300 dark:border-zinc-700 pb-1.5 px-1">
          <div className="font-mono text-[10px] tracking-wider text-zinc-500 dark:text-zinc-400 uppercase font-semibold flex items-center gap-1.5">
            <span className="inline-block w-2 h-0.5 bg-zinc-400 dark:bg-zinc-600" />
            {isZh ? '工业技术全栈架构 · 手绘简图' : 'Industrial Tech Stack · Schematic Sketch'}
          </div>
          <span className="font-mono text-[9px] text-zinc-400">Fig. 01 / ISA-95</span>
        </div>

        {/* Pure SVG Hand-drawn Pencil Schematic Diagram */}
        <div className="relative z-10 flex-1 flex items-center justify-center py-1">
          <svg
            viewBox="0 0 420 280"
            className="w-full h-full text-zinc-800 dark:text-zinc-200"
            fill="none"
            stroke="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Hand-drawn pencil hatch pattern */}
              <pattern id="pencilHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="0.75" opacity="0.18" />
              </pattern>
              
              {/* Marker Arrow */}
              <marker id="sketchArrowUp" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,6 L3,0 L6,6 L3,4 Z" fill="currentColor" opacity="0.6" />
              </marker>
              <marker id="sketchArrowDown" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L3,6 L6,0 L3,2 Z" fill="currentColor" opacity="0.6" />
              </marker>
            </defs>

            {/* Left Vertical Data Flow Arrow (Bottom-Up Telemetry) */}
            <g opacity="0.5" className="text-zinc-500 dark:text-zinc-400 font-mono text-[8.5px]">
              <line x1="28" y1="245" x2="28" y2="35" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#sketchArrowUp)" />
              <text x="18" y="145" transform="rotate(-90 18 145)" textAnchor="middle" fill="currentColor">
                {isZh ? '数据上报与聚合 ↑' : 'Data Upstream ↑'}
              </text>
            </g>

            {/* Right Vertical Control Flow Arrow (Top-Down Execution) */}
            <g opacity="0.5" className="text-zinc-500 dark:text-zinc-400 font-mono text-[8.5px]">
              <line x1="392" y1="35" x2="392" y2="245" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#sketchArrowDown)" />
              <text x="402" y="145" transform="rotate(90 402 145)" textAnchor="middle" fill="currentColor">
                {isZh ? '业务指令闭环 ↓' : 'Control Downstream ↓'}
              </text>
            </g>

            {/* --- 6 Tiers (Top to Bottom) --- */}

            {/* Tier 6: Cloud */}
            <g transform="translate(48, 16)">
              <rect x="0" y="0" width="324" height="34" rx="6" stroke="currentColor" strokeWidth="1.4" fill="url(#pencilHatch)" />
              {/* Pencil Rough Overlay */}
              <path d="M 0,2 Q 160,-1 324,1" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
              <text x="16" y="21" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="currentColor">
                {isZh ? '☁️ 工业云 (Cloud)' : '☁️ Industrial Cloud'}
              </text>
              <text x="308" y="21" fontFamily="monospace" fontSize="9.5" textAnchor="end" opacity="0.65" fill="currentColor">
                {isZh ? '多厂协同 · 云端大模型 · 统一底座' : 'Global AI · Enterprise Core'}
              </text>
            </g>

            {/* Connecting Bus Line 1 */}
            <line x1="210" y1="50" x2="210" y2="58" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.5" />

            {/* Tier 5: ERP */}
            <g transform="translate(48, 58)">
              <rect x="0" y="0" width="324" height="34" rx="6" stroke="currentColor" strokeWidth="1.4" fill="none" />
              <text x="16" y="21" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="currentColor">
                {isZh ? '🏢 企业资源计划 (ERP)' : '🏢 Enterprise ERP'}
              </text>
              <text x="308" y="21" fontFamily="monospace" fontSize="9.5" textAnchor="end" opacity="0.65" fill="currentColor">
                {isZh ? '生产计划 · 供应链 · 财务自动反冲' : 'Planning · Supply · Finance'}
              </text>
            </g>

            {/* Connecting Bus Line 2 */}
            <line x1="210" y1="92" x2="210" y2="100" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.5" />

            {/* Tier 4: MES */}
            <g transform="translate(48, 100)">
              <rect x="0" y="0" width="324" height="34" rx="6" stroke="currentColor" strokeWidth="1.4" fill="url(#pencilHatch)" />
              <text x="16" y="21" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="currentColor">
                {isZh ? '📊 制造执行系统 (MES)' : '📊 Manufacturing MES'}
              </text>
              <text x="308" y="21" fontFamily="monospace" fontSize="9.5" textAnchor="end" opacity="0.65" fill="currentColor">
                {isZh ? '工单排产 · 批次追溯 · 工艺防呆' : 'Genealogy · Quality · Poka-Yoke'}
              </text>
            </g>

            {/* Connecting Bus Line 3 */}
            <line x1="210" y1="134" x2="210" y2="142" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.5" />

            {/* Tier 3: DAQ / Edge Computing */}
            <g transform="translate(48, 142)">
              <rect x="0" y="0" width="324" height="34" rx="6" stroke="currentColor" strokeWidth="1.4" fill="none" />
              <text x="16" y="21" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="currentColor">
                {isZh ? '⚡ 数据采集 / 边缘计算' : '⚡ Data Acquisition / Edge'}
              </text>
              <text x="308" y="21" fontFamily="monospace" fontSize="9.5" textAnchor="end" opacity="0.65" fill="currentColor">
                {isZh ? '协议网关 · ST TinyML 毫秒诊断' : 'Gateways · ST TinyML 4ms'}
              </text>
            </g>

            {/* Connecting Bus Line 4 */}
            <line x1="210" y1="176" x2="210" y2="184" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.5" />

            {/* Tier 2: PLC */}
            <g transform="translate(48, 184)">
              <rect x="0" y="0" width="324" height="34" rx="6" stroke="currentColor" strokeWidth="1.4" fill="url(#pencilHatch)" />
              <text x="16" y="21" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="currentColor">
                {isZh ? '⚙️ PLC (可编程控制器)' : '⚙️ PLC Real-Time Control'}
              </text>
              <text x="308" y="21" fontFamily="monospace" fontSize="9.5" textAnchor="end" opacity="0.65" fill="currentColor">
                {isZh ? '毫秒级确定性硬实时 · 逻辑联锁' : 'Deterministic 1ms · Interlocks'}
              </text>
            </g>

            {/* Connecting Bus Line 5 */}
            <line x1="210" y1="218" x2="210" y2="226" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.5" />

            {/* Tier 1: Sensors & Controllers */}
            <g transform="translate(48, 226)">
              <rect x="0" y="0" width="324" height="34" rx="6" stroke="currentColor" strokeWidth="1.4" fill="none" />
              <text x="16" y="21" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="currentColor">
                {isZh ? '🔌 传感器 / 控制器' : '🔌 Sensors & Controllers'}
              </text>
              <text x="308" y="21" fontFamily="monospace" fontSize="9.5" textAnchor="end" opacity="0.65" fill="currentColor">
                {isZh ? '物理量采集 · 电机驱动 · 阀门执行' : 'Physical IO · Motors · Field'}
              </text>
            </g>

          </svg>
        </div>

        {/* Bottom Annotation Footnote */}
        <div className="relative z-10 flex items-center justify-between border-t border-dashed border-zinc-300 dark:border-zinc-700 pt-1.5 px-1 font-mono text-[9px] text-zinc-400 dark:text-zinc-500">
          <span>Standard: ISA-95 / RAMI 4.0</span>
          <span>Drafted with Pencil & Ruler</span>
        </div>

      </div>
    </div>
  );
};

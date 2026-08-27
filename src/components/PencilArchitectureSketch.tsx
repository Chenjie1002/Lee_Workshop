import React, { useState } from 'react';
import { 
  Cloud, 
  Layers, 
  Cpu, 
  Radio, 
  Sparkles, 
  Database,
  ArrowDownUp,
  Activity,
  PenTool,
  Info
} from 'lucide-react';
import { AppLanguage, ModuleCategory } from '../types';

interface PencilArchitectureSketchProps {
  lang: AppLanguage;
  onSelectLayer?: (category: ModuleCategory) => void;
}

export const PencilArchitectureSketch: React.FC<PencilArchitectureSketchProps> = ({
  lang,
  onSelectLayer
}) => {
  const isZh = lang === 'zh';
  const [hoveredLayer, setHoveredLayer] = useState<string | null>(null);

  // 6 Universal Layers defined strictly according to standard industrial architecture
  const layers = [
    {
      id: 'cloud',
      category: 'erp_cloud' as ModuleCategory,
      code: 'L5',
      nameZh: '工业云 (Cloud)',
      nameEn: 'Industrial Cloud',
      roleZh: '跨工厂协同 · 云端大模型 · 海量数据沉淀',
      roleEn: 'Multi-plant Sync · Cloud AI · Long-term Analytics',
      busZh: 'HTTPS / MQTT / RESTful API',
      busEn: 'HTTPS / MQTT / RESTful API',
      color: 'blue'
    },
    {
      id: 'erp',
      category: 'erp_cloud' as ModuleCategory,
      code: 'L4',
      nameZh: '企业资源计划 (ERP)',
      nameEn: 'Enterprise Resource Planning (ERP)',
      roleZh: '生产计划 · 供应链 · 实时财务反冲扣料',
      roleEn: 'Planning · Supply Chain · Financial Backflushing',
      busZh: 'ISA-95 B2MML / SOAP / WebService',
      busEn: 'ISA-95 B2MML / WebService',
      color: 'indigo'
    },
    {
      id: 'mes',
      category: 'mes' as ModuleCategory,
      code: 'L3',
      nameZh: '制造执行系统 (MES)',
      nameEn: 'Manufacturing Execution (MES)',
      roleZh: '工单调度 · 批次质量追溯 · 工艺防错 · OEE',
      roleEn: 'Order Dispatch · DPP Genealogy · Poka-Yoke · OEE',
      busZh: 'OPC UA / 工业以太网 / 关系库',
      busEn: 'OPC UA / Industrial Ethernet / SQL',
      color: 'violet'
    },
    {
      id: 'edge_daq',
      category: 'edge_ai' as ModuleCategory,
      code: 'L2.5',
      nameZh: '数据采集 / 边缘计算',
      nameEn: 'Data Acquisition / Edge Computing',
      roleZh: 'ST TinyML 推理 · 协议网关 · 毫秒异常诊断',
      roleEn: 'ST TinyML Inference · Protocol Gateway · Fast DAQ',
      busZh: 'OPC UA / Modbus TCP / MQTT',
      busEn: 'OPC UA / Modbus / MQTT',
      color: 'cyan'
    },
    {
      id: 'plc',
      category: 'plc' as ModuleCategory,
      code: 'L1',
      nameZh: 'PLC (可编程逻辑控制器)',
      nameEn: 'PLC (Programmable Logic Controller)',
      roleZh: '毫秒级确定性硬实时控制 · 逻辑联锁 · 安全停机',
      roleEn: 'Deterministic Hard Real-Time · Interlocking · Safety',
      busZh: 'PROFINET / EtherCAT / 现场总线',
      busEn: 'PROFINET / EtherCAT / Fieldbus',
      color: 'amber'
    },
    {
      id: 'sensors_actuators',
      category: 'embedded' as ModuleCategory,
      code: 'L0',
      nameZh: '传感器 / 控制器 (现场物理层)',
      nameEn: 'Sensors & Controllers / Physical Field',
      roleZh: '振动/温度/压力采集 · 电机驱动 · 阀门执行',
      roleEn: 'Vibration/Temp/Pressure · Motor Drive · Actuation',
      busZh: '4-20mA / IO-Link / 0-10V / 脉冲',
      busEn: '4-20mA / IO-Link / Analog / Digital IO',
      color: 'emerald'
    }
  ];

  return (
    <div className="relative w-full rounded-3xl p-5 sm:p-6 bg-zinc-50/80 dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col justify-between">
      
      {/* Hand-drawn Grid Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0),
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px, 40px 40px, 40px 40px'
        }}
      />

      {/* Header of the Sketch Card */}
      <div className="relative flex items-center justify-between border-b border-zinc-200/80 dark:border-zinc-800/80 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
            <PenTool className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-800 dark:text-zinc-200">
              {isZh ? '通用工业架构简图' : 'Universal Industrial Stack Sketch'}
            </span>
            <span className="text-[10px] text-zinc-400 font-mono ml-2">
              (Hand-drawn Line Art)
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>6 Layers</span>
        </div>
      </div>

      {/* Layered Stack Illustration */}
      <div className="relative space-y-2 py-1">
        {layers.map((layer, index) => {
          const isHovered = hoveredLayer === layer.id;

          return (
            <div key={layer.id} className="relative group">
              
              {/* Connector Line between stack layers */}
              {index > 0 && (
                <div className="h-2 flex items-center justify-center my-[-2px] relative z-0">
                  <div className="w-0.5 h-full border-l border-dashed border-zinc-300 dark:border-zinc-700" />
                  <div className="absolute right-4 text-[9px] font-mono text-zinc-400 dark:text-zinc-500 opacity-60 group-hover:opacity-100 transition-opacity">
                    ↓ {isZh ? layer.busZh : layer.busEn}
                  </div>
                </div>
              )}

              {/* Stack Box with Hand-Drawn Outline Aesthetic */}
              <div
                onMouseEnter={() => setHoveredLayer(layer.id)}
                onMouseLeave={() => setHoveredLayer(null)}
                onClick={() => onSelectLayer && onSelectLayer(layer.category)}
                className={`relative z-10 p-2.5 sm:p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isHovered
                    ? 'bg-white dark:bg-zinc-800 border-zinc-400 dark:border-zinc-600 shadow-md translate-x-1'
                    : 'bg-white/70 dark:bg-zinc-850/60 border-zinc-200/90 dark:border-zinc-800 hover:bg-white dark:hover:bg-zinc-800 shadow-2xs'
                }`}
                style={{
                  // Hand-drawn sketch border stroke styling
                  borderStyle: 'solid',
                  borderWidth: '1.25px'
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  
                  {/* Left: Code + Name */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700 shrink-0">
                      {layer.code}
                    </span>
                    <div className="min-w-0 truncate">
                      <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                        {isZh ? layer.nameZh : layer.nameEn}
                      </div>
                      <div className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate">
                        {isZh ? layer.roleZh : layer.roleEn}
                      </div>
                    </div>
                  </div>

                  {/* Right Tag/Data Protocol */}
                  <div className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 shrink-0 text-right hidden sm:block">
                    {layer.busZh}
                  </div>

                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* Footer Note */}
      <div className="relative pt-3 mt-2 border-t border-zinc-200/70 dark:border-zinc-800/70 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
        <div className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-zinc-400" />
          <span>{isZh ? '自下而上数据汇聚 · 自上而下指令闭环' : 'Bottom-up data flow & Top-down execution'}</span>
        </div>
        <span className="font-mono text-[10px] text-zinc-400">
          ISA-95 / RAMI 4.0
        </span>
      </div>

    </div>
  );
};

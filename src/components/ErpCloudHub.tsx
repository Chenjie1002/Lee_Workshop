import React, { useState } from 'react';
import { 
  Cloud, 
  Layers, 
  ShieldCheck, 
  Database, 
  ArrowRight, 
  Plus, 
  FileText, 
  CheckCircle2, 
  TrendingUp, 
  Lock, 
  Network, 
  Server, 
  Cpu, 
  RefreshCw,
  Sliders,
  DollarSign
} from 'lucide-react';
import { Article, AppLanguage, UserRole } from '../types';
import { ERP_MES_FLOW_STEPS } from '../data/initialData';

interface ErpCloudHubProps {
  articles: Article[];
  onOpenArticle: (article: Article) => void;
  onOpenNewArticle: () => void;
  lang: AppLanguage;
  userRole: UserRole;
}

export const ErpCloudHub: React.FC<ErpCloudHubProps> = ({
  articles,
  onOpenArticle,
  onOpenNewArticle,
  lang,
  userRole
}) => {
  const isZh = lang === 'zh';
  const erpArticles = articles.filter(a => a.category === 'erp_cloud');

  // Interactive Calculator State
  const [orderQty, setOrderQty] = useState<number>(500);
  const [unitCost, setUnitCost] = useState<number>(45);
  const [scrapRate, setScrapRate] = useState<number>(1.8);
  const [simStep, setSimStep] = useState<number>(1);

  const totalCost = (orderQty * unitCost).toFixed(2);
  const actualScrap = Math.round((orderQty * scrapRate) / 100);
  const backflushedParts = orderQty + actualScrap;

  return (
    <div className="space-y-8 text-zinc-900 dark:text-zinc-100 transition-colors">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-zinc-100/70 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              <Cloud className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              {isZh ? '企业运营与工业上云' : 'Enterprise ERP & Hybrid Cloud'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            {isZh ? 'ISA-95 ERP-MES 协同集成与工业混合云架构' : 'ISA-95 ERP-MES Integration & Industrial Hybrid Cloud'}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {isZh 
              ? '深入打通 SAP/用友 ERP 与车间 MES 的工单排产、BOM 映射、物料批次与财务实绩反冲，构建符合 IEC 62443 的三层五级网络隔离 DMZ 与边缘时序数据湖。'
              : 'End-to-end integration bridging SAP/Yonbip ERP with shopfloor MES dispatches, BOM transformations, and IEC 62443 DMZ-isolated industrial hybrid cloud.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={onOpenNewArticle}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 text-xs font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>{isZh ? '记录集成案例' : 'Add Integration Case'}</span>
          </button>
        </div>
      </div>

      {/* Section 1: ISA-95 6-Step Data Closed Loop */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-500" />
              <span>{isZh ? 'ERP ➔ MES ➔ SCADA ➔ PLC 六阶数据闭环流转' : '6-Stage Data Flow: ERP ➔ MES ➔ SCADA ➔ PLC'}</span>
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isZh ? '从客户销售订单到现场报工与财务反冲的完整业务流' : 'Complete lifecycle from customer purchase orders to work order backflush'}
            </p>
          </div>
          <div className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
            ISA-95 Level 4 to Level 1
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ERP_MES_FLOW_STEPS.map((step) => {
            const isSelected = simStep === step.step;
            return (
              <div
                key={step.step}
                onClick={() => setSimStep(step.step)}
                className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2.5 ${
                  isSelected 
                    ? 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-300 dark:border-indigo-700 ring-1 ring-indigo-400/20' 
                    : 'bg-zinc-50/50 dark:bg-zinc-800/40 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200">
                    Step 0{step.step}
                  </span>
                  <span className="text-[11px] font-mono font-medium text-indigo-600 dark:text-indigo-400">
                    {step.level}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {isZh ? step.title : step.titleEn}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {isZh ? step.description : step.descriptionEn}
                </p>
                <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700/60 text-[11px] font-mono text-zinc-500">
                  <span className="text-zinc-400">交互载荷: </span>
                  <span className="text-zinc-700 dark:text-zinc-300">{step.dataExchanged}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: Industrial OT/IT Security Architecture (IEC 62443 DMZ) */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>{isZh ? 'IEC 62443 工业网络安全三层五级与工业 DMZ 拓扑' : 'IEC 62443 Industrial Security Zones & DMZ Topology'}</span>
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isZh ? '绝对隔离：严禁将底层 PLC 直连公网，通过双宿主防火墙与反向代理确保高安全' : 'Strict segmentation: Zero direct PLC-to-cloud exposure via dual-homed DMZ proxies'}
            </p>
          </div>
          <span className="px-2.5 py-1 rounded text-xs font-mono bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            Security Level: SL-3
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Non-numbered extension: Industrial Cloud & Enterprise AI */}
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
              <span>非编号扩展：工业云与企业级 AI</span>
              <Cloud className="w-4 h-4" />
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              部署 SAP S/4HANA、全局供应链协同、工业大模型训练中心与跨工厂多维数据大屏。
            </p>
            <div className="text-[11px] font-mono text-zinc-500">
              通信方式: HTTPS / TLS 1.3 / mTLS 证书
            </div>
          </div>

          {/* Network zone: Industrial DMZ */}
          <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
              <span>网络分区：工业安全 DMZ 隔离区</span>
              <Lock className="w-4 h-4" />
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              双宿主防火墙隔离，部署 OPC UA 反向代理、MQTT Sparkplug 网关与时序数据只读中继。
            </p>
            <div className="text-[11px] font-mono text-zinc-500">
              安全规则: 单向数据流，严禁由外向内直连
            </div>
          </div>

          {/* Layer 3: Shopfloor OT L0-L3 */}
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
              <span>Level 0~3: 现场控制与制造层</span>
              <Server className="w-4 h-4" />
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              车间 MES、SCADA 服务器、S7-1500 PLC、伺服驱动器与传感器，纯物理局域网运行。
            </p>
            <div className="text-[11px] font-mono text-zinc-500">
              现场总线: PROFINET / Modbus-TCP / TSN
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Interactive ERP-MES Backflush Calculator */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-5">
        <div className="border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-500" />
            <span>{isZh ? 'ERP-MES 协同仿真：工单排产、报废与实绩反冲计算器' : 'Interactive ERP-MES Order Dispatch & Backflush Simulator'}</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {isZh ? '模拟 ERP 生产订单下达至 MES 执行后，原材料扣减、人工工时与财务结算自动流转' : 'Simulates material inventory deduction and cost accounting upon MES completion'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {isZh ? 'ERP 计划生产批量 (Target Qty)' : 'Target Production Qty'}: <strong className="font-mono text-indigo-600 dark:text-indigo-400">{orderQty} 件</strong>
              </label>
              <input
                type="range"
                min="100"
                max="2000"
                step="50"
                value={orderQty}
                onChange={(e) => setOrderQty(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {isZh ? '单件 BOM 标准物料成本' : 'Standard BOM Unit Cost'}: <strong className="font-mono text-indigo-600 dark:text-indigo-400">¥ {unitCost}</strong>
              </label>
              <input
                type="range"
                min="10"
                max="200"
                step="5"
                value={unitCost}
                onChange={(e) => setUnitCost(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {isZh ? '车间实测报废率 (Scrap Rate)' : 'Shopfloor Scrap Rate'}: <strong className="font-mono text-rose-500">{scrapRate}%</strong>
              </label>
              <input
                type="range"
                min="0.2"
                max="5.0"
                step="0.1"
                value={scrapRate}
                onChange={(e) => setScrapRate(Number(e.target.value))}
                className="w-full accent-rose-500"
              />
            </div>
          </div>

          <div className="md:col-span-2 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-3">
            <div className="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300">
              {isZh ? '⚡ ERP 实时实绩反冲 (Backflush Result)' : '⚡ Realtime ERP Backflush Settlement'}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <div className="text-[11px] text-zinc-500">实际合格完工入库</div>
                <div className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400">{orderQty} PCS</div>
              </div>

              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <div className="text-[11px] text-zinc-500">MES 记录报废消耗</div>
                <div className="text-base font-bold font-mono text-rose-500">+{actualScrap} PCS</div>
              </div>

              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <div className="text-[11px] text-zinc-500">ERP 库房原料自动扣减</div>
                <div className="text-base font-bold font-mono text-indigo-600 dark:text-indigo-400">{backflushedParts} PCS</div>
              </div>
            </div>

            <div className="text-xs text-zinc-600 dark:text-zinc-400 pt-2 border-t border-zinc-200 dark:border-zinc-700 flex justify-between items-center">
              <span>财务工单核算总额:</span>
              <strong className="font-mono text-sm text-zinc-900 dark:text-zinc-100">¥ {(backflushedParts * unitCost).toFixed(2)}</strong>
            </div>
          </div>

        </div>
      </div>

      {/* Section 4: Related Knowledge Articles */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
          <FileText className="w-4 h-4 text-zinc-500" />
          <span>{isZh ? 'ERP 与工业云技术长文' : 'ERP & Cloud Architecture Articles'}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {erpArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => onOpenArticle(art)}
              className="p-5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500/50 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 space-y-3 group shadow-xs"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono font-medium px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60">
                  {art.category.toUpperCase()}
                </span>
                <span className="text-zinc-400">{art.date}</span>
              </div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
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

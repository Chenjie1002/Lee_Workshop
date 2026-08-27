import React from 'react';
import { 
  X, 
  CheckCircle2, 
  HelpCircle, 
  Code2, 
  Layers, 
  ArrowRight,
  Flame
} from 'lucide-react';
import { PLATFORM_COMPARISON_DATA } from '../data/initialData';

interface PlatformAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PlatformAdvisorModal: React.FC<PlatformAdvisorModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div 
        id="platform-advisor-dialog"
        className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-8 text-zinc-900 dark:text-zinc-100"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-zinc-50 dark:bg-zinc-900/80 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                工业4.0成果展示：现有平台分析 vs 自建专属网站决策报告
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                针对你的核心诉求（Openness Git版控、SCADA Demo仿真、数字孪生、ERP/MES、硬件展厅、资讯知识网）的选型评估
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[78vh] overflow-y-auto text-zinc-700 dark:text-zinc-300">
          
          {/* Direct Conclusion Banner */}
          <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-blue-200 dark:border-blue-900/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded bg-blue-600 text-white">
                  核心结论
                </span>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  建议「自建专属网站」或以自建站为主枢纽，集成各大工具
                </h3>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                目前市面上<strong>没有任何单一现成平台</strong>能够同时满足“PLC Openness 源码 Git Diff 比对”、“PLC-SCADA-MES 实时联动互动仿真”以及“自研硬件交互展厅与知识图谱”。
              </p>
            </div>
            <div className="px-4 py-2.5 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700 text-right shrink-0">
              <div className="text-[11px] text-zinc-500">推荐指数</div>
              <div className="text-sm font-bold text-blue-600 dark:text-blue-400">100% 自主可控</div>
            </div>
          </div>

          {/* Detailed Platform Matrix */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-blue-500" />
              四大主流方案横向对比矩阵
            </h4>

            <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border-b border-zinc-200 dark:border-zinc-700">
                  <tr>
                    <th className="p-3.5 font-semibold">方案 / 平台</th>
                    <th className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">优势 (Pros)</th>
                    <th className="p-3.5 font-semibold text-rose-600 dark:text-rose-400">局限与痛点 (Cons)</th>
                    <th className="p-3.5 font-semibold">综合评级</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-900">
                  {PLATFORM_COMPARISON_DATA.map((item, idx) => (
                    <tr key={idx} className={idx === 3 ? 'bg-blue-50/50 dark:bg-blue-950/20 font-medium' : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/40'}>
                      <td className="p-3.5 align-top font-semibold text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          {idx === 3 && <Flame className="w-4 h-4 text-amber-500 animate-pulse" />}
                          {item.name}
                        </div>
                      </td>
                      <td className="p-3.5 align-top text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        {item.pros}
                      </td>
                      <td className="p-3.5 align-top text-zinc-500 dark:text-zinc-400 leading-relaxed">
                        {item.cons}
                      </td>
                      <td className="p-3.5 align-top whitespace-nowrap text-amber-600 dark:text-amber-400 font-mono text-xs">
                        {item.recommendationScore}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Strategic Implementation Advice */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-2.5">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-xs">
                <Code2 className="w-4 h-4" />
                <span>自建网站带来的核心竞争壁垒</span>
              </div>
              <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-2 list-disc list-inside">
                <li><strong className="text-zinc-900 dark:text-zinc-100 font-medium">可交互的工业数字孪生与 SCADA Demo</strong>：访客无需安装几百 GB 工业软件即可在线仿真。</li>
                <li><strong className="text-zinc-900 dark:text-zinc-100 font-medium">Openness Git Diff 审查器</strong>：直观展现解决“PLC 二进制无法协同”的工程能力。</li>
                <li><strong className="text-zinc-900 dark:text-zinc-100 font-medium">资讯摘抄与 LLM 知识网</strong>：实时跟进工控与 AI 交叉演进。</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>推荐的最佳搭配实践（混合工作流）</span>
              </div>
              <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-2 list-disc list-inside">
                <li><strong className="text-zinc-900 dark:text-zinc-100 font-medium">本系统（智造工坊 Web）</strong>：作为对外的<strong>总指挥部与成果门面</strong>，展示 Demo、文章精读与架构图。</li>
                <li><strong className="text-zinc-900 dark:text-zinc-100 font-medium">GitHub / Gitee</strong>：存放 Openness C# 源码插件、ESP32/STM32 固件仓库。</li>
                <li><strong className="text-zinc-900 dark:text-zinc-100 font-medium">本地 Markdown/Notion</strong>：日常临时草稿记录，定稿后一键发布至本工坊。</li>
              </ul>
            </div>

          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-zinc-50 dark:bg-zinc-900/80 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="text-xs text-zinc-500">
            当前系统已为你全部内置上述各大模块与交互式仿真体验
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 text-xs font-medium transition-all shadow-xs"
          >
            <span>进入工坊开始探索</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

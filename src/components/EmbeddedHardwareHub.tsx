import React, { useState } from 'react';
import { 
  Radio, 
  Cpu, 
  Layers, 
  Zap, 
  Code2, 
  FileText, 
  ShieldCheck, 
  Sliders, 
  Copy, 
  Check, 
  ArrowRight, 
  CheckCircle2, 
  Settings, 
  ExternalLink,
  Flame,
  Info
} from 'lucide-react';
import { Article, HardwareProject } from '../types';

interface EmbeddedHardwareHubProps {
  articles: Article[];
  projects: HardwareProject[];
  onOpenArticle: (article: Article) => void;
  onOpenNewArticle: () => void;
}

export const EmbeddedHardwareHub: React.FC<EmbeddedHardwareHubProps> = ({
  articles,
  projects,
  onOpenArticle,
  onOpenNewArticle
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'gallery' | 'articles'>('gallery');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || 'hw-1');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];
  const embeddedArticles = articles.filter(a => a.category === 'embedded');

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner (Apple Style) */}
      <div className="rounded-3xl bg-gradient-to-b from-[#1c1c1e] to-[#121214] border border-white/10 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#ff9f0a]/10 text-[#ff9f0a] border border-[#ff9f0a]/20">
              <Radio className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              自研嵌入式硬件 & 开源二次开发工坊
            </h1>
          </div>
          <p className="text-xs text-[#86868b] max-w-2xl leading-relaxed">
            从原理图、4层PCB阻抗设计、工业级光耦磁隔离，到 FreeRTOS 固件栈与开源项目的深度二次开发改造
          </p>
        </div>

        {/* Sub-tab Navigation (Apple Segmented Bar) */}
        <div className="flex items-center gap-1 bg-[#161617] p-1 rounded-full border border-white/10 shrink-0">
          <button
            id="subtab-hw-gallery"
            onClick={() => setActiveSubTab('gallery')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSubTab === 'gallery'
                ? 'bg-[#2c2c2e] text-white shadow-sm border border-white/15'
                : 'text-[#86868b] hover:text-white'
            }`}
          >
            <Radio className="w-3.5 h-3.5 text-[#ff9f0a]" />
            <span>自研硬件展厅 ({projects.length})</span>
          </button>

          <button
            id="subtab-hw-articles"
            onClick={() => setActiveSubTab('articles')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSubTab === 'articles'
                ? 'bg-[#2c2c2e] text-white shadow-sm border border-white/15'
                : 'text-[#86868b] hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>硬件开发笔记 ({embeddedArticles.length})</span>
          </button>
        </div>
      </div>

      {/* Subtab 1: Hardware Gallery */}
      {activeSubTab === 'gallery' && (
        <div className="space-y-6">
          
          {/* Project Selection Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.map((proj) => {
              const isSelected = proj.id === selectedProjectId;
              return (
                <div
                  key={proj.id}
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#1c1c1e] border-[#ff9f0a]/60 shadow-xl text-white'
                      : 'bg-[#161617] border-white/5 text-[#d2d2d7] hover:bg-[#1c1c1e] hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono mb-2.5">
                    <span className={`px-2.5 py-0.5 rounded-full font-medium ${
                      proj.type === 'custom_designed' ? 'bg-[#ff9f0a]/15 text-[#ff9f0a] border border-[#ff9f0a]/30' : 'bg-[#2997ff]/15 text-[#2997ff] border border-[#2997ff]/30'
                    }`}>
                      {proj.type === 'custom_designed' ? '100% 自研制造' : '开源二次开发'}
                    </span>
                    <span className="text-[#30d158] font-semibold">{proj.status}</span>
                  </div>

                  <h3 className="text-sm font-semibold text-white mb-1.5">
                    {proj.title}
                  </h3>

                  <p className="text-[11px] text-[#86868b] line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Detailed Inspector for Selected Hardware */}
          {currentProject && (
            <div className="rounded-3xl bg-[#161617] border border-white/10 p-6 sm:p-8 space-y-6 shadow-2xl">
              
              {/* Header Details */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded-full bg-[#ff9f0a] text-black">
                      MCU: {currentProject.mcu}
                    </span>
                    <span className="text-xs text-[#86868b] font-mono">
                      {currentProject.specs.pcbLayers} 层沉金 PCB • {currentProject.specs.dimensions}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white tracking-tight">
                    {currentProject.title}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {currentProject.tags.map(t => (
                    <span key={t} className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#1c1c1e] text-[#ff9f0a] border border-white/10">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Specs Matrix & Circuit Protections */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Hardware Specs & Interfaces */}
                <div className="p-5 rounded-2xl bg-[#1c1c1e] border border-white/5 space-y-3">
                  <h4 className="text-xs font-semibold text-white flex items-center gap-1.5 uppercase tracking-wider">
                    <Zap className="w-4 h-4 text-[#ff9f0a]" />
                    电气参数与对外工业接口
                  </h4>

                  <div className="space-y-2.5 text-xs text-[#d2d2d7]">
                    <div className="flex justify-between py-1.5 border-b border-white/10">
                      <span className="text-[#86868b]">供电电源输入:</span>
                      <span className="font-mono text-white text-right">{currentProject.specs.voltage}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/10">
                      <span className="text-[#86868b]">工业防护等级:</span>
                      <span className="font-mono text-[#30d158] text-right">{currentProject.specs.protection || '工业三防漆 + TVS 浪涌防护'}</span>
                    </div>
                    <div className="py-1.5">
                      <span className="text-[#86868b] block mb-1.5">板载通信接口:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {currentProject.specs.interfaces.map((intf, i) => (
                          <span key={i} className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#121214] text-[#64d2ff] border border-white/10">
                            {intf}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Schematic & Power Architecture */}
                <div className="p-5 rounded-2xl bg-[#1c1c1e] border border-white/5 space-y-3">
                  <h4 className="text-xs font-semibold text-white flex items-center gap-1.5 uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-[#30d158]" />
                    原理图与电源隔离架构
                  </h4>

                  <p className="text-xs text-[#a1a1a6] leading-relaxed">
                    {currentProject.schematicSummary}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <div className="text-[11px] font-semibold text-[#86868b]">引脚映射与外设拓扑:</div>
                    <div className="space-y-1">
                      {currentProject.pinoutSummary.map((pin, i) => (
                        <div key={i} className="text-[10px] font-mono text-[#d2d2d7] flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ff9f0a] shrink-0" />
                          <span>{pin}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Firmware Stack & Sample Code */}
              <div className="rounded-2xl bg-[#0e0e10] border border-white/10 overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between px-4 py-3 bg-[#161617] border-b border-white/10 text-xs">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-[#2997ff]" />
                    <span className="font-semibold text-white font-mono">
                      固件技术栈: {currentProject.firmwareStack}
                    </span>
                  </div>
                  {currentProject.sampleCode && (
                    <button
                      onClick={() => handleCopyCode(currentProject.sampleCode || '')}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1c1c1e] hover:bg-[#2c2c2e] text-[#d2d2d7] text-xs transition-colors border border-white/10"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-[#30d158]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode ? '已复制' : '复制代码片段'}</span>
                    </button>
                  )}
                </div>

                {currentProject.sampleCode ? (
                  <pre className="p-5 text-xs font-mono text-[#ff9f0a] overflow-x-auto leading-relaxed">
                    {currentProject.sampleCode}
                  </pre>
                ) : (
                  <div className="p-5 text-xs font-mono text-[#86868b]">
                    采用标准 FreeRTOS 任务队列架构，支持在线串口 CLI 调试与 Modbus-RTU 状态机。
                  </div>
                )}
              </div>

            </div>
          )}

        </div>
      )}

      {/* Subtab 2: Embedded Articles */}
      {activeSubTab === 'articles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {embeddedArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => onOpenArticle(art)}
              className="group p-6 rounded-2xl bg-[#161617] border border-white/10 hover:border-[#ff9f0a]/50 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#2c2c2e] text-[#ff9f0a] border border-white/10 font-medium">
                    嵌入式硬件设计
                  </span>
                  <span className="text-xs text-[#86868b]">{art.date} • {art.readTime}</span>
                </div>

                <h3 className="text-base font-semibold text-white group-hover:text-[#ff9f0a] transition-colors">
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
                <span className="text-[#ff9f0a] font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>阅读全文</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

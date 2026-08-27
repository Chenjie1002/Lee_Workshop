import React, { useState } from 'react';
import { 
  Sparkles, 
  Eye, 
  Box, 
  Network, 
  Zap, 
  Plus, 
  Calendar, 
  Layers, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { FutureCard } from '../types';

interface FutureLabProps {
  cards: FutureCard[];
  onAddNewCard: (card: FutureCard) => void;
}

export const FutureLab: React.FC<FutureLabProps> = ({
  cards,
  onAddNewCard
}) => {
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newCategory, setNewCategory] = useState<string>('前沿技术预研');
  const [newDesc, setNewDesc] = useState<string>('');
  const [newTechStack, setNewTechStack] = useState<string>('Three.js, WebAssembly, TSN');
  const [newMilestone, setNewMilestone] = useState<string>('2026 Q4 完成原型验证');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye': return Eye;
      case 'Box': return Box;
      case 'Network': return Network;
      case 'Zap': return Zap;
      default: return Sparkles;
    }
  };

  const handleAddCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newCard: FutureCard = {
      id: 'future-' + Date.now(),
      title: newTitle,
      category: newCategory,
      status: 'Planning',
      description: newDesc || '自定义预留的未来工业4.0扩展学习与研发板块。',
      techStack: newTechStack.split(',').map(s => s.trim()).filter(Boolean),
      targetMilestone: newMilestone,
      iconName: 'Sparkles'
    };

    onAddNewCard(newCard);
    setShowAddModal(false);
    setNewTitle('');
    setNewDesc('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner (Apple Style) */}
      <div className="rounded-3xl bg-gradient-to-b from-[#1c1c1e] to-[#121214] border border-white/10 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#ff375f]/10 text-[#ff375f] border border-[#ff375f]/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              未来拓展实验室 (Future Expansion Lab)
            </h1>
          </div>
          <p className="text-xs text-[#86868b] max-w-2xl leading-relaxed">
            预留探索前沿领域的插槽：涵盖数字孪生 3D、工业实时以太网 TSN、Edge AI 视觉质检与双碳绿色智造，支持随时扩充新模块
          </p>
        </div>

        <button
          id="add-future-slot-btn"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-medium shadow-md transition-all shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>添加新预留拓展板块</span>
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {cards.map((card) => {
          const Icon = getIcon(card.iconName);
          return (
            <div
              key={card.id}
              className="p-6 rounded-2xl bg-[#161617] border border-white/10 hover:border-[#ff375f]/50 transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-[#1c1c1e] text-[#ff375f]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded-full bg-[#1c1c1e] text-[#ff375f] border border-white/10">
                      {card.category}
                    </span>
                  </div>
                  <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full ${
                    card.status === 'In Research' ? 'bg-[#2997ff]/20 text-[#64d2ff] border border-[#2997ff]/30' : 'bg-[#1c1c1e] text-[#86868b]'
                  }`}>
                    {card.status}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-white">
                  {card.title}
                </h3>

                <p className="text-xs text-[#a1a1a6] leading-relaxed">
                  {card.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {card.techStack.map((tech, i) => (
                    <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#1c1c1e] text-[#86868b]">
                      #{tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer: Target Milestone */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#86868b]">
                <div className="flex items-center gap-1.5 font-mono text-[11px]">
                  <Calendar className="w-3.5 h-3.5 text-[#ff375f]" />
                  <span>{card.targetMilestone}</span>
                </div>
                <span className="text-[#ff375f] font-medium flex items-center gap-1 text-[11px]">
                  <span>规划中</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Roadmap Timeline Section */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#161617] border border-white/10 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#ff375f]" />
            2026 - 2027 工业 4.0 技术演进路线图 (Roadmap)
          </h3>
          <span className="text-xs text-[#86868b]">持续迭代进化</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5 pt-2">
          
          <div className="p-4 rounded-2xl bg-[#1c1c1e] border border-white/5 space-y-1.5">
            <span className="text-[10px] font-mono text-[#64d2ff] font-medium">2025 (已实现)</span>
            <div className="text-xs font-semibold text-white">TIA Openness & Git</div>
            <p className="text-[11px] text-[#86868b] leading-relaxed">SCL自动生成、PLC源码Git在线Diff</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#1c1c1e] border border-white/5 space-y-1.5">
            <span className="text-[10px] font-mono text-[#30d158] font-medium">2026 Q1-Q2 (已上线)</span>
            <div className="text-xs font-semibold text-white">三级联动闭环 Demo</div>
            <p className="text-[11px] text-[#86868b] leading-relaxed">PLC仿真+SCADA报警+MES实时OEE</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#1c1c1e] border border-white/5 space-y-1.5">
            <span className="text-[10px] font-mono text-[#ff375f] font-medium">2026 Q3-Q4 (在研)</span>
            <div className="text-xs font-semibold text-white">Edge AI 视觉与 3D 孪生</div>
            <p className="text-[11px] text-[#86868b] leading-relaxed">YOLO缺陷检测与 WebGL 虚拟调试</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#1c1c1e] border border-white/5 space-y-1.5">
            <span className="text-[10px] font-mono text-[#bf5af2] font-medium">2027+ (预研)</span>
            <div className="text-xs font-semibold text-white">TSN工业总线与双碳</div>
            <p className="text-[11px] text-[#86868b] leading-relaxed">时间敏感网络抖动捕获与能效管理</p>
          </div>

        </div>
      </div>

      {/* Modal: Add New Future Slot */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#1c1c1e] border border-white/15 rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-2xl text-[#f5f5f7]">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#ff375f]" />
                <h3 className="text-sm font-semibold text-white">
                  创建新的未来拓展研发板块
                </h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-[#86868b] hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddCardSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#d2d2d7] mb-1">
                  板块名称 / 探索主题 *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="例如：机器人动力学运动控制与 EtherCAT 从站通信"
                  className="w-full px-3.5 py-2 bg-[#121214] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#0071e3]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#d2d2d7] mb-1">
                    所属分类领域
                  </label>
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="如：工业通信/机器视觉"
                    className="w-full px-3.5 py-2 bg-[#121214] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#0071e3]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d2d2d7] mb-1">
                    规划里程碑
                  </label>
                  <input
                    type="text"
                    value={newMilestone}
                    onChange={(e) => setNewMilestone(e.target.value)}
                    placeholder="如：Q4 2026"
                    className="w-full px-3.5 py-2 bg-[#121214] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#0071e3]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#d2d2d7] mb-1">
                  技术栈标签 (英文逗号分隔)
                </label>
                <input
                  type="text"
                  value={newTechStack}
                  onChange={(e) => setNewTechStack(e.target.value)}
                  placeholder="EtherCAT, FreeRTOS, C++"
                  className="w-full px-3.5 py-2 bg-[#121214] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#0071e3]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#d2d2d7] mb-1">
                  探索目标描述
                </label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="简述该预留课题的探索目标与预期产出..."
                  className="w-full px-3.5 py-2 bg-[#121214] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#0071e3]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-full bg-[#2c2c2e] text-[#d2d2d7] text-xs font-medium"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-medium shadow-md"
                >
                  添加板块
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

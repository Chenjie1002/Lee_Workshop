import React, { useState, useMemo } from 'react';
import { 
  Network, 
  Sparkles, 
  Plus, 
  ExternalLink, 
  BookOpen, 
  Video, 
  FileText, 
  GitBranch, 
  Radio, 
  Search, 
  Filter, 
  Tag, 
  Layers, 
  CheckCircle2, 
  ArrowUpRight, 
  Send, 
  Bot, 
  Loader2,
  Trash2,
  Share2,
  Cpu,
  Box,
  Cloud,
  RefreshCw,
  Compass
} from 'lucide-react';
import { InfoClip, ModuleCategory, AppLanguage, UserRole } from '../types';

interface IntelligenceHubProps {
  clips: InfoClip[];
  onAddClip: (clip: InfoClip) => void;
  onDeleteClip: (id: string) => void;
  onNavigateTab: (tab: ModuleCategory) => void;
  lang: AppLanguage;
  userRole: UserRole;
}

export const IntelligenceHub: React.FC<IntelligenceHubProps> = ({
  clips,
  onAddClip,
  onDeleteClip,
  onNavigateTab,
  lang,
  userRole
}) => {
  const isZh = lang === 'zh';

  // Filters & State
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedKnowledgeNode, setSelectedKnowledgeNode] = useState<string | null>(null);

  // New Clip Form State
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [inputTitle, setInputTitle] = useState<string>('');
  const [inputType, setInputType] = useState<'news' | 'video' | 'tutorial' | 'paper' | 'repo'>('news');
  const [inputUrl, setInputUrl] = useState<string>('');
  const [inputSource, setInputSource] = useState<string>('');
  const [inputRawContent, setInputRawContent] = useState<string>('');
  const [isAiProcessing, setIsAiProcessing] = useState<boolean>(false);

  // Filtered Clips
  const filteredClips = useMemo(() => {
    return clips.filter((c) => {
      const matchType = selectedType === 'all' || c.type === selectedType;
      const matchModule = selectedModule === 'all' || c.targetModule === selectedModule;
      const matchNode = !selectedKnowledgeNode || c.knowledgeNodes.includes(selectedKnowledgeNode);
      const matchSearch = !searchQuery.trim() || 
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.rawContent.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.aiSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchType && matchModule && matchNode && matchSearch;
    });
  }, [clips, selectedType, selectedModule, selectedKnowledgeNode, searchQuery]);

  // Aggregate All Knowledge Nodes for the Graph
  const allKnowledgeNodes = useMemo(() => {
    const nodeMap = new Map<string, number>();
    clips.forEach(c => {
      c.knowledgeNodes.forEach(node => {
        nodeMap.set(node, (nodeMap.get(node) || 0) + 1);
      });
    });
    return Array.from(nodeMap.entries()).map(([name, count]) => ({ name, count }));
  }, [clips]);

  // AI Analysis Engine for Information Clips
  const handleAiProcessAndSave = () => {
    if (!inputTitle.trim() || !inputRawContent.trim()) return;

    setIsAiProcessing(true);

    setTimeout(() => {
      // Intelligent parsing heuristic based on content keywords
      const text = (inputTitle + ' ' + inputRawContent).toLowerCase();
      let targetMod: ModuleCategory = 'plc';
      let autoTags = ['工业情报'];
      let autoNodes = ['智造知识网'];
      let difficulty: 'Beginner' | 'Intermediate' | 'Advanced' = 'Intermediate';

      if (text.includes('孪生') || text.includes('twin') || text.includes('simit') || text.includes('mcd') || text.includes('仿真') || text.includes('虚拟调试')) {
        targetMod = 'digital_twin';
        autoTags = ['数字孪生', '物理机理', '虚拟调试', 'SIMIT'];
        autoNodes = ['数字孪生辨析', '虚拟调试', 'SIMIT', '机理仿真', '多物理场'];
        difficulty = 'Advanced';
      } else if (text.includes('erp') || text.includes('sap') || text.includes('bom') || text.includes('云') || text.includes('dmz') || text.includes('62443')) {
        targetMod = 'erp_cloud';
        autoTags = ['ERP', '工业云', 'BOM协同', 'OT-IT安全', 'DMZ'];
        autoNodes = ['ERP 协同', 'MES 工单', 'BOM 转换', 'IEC62443', '工业混合云'];
        difficulty = 'Intermediate';
      } else if (text.includes('openness') || text.includes('scl') || text.includes('plc') || text.includes('tia') || text.includes('博途') || text.includes('西门子')) {
        targetMod = 'plc';
        autoTags = ['TIA-Portal', 'OpennessAPI', 'SCL代码', 'PLC版本化'];
        autoNodes = ['TIA Portal', 'SCL 自动生成', 'Openness API', 'PLC Git Diff'];
        difficulty = 'Intermediate';
      } else if (text.includes('opc') || text.includes('scada') || text.includes('mqtt') || text.includes('tsn') || text.includes('tdengine') || text.includes('influx')) {
        targetMod = 'scada';
        autoTags = ['SCADA', 'OPC-UA', 'MQTT-Sparkplug', '时序数据库'];
        autoNodes = ['OPC UA', 'MQTT Sparkplug', '时序数据库', 'SCADA 实时链路'];
        difficulty = 'Advanced';
      } else if (text.includes('pcb') || text.includes('stm32') || text.includes('esp32') || text.includes('硬件') || text.includes('隔离') || text.includes('eda')) {
        targetMod = 'embedded';
        autoTags = ['嵌入式硬件', 'PCB电路', '光耦磁隔离', 'FreeRTOS'];
        autoNodes = ['STM32/ESP32', 'PCB 隔离设计', 'Modbus-RTU', 'FreeRTOS 固件'];
        difficulty = 'Intermediate';
      } else if (text.includes('mes') || text.includes('ai') || text.includes('rag') || text.includes('oee') || text.includes('大模型') || text.includes('yolo')) {
        targetMod = 'mes';
        autoTags = ['MES制造执行', '工业AI大模型', 'OEE分析', 'RAG知识库'];
        autoNodes = ['MES 制造执行', '工业大模型 RAG', '质量追溯', '根因排查'];
        difficulty = 'Advanced';
      }

      // Generate structured takeaways
      const sentences = inputRawContent.split(/[。！？\n]/).filter(s => s.trim().length > 5);
      const generatedInsights = sentences.slice(0, 3).map(s => s.trim());
      if (generatedInsights.length === 0) {
        generatedInsights.push('提炼核心技术要点，并与现有系统建立关联引用。');
      }

      const newClip: InfoClip = {
        id: `clip-${Date.now()}`,
        title: inputTitle,
        type: inputType,
        url: inputUrl.trim() || undefined,
        rawContent: inputRawContent,
        aiSummary: `【LLM 智能提炼】该资讯聚焦于${autoTags.join(' / ')}领域，经系统分析已自动打标并接入智造知识图谱网。`,
        keyInsights: generatedInsights,
        targetModule: targetMod,
        tags: autoTags,
        difficulty,
        authorOrSource: inputSource.trim() || '网络整理',
        addedDate: new Date().toISOString().split('T')[0],
        knowledgeNodes: autoNodes
      };

      onAddClip(newClip);
      setIsAiProcessing(false);
      setIsAddModalOpen(false);

      // Reset form
      setInputTitle('');
      setInputRawContent('');
      setInputUrl('');
      setInputSource('');
    }, 600);
  };

  return (
    <div className="space-y-8 text-zinc-900 dark:text-zinc-100 transition-colors">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-zinc-100/70 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
              <Network className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              {isZh ? '资讯集散地与 LLM 知识网' : 'Intelligence Hub & Knowledge Graph'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            {isZh ? '工业前沿资讯摘抄、LLM 智能归类与知识图谱网络' : 'Industry Intelligence Hub & LLM Knowledge Graph'}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {isZh 
              ? '随时录入最新行业新闻、教程、视频、论文与开源项目。LLM 引擎自动提炼观点、推送到对应板块，并动态生成关联节点，织就你的工业知识大网。'
              : 'Curate industry news, tutorials, papers and repos. The LLM engine summarizes takeaways, routes them to respective hubs, and weaves an interconnected knowledge graph.'}
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 text-xs font-medium shadow-sm transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{isZh ? '摘抄新资讯 / 论文' : 'Add New Clip'}</span>
        </button>
      </div>

      {/* Interactive Knowledge Graph Node Mesh */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span>{isZh ? '动态知识图谱网 (Knowledge Graph Network)' : 'Dynamic Knowledge Graph Network'}</span>
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isZh ? '点击任意知识节点，即可实时高亮并过滤相关的资讯条目与交叉引用' : 'Click any knowledge node to filter correlated intelligence clips'}
            </p>
          </div>
          {selectedKnowledgeNode && (
            <button
              onClick={() => setSelectedKnowledgeNode(null)}
              className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 font-medium px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-800"
            >
              {isZh ? '清除节点过滤' : 'Clear Node Filter'}
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {allKnowledgeNodes.map(({ name, count }) => {
            const isSelected = selectedKnowledgeNode === name;
            return (
              <button
                key={name}
                onClick={() => setSelectedKnowledgeNode(isSelected ? null : name)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-purple-600 text-white shadow-xs scale-105'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                <Tag className="w-3 h-3" />
                <span>{name}</span>
                <span className="font-mono text-[10px] opacity-70 px-1 rounded bg-black/10 dark:bg-white/10">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {/* Type Filters */}
          {[
            { id: 'all', label: isZh ? '全部类型' : 'All Types' },
            { id: 'news', label: isZh ? '📰 新闻资讯' : '📰 News' },
            { id: 'tutorial', label: isZh ? '📚 教程指南' : '📚 Tutorial' },
            { id: 'paper', label: isZh ? '📄 论文报告' : '📄 Paper' },
            { id: 'repo', label: isZh ? '💻 开源项目' : '💻 Repo' }
          ].map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedType === type.id
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isZh ? '搜索资讯摘抄...' : 'Search clips...'}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-1 focus:ring-zinc-400 text-zinc-900 dark:text-zinc-100"
          />
        </div>
      </div>

      {/* Information Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredClips.map((clip) => {
          return (
            <div
              key={clip.id}
              className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all space-y-4 shadow-xs group"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold border border-zinc-200 dark:border-zinc-700">
                    {clip.type}
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">
                    {clip.addedDate}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800/60">
                    {clip.difficulty}
                  </span>
                  <button
                    onClick={() => onDeleteClip(clip.id)}
                    className="text-zinc-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                    title={isZh ? '删除条目' : 'Delete'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Title & Link */}
              <div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
                  {isZh ? clip.title : (clip.titleEn || clip.title)}
                </h3>
                <div className="flex items-center gap-2 text-[11px] text-zinc-500 mt-1">
                  <span>来源: {clip.authorOrSource}</span>
                  {clip.url && (
                    <a
                      href={clip.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline flex items-center gap-0.5"
                    >
                      <span>原文链接</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* AI Summary Box */}
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400">
                  <Bot className="w-3.5 h-3.5" />
                  <span>{isZh ? 'LLM 核心提炼与见解' : 'LLM Key Insights'}</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {clip.aiSummary}
                </p>
                <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1 list-disc list-inside">
                  {clip.keyInsights.map((insight, i) => (
                    <li key={i}>{insight}</li>
                  ))}
                </ul>
              </div>

              {/* Connected Knowledge Nodes & Target Hub Button */}
              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1">
                  {clip.knowledgeNodes.map((n) => (
                    <span
                      key={n}
                      onClick={() => setSelectedKnowledgeNode(n)}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-purple-500 cursor-pointer transition-colors"
                    >
                      #{n}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onNavigateTab(clip.targetModule)}
                  className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                >
                  <span>前往对应板块</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Add New Clip Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl p-6 space-y-5">
            
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                  {isZh ? '摘抄前沿资讯并由 LLM 智能建网' : 'Clip New Intel & Generate Knowledge Graph'}
                </h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 text-xs font-medium"
              >
                关闭
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                  资讯 / 视频 / 论文标题 *
                </label>
                <input
                  type="text"
                  value={inputTitle}
                  onChange={(e) => setInputTitle(e.target.value)}
                  placeholder="例如：西门子发布 TIA V20 或 MIT 数字孪生报告..."
                  className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                    内容类型
                  </label>
                  <select
                    value={inputType}
                    onChange={(e) => setInputType(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100"
                  >
                    <option value="news">新闻资讯 (News)</option>
                    <option value="tutorial">教程指南 (Tutorial)</option>
                    <option value="video">视频课程 (Video)</option>
                    <option value="paper">学术论文/白皮书 (Paper)</option>
                    <option value="repo">开源仓库 (Repo)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                    来源或作者
                  </label>
                  <input
                    type="text"
                    value={inputSource}
                    onChange={(e) => setInputSource(e.target.value)}
                    placeholder="如：Siemens SIOS / MIT / GitHub"
                    className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                  原文链接 (可选)
                </label>
                <input
                  type="text"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                  摘录内容或核心段落 *
                </label>
                <textarea
                  rows={4}
                  value={inputRawContent}
                  onChange={(e) => setInputRawContent(e.target.value)}
                  placeholder="粘贴新闻原文、课程要点、推文或论文摘要，LLM 将为你自动提炼 3 点 Insight 并归纳推送到相应板块..."
                  className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 text-xs text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
              >
                取消
              </button>
              <button
                onClick={handleAiProcessAndSave}
                disabled={isAiProcessing || !inputTitle.trim() || !inputRawContent.trim()}
                className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg shadow-sm disabled:opacity-50 transition-colors"
              >
                {isAiProcessing ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>LLM 分析归类中...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI 智能解析并归网</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

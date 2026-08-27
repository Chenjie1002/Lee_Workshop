import React, { useState } from 'react';
import { 
  Cpu, 
  GitBranch, 
  GitCommit, 
  FileCode, 
  Plus, 
  Search, 
  Tag, 
  Eye, 
  Copy, 
  Check, 
  Download, 
  RefreshCw, 
  Sliders, 
  Sparkles,
  ArrowRight,
  Code2,
  Layers,
  FileText,
  AlertCircle
} from 'lucide-react';
import { Article, PlcCommit, PlcBlock } from '../types';

interface PlcOpennessHubProps {
  articles: Article[];
  commits: PlcCommit[];
  blocks: PlcBlock[];
  onOpenArticle: (article: Article) => void;
  onOpenNewArticle: () => void;
  onAddNewCommit: (commit: PlcCommit) => void;
}

export const PlcOpennessHub: React.FC<PlcOpennessHubProps> = ({
  articles,
  commits,
  blocks,
  onOpenArticle,
  onOpenNewArticle,
  onAddNewCommit
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'articles' | 'git' | 'generator'>('git');
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Git Subtab State
  const [selectedCommitId, setSelectedCommitId] = useState<string>(commits[0]?.id || 'commit-4');
  const [selectedFileIndex, setSelectedFileIndex] = useState<number>(0);
  const [activeBranch, setActiveBranch] = useState<string>('main');
  const [selectedBlockId, setSelectedBlockId] = useState<string>(blocks[0]?.id || 'blk-1');
  const [showNewCommitModal, setShowNewCommitModal] = useState<boolean>(false);
  const [newCommitMsg, setNewCommitMsg] = useState<string>('');
  const [newCommitCodeChange, setNewCommitCodeChange] = useState<string>('// 增加电机急停联锁与 Modbus 故障上报位\n#stat_DiagnosticWord.%X3 := #i_SensorJamFault;');

  // Generator Subtab State
  const [genDeviceType, setGenDeviceType] = useState<'motor' | 'heater' | 'cylinder'>('motor');
  const [genBlockName, setGenBlockName] = useState<string>('FB_ConveyorDrive_Auto');
  const [genIncludeDiag, setGenIncludeDiag] = useState<boolean>(true);
  const [genIncludeModbus, setGenIncludeModbus] = useState<boolean>(true);
  const [copiedGenCode, setCopiedGenCode] = useState<boolean>(false);

  // Extract all unique tags
  const plcArticles = articles.filter(a => a.category === 'plc');
  const allTags = Array.from(new Set(plcArticles.flatMap(a => a.tags)));

  // Filtered articles
  const filteredArticles = plcArticles.filter(art => {
    const matchesTag = selectedTag === 'ALL' || art.tags.includes(selectedTag);
    const matchesSearch = !searchQuery || 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTag && matchesSearch;
  });

  const currentCommit = commits.find(c => c.id === selectedCommitId) || commits[0];
  const currentFileDiff = currentCommit?.changedFiles[selectedFileIndex] || currentCommit?.changedFiles[0];
  const currentBlock = blocks.find(b => b.id === selectedBlockId) || blocks[0];

  const handleSimulateCommit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommitMsg.trim()) return;

    const newCommit: PlcCommit = {
      id: 'commit-' + Date.now(),
      hash: Math.random().toString(16).substring(2, 9),
      message: newCommitMsg,
      author: 'Chenjie Li <lichenjie@industrial.lab>',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      branch: activeBranch,
      changedFiles: [
        {
          filename: currentBlock.name + '.' + (currentBlock.language === 'SCL' ? 'scl' : 'db'),
          type: currentBlock.type as any,
          status: 'modified',
          additions: 6,
          deletions: 1,
          diffBefore: '// 原始代码段\n#q_RunStatus := #stat_State = 1;',
          diffAfter: `// 提交更新后代码\n#q_RunStatus := #stat_State = 1;\n${newCommitCodeChange}`
        }
      ]
    };

    onAddNewCommit(newCommit);
    setSelectedCommitId(newCommit.id);
    setSelectedFileIndex(0);
    setShowNewCommitModal(false);
    setNewCommitMsg('');
  };

  // Generate SCL code based on generator settings
  const generatedSclCode = `// Generated via TIA Openness Automation Tool v2.5
// Target: S7-1500 Optimized SCL Block
FUNCTION_BLOCK "${genBlockName}"
{ S7_Optimized_Access := 'TRUE' }
VERSION : 0.1
VAR_INPUT 
   i_CmdStart : Bool;
   i_CmdStop : Bool;
   i_EmergencyOk : Bool;
   i_SetpointVal : Real; // 速度或目标温度
   ${genIncludeModbus ? 'i_ModbusStatusWord : Word; // 现场仪表/变频器通讯字' : ''}
END_VAR
VAR_OUTPUT 
   q_RunActive : Bool;
   q_FaultAlarm : Bool;
   ${genIncludeDiag ? 'q_DiagStatusWord : DWord; // UDT 诊断字' : ''}
END_VAR
VAR 
   stat_StepIndex : Int;
   stat_ErrorCounter : DInt;
END_VAR

BEGIN
   // 1. 安全联锁检查
   IF NOT #i_EmergencyOk THEN
       #q_RunActive := FALSE;
       #q_FaultAlarm := TRUE;
       ${genIncludeDiag ? '#q_DiagStatusWord.%X0 := TRUE; // E-STOP ACTIVE' : ''}
       RETURN;
   END_IF;

   // 2. 自动化执行逻辑 (${genDeviceType.toUpperCase()})
   CASE #stat_StepIndex OF
       0: // 待机
           #q_FaultAlarm := FALSE;
           IF #i_CmdStart AND NOT #i_CmdStop THEN
               #q_RunActive := TRUE;
               #stat_StepIndex := 1;
           END_IF;
       1: // 运转
           IF #i_CmdStop THEN
               #q_RunActive := FALSE;
               #stat_StepIndex := 0;
           END_IF;
   END_CASE;
END_FUNCTION_BLOCK`;

  return (
    <div className="space-y-6">
      
      {/* Header Banner (Apple Studio Header) */}
      <div className="rounded-3xl bg-gradient-to-b from-[#1c1c1e] to-[#121214] border border-white/10 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#2997ff]/10 text-[#2997ff] border border-[#2997ff]/20">
              <Cpu className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              PLC 自动化编程 & Openness Git 版本库
            </h1>
          </div>
          <p className="text-xs text-[#86868b] max-w-2xl leading-relaxed">
            打破传统 PLC 二进制“黑盒孤岛”痛点，通过 Openness API 实现 SCL 代码自动生成与基于纯文本的 Git 在线 Diff 版本追踪
          </p>
        </div>

        {/* Sub-tab navigation (Apple Segmented Bar) */}
        <div className="flex items-center gap-1 bg-[#161617] p-1 rounded-full border border-white/10 shrink-0">
          <button
            id="subtab-git"
            onClick={() => setActiveSubTab('git')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSubTab === 'git'
                ? 'bg-[#2c2c2e] text-white shadow-sm border border-white/15'
                : 'text-[#86868b] hover:text-white'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5 text-[#2997ff]" />
            <span>Git 在线版控 & Diff</span>
          </button>

          <button
            id="subtab-articles"
            onClick={() => setActiveSubTab('articles')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSubTab === 'articles'
                ? 'bg-[#2c2c2e] text-white shadow-sm border border-white/15'
                : 'text-[#86868b] hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>学习笔记 & 标签 ({plcArticles.length})</span>
          </button>

          <button
            id="subtab-generator"
            onClick={() => setActiveSubTab('generator')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSubTab === 'generator'
                ? 'bg-[#2c2c2e] text-white shadow-sm border border-white/15'
                : 'text-[#86868b] hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5 text-[#30d158]" />
            <span>Openness SCL 生成器</span>
          </button>
        </div>
      </div>

      {/* Subtab 1: Git Version Management & Diff Viewer */}
      {activeSubTab === 'git' && (
        <div className="space-y-6">
          
          {/* Top Bar: Branch & Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-[#161617] rounded-2xl border border-white/10 shadow-md">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-[#f5f5f7] font-mono bg-[#1c1c1e] px-3.5 py-1.5 rounded-full border border-white/10">
                <GitBranch className="w-3.5 h-3.5 text-[#2997ff]" />
                <span className="text-[#86868b]">分支:</span>
                <select
                  value={activeBranch}
                  onChange={(e) => setActiveBranch(e.target.value)}
                  className="bg-transparent text-white focus:outline-none cursor-pointer font-sans text-xs"
                >
                  <option value="main" className="bg-[#1c1c1e] text-white">main (production)</option>
                  <option value="feature/pid-auto-tune" className="bg-[#1c1c1e] text-white">feature/pid-auto-tune</option>
                  <option value="hotfix/emergency-stop-diag" className="bg-[#1c1c1e] text-white">hotfix/emergency-stop-diag</option>
                </select>
              </div>

              <span className="text-xs text-[#86868b] hidden sm:inline">
                共 {commits.length} 个历史提交记录 • Openness 自动化同步
              </span>
            </div>

            <button
              id="simulate-commit-btn"
              onClick={() => setShowNewCommitModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-medium shadow-sm transition-all"
            >
              <GitCommit className="w-3.5 h-3.5" />
              <span>模拟提交新 PLC 变更 (Commit)</span>
            </button>
          </div>

          {/* Main Git Layout: Left Commit Timeline, Right Diff & Block Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Commit History List (5 cols) */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-[#86868b] font-medium uppercase tracking-wider px-1">
                <span>提交历史 (Commit History)</span>
                <span>Hash</span>
              </div>

              <div className="space-y-2.5">
                {commits.map((commit) => {
                  const isSelected = commit.id === selectedCommitId;
                  return (
                    <div
                      key={commit.id}
                      onClick={() => {
                        setSelectedCommitId(commit.id);
                        setSelectedFileIndex(0);
                      }}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all duration-150 ${
                        isSelected
                          ? 'bg-[#1c1c1e] border-[#2997ff]/60 text-white shadow-lg'
                          : 'bg-[#161617] border-white/5 text-[#d2d2d7] hover:bg-[#1c1c1e] hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                        <span className={`px-2.5 py-0.5 rounded-full font-medium ${
                          isSelected ? 'bg-[#0071e3] text-white' : 'bg-[#2c2c2e] text-[#2997ff]'
                        }`}>
                          {commit.hash}
                        </span>
                        <span className="text-[#6e6e73]">{commit.date}</span>
                      </div>

                      <h4 className="text-xs font-medium line-clamp-2 leading-relaxed mb-2 text-[#f5f5f7]">
                        {commit.message}
                      </h4>

                      <div className="flex items-center justify-between text-[10px] text-[#86868b] pt-2 border-t border-white/10">
                        <span>{commit.author.split('<')[0]}</span>
                        <span>{commit.changedFiles.length} 个文件变更</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* PLC Blocks Explorer */}
              <div className="p-5 rounded-2xl bg-[#161617] border border-white/10 space-y-3 mt-6 shadow-md">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <FileCode className="w-4 h-4 text-[#2997ff]" />
                    Openness 导出代码库文件
                  </h4>
                  <span className="text-[10px] text-[#86868b]">{blocks.length} 个源码块</span>
                </div>

                <div className="space-y-1.5">
                  {blocks.map((block) => (
                    <div
                      key={block.id}
                      onClick={() => setSelectedBlockId(block.id)}
                      className={`flex items-center justify-between p-2.5 rounded-xl text-xs cursor-pointer transition-colors ${
                        block.id === selectedBlockId
                          ? 'bg-[#2c2c2e] text-[#2997ff] font-medium border border-white/10'
                          : 'hover:bg-[#1c1c1e] text-[#d2d2d7]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#121214] text-[#86868b] border border-white/10">
                          {block.type}
                        </span>
                        <span>{block.name}</span>
                      </div>
                      <span className="text-[10px] text-[#6e6e73] font-mono">{block.size}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Interactive Diff & Code Inspector (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Commit Details Header */}
              {currentCommit && (
                <div className="p-5 rounded-2xl bg-[#161617] border border-white/10 space-y-3 shadow-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GitCommit className="w-4 h-4 text-[#2997ff]" />
                      <span className="text-xs font-mono font-medium text-white">{currentCommit.hash}</span>
                      <span className="text-xs text-[#86868b]">({currentCommit.branch})</span>
                    </div>
                    <span className="text-xs text-[#6e6e73]">{currentCommit.date}</span>
                  </div>

                  <p className="text-sm font-semibold text-white">
                    {currentCommit.message}
                  </p>

                  {/* Changed Files Tab Pills */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                    {currentCommit.changedFiles.map((file, idx) => (
                      <button
                        key={file.filename}
                        onClick={() => setSelectedFileIndex(idx)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all ${
                          selectedFileIndex === idx
                            ? 'bg-[#2c2c2e] text-[#2997ff] border border-white/15'
                            : 'bg-[#1c1c1e] text-[#86868b] hover:text-white'
                        }`}
                      >
                        <span>{file.filename}</span>
                        <span className="text-[10px] text-[#30d158]">+{file.additions}</span>
                        <span className="text-[10px] text-[#ff453a]">-{file.deletions}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Code Diff Display Card */}
              {currentFileDiff && (
                <div className="rounded-2xl bg-[#0e0e10] border border-white/10 overflow-hidden shadow-2xl">
                  
                  <div className="flex items-center justify-between px-4 py-3 bg-[#161617] border-b border-white/10 text-xs">
                    <div className="flex items-center gap-2 text-[#d2d2d7] font-mono">
                      <FileCode className="w-4 h-4 text-[#2997ff]" />
                      <span>{currentFileDiff.filename} (Openness Diff 审查)</span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px]">
                      <span className="text-[#30d158] font-mono">+{currentFileDiff.additions} 行</span>
                      <span className="text-[#ff453a] font-mono">-{currentFileDiff.deletions} 行</span>
                    </div>
                  </div>

                  {/* Diff Content Box */}
                  <div className="p-4 font-mono text-xs space-y-3 overflow-x-auto">
                    
                    {currentFileDiff.diffBefore && (
                      <div className="space-y-1">
                        <div className="text-[11px] text-[#ff453a] font-semibold flex items-center gap-1">
                          <span>--- 变动前代码 (Baseline)</span>
                        </div>
                        <div className="p-3 rounded-xl bg-[#ff453a]/10 border border-[#ff453a]/20 text-[#ff9f96] whitespace-pre leading-relaxed">
                          {currentFileDiff.diffBefore}
                        </div>
                      </div>
                    )}

                    <div className="space-y-1">
                      <div className="text-[11px] text-[#30d158] font-semibold flex items-center gap-1">
                        <span>+++ 变动后代码 (Current Commit)</span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#30d158]/10 border border-[#30d158]/20 text-[#a3f7be] whitespace-pre leading-relaxed">
                        {currentFileDiff.diffAfter}
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* Current Block Full SCL Preview */}
              <div className="rounded-2xl bg-[#161617] border border-white/10 p-5 space-y-2.5 shadow-md">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-[#2997ff]" />
                    <span className="font-semibold text-white">
                      当前选定功能块源码: {currentBlock.name} ({currentBlock.language})
                    </span>
                  </div>
                  <span className="text-[#86868b] font-mono text-[11px]">最后修改: {currentBlock.lastModified}</span>
                </div>
                <pre className="p-4 rounded-xl bg-[#0e0e10] text-[#64d2ff] font-mono text-xs overflow-x-auto max-h-56 leading-relaxed border border-white/10">
                  {currentBlock.content}
                </pre>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* Subtab 2: Articles with Tag Filter */}
      {activeSubTab === 'articles' && (
        <div className="space-y-6">
          
          {/* Filter Bar: Tags & Search */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#161617] border border-white/10 shadow-md">
            
            {/* Tag Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-[#86868b] font-medium mr-1 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-[#2997ff]" />
                标签检索:
              </span>
              <button
                onClick={() => setSelectedTag('ALL')}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                  selectedTag === 'ALL'
                    ? 'bg-[#0071e3] text-white font-medium shadow-sm'
                    : 'bg-[#1c1c1e] text-[#86868b] hover:bg-[#2c2c2e] hover:text-white'
                }`}
              >
                全部 ({plcArticles.length})
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                    selectedTag === tag
                      ? 'bg-[#0071e3] text-white font-medium shadow-sm'
                      : 'bg-[#1c1c1e] text-[#86868b] hover:bg-[#2c2c2e] hover:text-white'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-60">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#86868b]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索 PLC / Openness..."
                  className="w-full pl-8 pr-3 py-1.5 bg-[#1c1c1e] text-xs text-white rounded-full border border-white/10 focus:outline-none focus:border-[#2997ff]"
                />
              </div>

              <button
                onClick={onOpenNewArticle}
                className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-medium whitespace-nowrap shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>撰写</span>
              </button>
            </div>

          </div>

          {/* Article Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => onOpenArticle(art)}
                className="group p-6 rounded-2xl bg-[#161617] border border-white/10 hover:border-[#2997ff]/50 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#2c2c2e] text-[#2997ff] border border-white/10 font-medium">
                      Openness 实战
                    </span>
                    <span className="text-xs text-[#86868b]">{art.date} • {art.readTime}</span>
                  </div>

                  <h3 className="text-base font-semibold text-white group-hover:text-[#2997ff] transition-colors">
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
                  <span className="text-[#2997ff] font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>阅读全文</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Subtab 3: SCL & SimaticML Openness Generator */}
      {activeSubTab === 'generator' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Generator Configuration (5 cols) */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#161617] border border-white/10 space-y-4 shadow-lg">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#2997ff]" />
                <h3 className="text-sm font-semibold text-white">
                  Openness SCL / XML 模板生成器
                </h3>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#d2d2d7] mb-1.5">
                    设备功能块类型
                  </label>
                  <select
                    value={genDeviceType}
                    onChange={(e) => setGenDeviceType(e.target.value as any)}
                    className="w-full px-3.5 py-2 bg-[#1c1c1e] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#2997ff]"
                  >
                    <option value="motor">变频电机驱动控制 (Motor Drive FB)</option>
                    <option value="heater">反应釜加热温控 PID (Heater PID FB)</option>
                    <option value="cylinder">气缸动作与传感器到位 (Cylinder Valve FB)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d2d2d7] mb-1.5">
                    功能块名称 (FB Name)
                  </label>
                  <input
                    type="text"
                    value={genBlockName}
                    onChange={(e) => setGenBlockName(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#1c1c1e] border border-white/10 rounded-xl text-xs text-white font-mono focus:outline-none focus:border-[#2997ff]"
                  />
                </div>

                <div className="space-y-2 pt-2 border-t border-white/10">
                  <label className="flex items-center gap-2 text-xs text-[#d2d2d7] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={genIncludeDiag}
                      onChange={(e) => setGenIncludeDiag(e.target.checked)}
                      className="rounded bg-[#1c1c1e] border-white/20 text-[#0071e3] focus:ring-[#0071e3]"
                    />
                    <span>自动注入 UDT 诊断故障字接口</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs text-[#d2d2d7] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={genIncludeModbus}
                      onChange={(e) => setGenIncludeModbus(e.target.checked)}
                      className="rounded bg-[#1c1c1e] border-white/20 text-[#0071e3] focus:ring-[#0071e3]"
                    />
                    <span>生成 Modbus/Profinet 状态字解析逻辑</span>
                  </label>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#2997ff]/10 border border-[#2997ff]/20 text-[11px] text-[#64d2ff] leading-relaxed">
                💡 <strong>Openness 导入指引</strong>：复制生成后的代码保存为 <code>{genBlockName}.scl</code>，在 C# 客户端调用 <code>PlcSoftware.BlockGroup.Blocks.Import(...)</code> 即可实现零摩擦全自动注入！
              </div>
            </div>

            {/* Right: Generated Output (7 cols) */}
            <div className="lg:col-span-7 rounded-2xl bg-[#0e0e10] border border-white/10 overflow-hidden flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between px-4 py-3 bg-[#161617] border-b border-white/10 text-xs">
                  <div className="flex items-center gap-2 text-[#d2d2d7] font-mono">
                    <FileCode className="w-4 h-4 text-[#2997ff]" />
                    <span>{genBlockName}.scl (生成的标准 SCL)</span>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedSclCode);
                      setCopiedGenCode(true);
                      setTimeout(() => setCopiedGenCode(false), 2000);
                    }}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-medium transition-colors"
                  >
                    {copiedGenCode ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>复制代码</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="p-5 text-xs font-mono text-[#64d2ff] overflow-x-auto max-h-[420px] leading-relaxed">
                  {generatedSclCode}
                </pre>
              </div>

              <div className="p-3.5 bg-[#161617] border-t border-white/10 text-xs text-[#86868b] flex items-center justify-between">
                <span>符合 IEC 61131-3 & Siemens TIA Portal v16-v19 标准</span>
                <span className="text-[#30d158] font-mono">100% 语法合规</span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Modal: Simulate New Commit */}
      {showNewCommitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#1c1c1e] border border-white/15 rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-2xl text-[#f5f5f7]">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <GitCommit className="w-5 h-5 text-[#2997ff]" />
                <h3 className="text-sm font-semibold text-white">
                  模拟提交 PLC SCL 变更到 Git 仓库
                </h3>
              </div>
              <button
                onClick={() => setShowNewCommitModal(false)}
                className="text-[#86868b] hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSimulateCommit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#d2d2d7] mb-1">
                  Commit 提交说明 (Message) *
                </label>
                <input
                  type="text"
                  required
                  value={newCommitMsg}
                  onChange={(e) => setNewCommitMsg(e.target.value)}
                  placeholder="例如：feat(safety): 增加急停诊断状态字与传感器防抖"
                  className="w-full px-3 py-2 bg-[#121214] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#2997ff]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#d2d2d7] mb-1">
                  变动目标文件
                </label>
                <input
                  type="text"
                  disabled
                  value={`${currentBlock.name}.scl (当前选定块)`}
                  className="w-full px-3 py-2 bg-[#121214] border border-white/10 rounded-xl text-xs text-[#86868b] font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#d2d2d7] mb-1">
                  新增 / 修改的代码行 (SCL Diff)
                </label>
                <textarea
                  rows={3}
                  value={newCommitCodeChange}
                  onChange={(e) => setNewCommitCodeChange(e.target.value)}
                  className="w-full px-3 py-2 bg-[#121214] border border-white/10 rounded-xl text-xs text-[#64d2ff] font-mono focus:outline-none focus:border-[#2997ff]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowNewCommitModal(false)}
                  className="px-4 py-2 rounded-full bg-[#2c2c2e] text-[#d2d2d7] text-xs font-medium"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-medium shadow-md"
                >
                  确认 Commit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

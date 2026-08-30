import React, { useState, useMemo } from 'react';
import { 
  Bookmark, 
  Search, 
  ExternalLink, 
  Plus, 
  Tag, 
  Cpu, 
  Layers, 
  Radio, 
  Network, 
  Eye, 
  Sparkles, 
  FileText, 
  HelpCircle, 
  Zap, 
  ShieldCheck, 
  Trash2,
  Globe,
  Compass,
  ArrowUpRight
} from 'lucide-react';
import { NavBookmark, AppLanguage } from '../types';

interface NavigationDirectoryProps {
  bookmarks: NavBookmark[];
  onAddBookmark: (b: NavBookmark) => void;
  onDeleteBookmark: (id: string) => void;
  lang: AppLanguage;
}

export const NavigationDirectory: React.FC<NavigationDirectoryProps> = ({
  bookmarks,
  onAddBookmark,
  onDeleteBookmark,
  lang
}) => {
  const isZh = lang === 'zh';

  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // Form State
  const [name, setName] = useState<string>('');
  const [url, setUrl] = useState<string>('');
  const [category, setCategory] = useState<NavBookmark['category']>('plc_automation');
  const [description, setDescription] = useState<string>('');
  const [tagsStr, setTagsStr] = useState<string>('');

  const categories = [
    { id: 'all', label: isZh ? '全部导航' : 'All Sites', icon: Compass },
    { id: 'plc_automation', label: isZh ? 'PLC 与自动化厂商' : 'PLC & Automation', icon: Cpu },
    { id: 'protocols_opensource', label: isZh ? '通信协议与开源工具' : 'Protocols & Tools', icon: Network },
    { id: 'embedded_eda', label: isZh ? '嵌入式与硬件 EDA' : 'Embedded & EDA', icon: Radio },
    { id: 'iiot_database', label: isZh ? '工业时序与物联网' : 'IIoT & Time-Series', icon: Layers },
    { id: 'ai_vision', label: isZh ? '工业 AI 与机器视觉' : 'Industrial AI & Vision', icon: Eye },
    { id: 'standards_community', label: isZh ? '标准规范与社区' : 'Standards & Community', icon: FileText }
  ];

  const filteredBookmarks = useMemo(() => {
    return bookmarks.filter((b) => {
      const matchCat = selectedCat === 'all' || b.category === selectedCat;
      const matchSearch = !searchQuery.trim() ||
        b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchCat && matchSearch;
    });
  }, [bookmarks, selectedCat, searchQuery]);

  const handleSave = () => {
    if (!name.trim() || !url.trim()) return;

    const newBookmark: NavBookmark = {
      id: `nav-${Date.now()}`,
      name: name.trim(),
      nameEn: name.trim(),
      category,
      url: url.trim().startsWith('http') ? url.trim() : `https://${url.trim()}`,
      description: description.trim() || '常用工控与研发参考站点',
      descriptionEn: description.trim() || 'Industrial development resource',
      iconType: 'Globe',
      tags: tagsStr.split(/[,，\s]+/).filter(Boolean),
      isPopular: false
    };

    onAddBookmark(newBookmark);
    setIsAddModalOpen(false);
    setName('');
    setUrl('');
    setDescription('');
    setTagsStr('');
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'plc_automation': return Cpu;
      case 'protocols_opensource': return Network;
      case 'embedded_eda': return Radio;
      case 'iiot_database': return Layers;
      case 'ai_vision': return Eye;
      default: return Globe;
    }
  };

  return (
    <div className="space-y-8 text-zinc-900 dark:text-zinc-100 transition-colors">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-zinc-100/70 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <Bookmark className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {isZh ? '工控与研发导航' : 'Engineering Navigation'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            {isZh ? '常用在线工具与研发资源' : 'Online Tools & Engineering Resources'}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {isZh 
              ? '这里聚合可直接访问的在线工具、官方文档、标准规范与工程研发资源；资料页会保留其参考性质，不会被统称为交互工具。'
              : 'An index of web tools, official documentation, standards, and engineering resources; reference pages remain clearly identified rather than being presented as interactive tools.'}
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 text-xs font-medium shadow-sm transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{isZh ? '添加自定义网址' : 'Add Custom Link'}</span>
        </button>
      </div>

      {/* Category Pills & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        
        {/* Categories Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors select-none ${
                  isSelected
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isZh ? '搜索网站名称、关键词...' : 'Search bookmarks...'}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-1 focus:ring-zinc-400 text-zinc-900 dark:text-zinc-100"
          />
        </div>

      </div>

      {/* Bookmark Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBookmarks.map((b) => {
          const Icon = getCategoryIcon(b.category);
          return (
            <div
              key={b.id}
              className="p-5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200 hover:-translate-y-0.5 space-y-3 shadow-xs flex flex-col justify-between group"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 group-hover:text-blue-500 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {b.isPopular && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                        {isZh ? '常用推荐' : 'Recommended'}
                      </span>
                    )}
                    <button
                      onClick={() => onDeleteBookmark(b.id)}
                      className="text-zinc-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                      title={isZh ? '删除网址' : 'Delete link'}
                      aria-label={isZh ? '删除网址' : 'Delete link'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center gap-1">
                    <span>{isZh ? b.name : b.nameEn}</span>
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed mt-1">
                    {isZh ? b.description : b.descriptionEn}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1">
                  {b.tags.slice(0, 3).map((t) => (
                    <span key={t} className="text-[10px] font-mono text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">
                      #{t}
                    </span>
                  ))}
                </div>

                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline shrink-0"
                >
                  <span>{isZh ? '直达网站' : 'Visit site'}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

            </div>
          );
        })}
      </div>

      {/* Add Custom Bookmark Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl p-6 space-y-4">
            
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-emerald-500" />
                <span>添加常用工控网站</span>
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-xs text-zinc-400 hover:text-zinc-600"
              >
                关闭
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                  网站名称 *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="例如：西门子下载中心"
                  className="w-full px-3 py-1.5 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                  网站 URL 网址 *
                </label>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-1.5 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                  分类归属
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-1.5 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100"
                >
                  <option value="plc_automation">PLC 与自动化厂商</option>
                  <option value="protocols_opensource">通信协议与开源工具</option>
                  <option value="embedded_eda">嵌入式与硬件 EDA</option>
                  <option value="iiot_database">工业时序与物联网</option>
                  <option value="ai_vision">工业 AI 与机器视觉</option>
                  <option value="standards_community">标准规范与社区</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                  简介与主要用途
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="简述该网站的主要手册或功能..."
                  className="w-full px-3 py-1.5 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                  标签 (以空格分隔)
                </label>
                <input
                  type="text"
                  value={tagsStr}
                  onChange={(e) => setTagsStr(e.target.value)}
                  placeholder="手册 固件 西门子"
                  className="w-full px-3 py-1.5 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="px-3.5 py-1.5 text-xs text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                disabled={!name.trim() || !url.trim()}
                className="px-3.5 py-1.5 text-xs font-medium text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 rounded-lg disabled:opacity-50"
              >
                确认添加
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

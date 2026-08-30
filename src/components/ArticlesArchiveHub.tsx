import React, { useState, useMemo } from 'react';
import { 
  FileText, 
  Search, 
  Plus, 
  Filter, 
  Calendar, 
  Clock, 
  Tag, 
  User, 
  Code2, 
  Star, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  ChevronRight,
  SlidersHorizontal,
  Compass,
  ArrowUpRight,
  BarChart3,
  LayoutGrid
} from 'lucide-react';
import { Article, ModuleCategory, AppLanguage, UserRole } from '../types';
import { WorkshopAnalyticsDashboard } from './WorkshopAnalyticsDashboard';

interface ArticlesArchiveHubProps {
  articles: Article[];
  onOpenArticle: (article: Article) => void;
  onOpenNewArticle: () => void;
  onNavigateTab: (tab: ModuleCategory) => void;
  lang: AppLanguage;
  userRole: UserRole;
  isAdmin?: boolean;
}

export const ArticlesArchiveHub: React.FC<ArticlesArchiveHubProps> = ({
  articles,
  onOpenArticle,
  onOpenNewArticle,
  onNavigateTab,
  lang,
  userRole,
  isAdmin = false
}) => {
  const isZh = lang === 'zh';
  const [viewMode, setViewMode] = useState<'grid' | 'dashboard'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [valueFilter, setValueFilter] = useState<'all' | 'visual' | 'efficiency' | 'management' | 'starred'>('all');

  const categories: { id: string; labelZh: string; labelEn: string }[] = [
    { id: 'all', labelZh: '全部开发日记', labelEn: "All Dev Journal Entries" },
    { id: 'edge_ai', labelZh: '⚡ 边缘计算 (ST/NXP/ESP32)', labelEn: '⚡ Edge Computing' },
    { id: 'productivity_ai', labelZh: '✨ 办公与日常 AI 提效', labelEn: '✨ Office AI' },
    { id: 'plc', labelZh: '⚙️ PLC & Openness 自动化', labelEn: '⚙️ PLC Openness' },
    { id: 'scada', labelZh: '🔄 SCADA 实时链路', labelEn: '🔄 SCADA Pipeline' },
    { id: 'digital_twin', labelZh: '🧊 数字孪生与虚拟调试', labelEn: '🧊 Digital Twin' },
    { id: 'erp_cloud', labelZh: '🏢 ERP 业务协同', labelEn: '🏢 ERP Operations' },
    { id: 'mes', labelZh: '🏭 MES 制造执行', labelEn: '🏭 MES & MOM' },
    { id: 'embedded', labelZh: '🔌 自研硬件与隔离', labelEn: '🔌 Embedded HW' }
  ];

  const filteredArticles = useMemo(() => {
    return articles.filter(art => {
      // Category match
      if (selectedCategory !== 'all' && art.category !== selectedCategory) {
        return false;
      }
      // Value / Star filter
      if (valueFilter === 'starred' && !art.starred) {
        return false;
      }
      if (valueFilter === 'visual' && !art.valueOutcomes?.visualAesthetic) {
        return false;
      }
      if (valueFilter === 'efficiency' && !art.valueOutcomes?.efficiencyGain) {
        return false;
      }
      if (valueFilter === 'management' && !art.valueOutcomes?.managementRigor) {
        return false;
      }

      // Search match
      const q = searchQuery.toLowerCase().trim();
      if (!q) return true;

      const title = (art.title + (art.titleEn || '')).toLowerCase();
      const summary = (art.summary + (art.summaryEn || '')).toLowerCase();
      const tags = (art.tags.join(' ') + (art.tagsEn?.join(' ') || '')).toLowerCase();
      const content = (art.content + (art.contentEn || '')).toLowerCase();

      return title.includes(q) || summary.includes(q) || tags.includes(q) || content.includes(q);
    });
  }, [articles, selectedCategory, valueFilter, searchQuery]);

  return (
    <div className="space-y-8 text-zinc-900 dark:text-zinc-100 transition-colors">
      
      {/* Header Banner */}
      <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-zinc-50 via-blue-50/30 to-white dark:from-zinc-900 dark:via-zinc-850 dark:to-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            <FileText className="w-3.5 h-3.5 text-blue-500" />
            <span>{isZh ? 'LEE的开发日记 // 工程知识沉淀' : "Lee's Dev Journal // Engineering Notes"}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {isZh ? 'LEE的开发日记' : "Lee's Dev Journal"}
          </h1>

          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {isZh 
              ? '按主题整理 SCL 自动生成源码、硬件电路拓扑、ISA-95 实施案例与虚拟调试机理。每篇开发记录均保留可复用的工程上下文。'
              : 'A focused journal of SCL generation, hardware topology, ISA-95 implementation, and virtual commissioning notes with their engineering context.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          {/* View Mode Toggle: Grid vs Dashboard */}
          <div className="flex items-center p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 text-xs">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-2xs font-semibold'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{isZh ? '开发记录' : 'Journal'}</span>
            </button>
            <button
              onClick={() => setViewMode('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                viewMode === 'dashboard'
                  ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-400 shadow-2xs font-semibold'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 text-blue-500" />
              <span>{isZh ? '热度与图谱仪表盘' : 'Analytics'}</span>
            </button>
          </div>

          {isAdmin && (
            <button
              onClick={onOpenNewArticle}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isZh ? '撰写新技术记录' : 'Write New Record'}</span>
            </button>
          )}
        </div>
      </section>

      {/* Conditional: Analytics Dashboard vs Grid Records */}
      {viewMode === 'dashboard' ? (
        <section className="space-y-6">
          <WorkshopAnalyticsDashboard
            articles={articles}
            onOpenArticle={onOpenArticle}
            onNavigateTab={onNavigateTab}
            lang={lang}
            userRole={userRole}
          />
        </section>
      ) : (
        <>
          {/* Filter and Search Controls */}
          <section className="space-y-4">
        
        {/* Top Controls: Search and Value Dimension Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          
          {/* Domain Category Pills */}
          <div className="min-w-0 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count = cat.id === 'all' 
                ? articles.length 
                : articles.filter(a => a.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  <span>{isZh ? cat.labelZh : cat.labelEn}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-white/20 text-white dark:text-zinc-900' : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-500'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full min-w-0 lg:w-72">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isZh ? '按关键词、SCL代码、标签检索...' : 'Search records by keyword, tag...'}
              className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Secondary Dimension Filters: Triad Value Focus */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-sm">
          <span className="text-zinc-500 dark:text-zinc-400 font-medium flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>{isZh ? '价值赋能筛选：' : 'Value Dimension:'}</span>
          </span>

          <button
            onClick={() => setValueFilter('all')}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              valueFilter === 'all'
                ? 'bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900 font-semibold shadow-2xs'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
            }`}
          >
            {isZh ? '全部视角' : 'All Dimensions'}
          </button>

          <button
            onClick={() => setValueFilter('visual')}
            className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
              valueFilter === 'visual'
                ? 'bg-purple-600 text-white font-semibold shadow-2xs'
                : 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>{isZh ? '🎨 视觉美化呈现' : '🎨 Visual UI'}</span>
          </button>

          <button
            onClick={() => setValueFilter('efficiency')}
            className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
              valueFilter === 'efficiency'
                ? 'bg-amber-600 text-white font-semibold shadow-2xs'
                : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60'
            }`}
          >
            <Zap className="w-3 h-3" />
            <span>{isZh ? '⚡ 效率吞吐提升' : '⚡ Efficiency Gain'}</span>
          </button>

          <button
            onClick={() => setValueFilter('management')}
            className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
              valueFilter === 'management'
                ? 'bg-emerald-600 text-white font-semibold shadow-2xs'
                : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>{isZh ? '📋 管理标准规范' : '📋 Governance'}</span>
          </button>

          <button
            onClick={() => setValueFilter('starred')}
            className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
              valueFilter === 'starred'
                ? 'bg-rose-600 text-white font-semibold shadow-2xs'
                : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60'
            }`}
          >
            <Star className="w-3 h-3 fill-current" />
            <span>{isZh ? '⭐️ 核心精选' : '⭐️ Starred'}</span>
          </button>
        </div>

      </section>

      {/* Article Grid */}
      <section>
        {filteredArticles.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-dashed border-zinc-200 dark:border-zinc-800 space-y-3">
            <FileText className="w-10 h-10 mx-auto text-zinc-400" />
            <div className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              {isZh ? '未找到符合条件的工程记录' : 'No engineering records found'}
            </div>
            <p className="text-sm text-zinc-500">
              {isZh ? '请尝试切换分类标签、清除检索词或点击右上角撰写新记录。' : 'Try clearing filters or click Write New Record above.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredArticles.map((art) => {
              const articleTitle = isZh ? art.title : (art.titleEn || art.title);
              const articleSummary = isZh ? art.summary : (art.summaryEn || art.summary);
              const articleTags = isZh ? art.tags : (art.tagsEn || art.tags);
              const articleReadTime = isZh ? art.readTime : (art.readTimeEn || art.readTime);
              const articleAuthor = isZh ? art.author : (art.authorEn || art.author);

              return (
                <div
                  key={art.id}
                  onClick={() => onOpenArticle(art)}
                  className="min-w-0 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 hover:border-blue-400/90 dark:hover:border-blue-500/80 shadow-2xs hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/15 hover:-translate-y-1.5 hover:ring-1 hover:ring-blue-400/30 transition-all duration-300 cursor-pointer space-y-5 group flex flex-col justify-between"
                >
                  {/* Stable cover frame; failed or missing assets fall back without a broken image. */}
                  <div className="-mx-6 -mt-6 aspect-video overflow-hidden rounded-t-3xl bg-zinc-100 dark:bg-zinc-800">
                    {art.cover && (
                      <img
                        src={art.cover.src}
                        alt={isZh ? art.cover.altZh : art.cover.altEn}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        onError={(event) => {
                          event.currentTarget.classList.add('hidden');
                          event.currentTarget.nextElementSibling?.classList.remove('hidden');
                        }}
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className={`${art.cover ? 'hidden ' : ''}flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-200 via-zinc-100 to-blue-100 dark:from-zinc-800 dark:via-zinc-900 dark:to-blue-950/60`}
                    >
                      <div className="h-16 w-24 rounded-xl border border-white/70 bg-white/40 shadow-inner dark:border-zinc-700 dark:bg-zinc-800/70" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    
                    {/* Header meta */}
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-medium px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 text-[11px]">
                          {art.category.toUpperCase()}
                        </span>
                        {art.starred && (
                          <span className="flex items-center gap-1 text-amber-500 text-[11px] font-medium">
                            <Star className="w-3.5 h-3.5 fill-current" />
                            <span>{isZh ? '精选' : 'Featured'}</span>
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-zinc-400 font-mono text-[11px]">
                        <span>{articleReadTime}</span>
                        <span>•</span>
                        <span>{art.date}</span>
                      </div>
                    </div>

                    {/* Title and summary */}
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                        {articleTitle}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed mt-2 font-sans">
                        {articleSummary}
                      </p>
                    </div>

                    {/* Value Realization Triad Pill Highlights */}
                    {art.valueOutcomes && (
                      <div className="grid grid-cols-3 gap-1.5 pt-2 text-[10px]">
                        {art.valueOutcomes.visualAesthetic && (
                          <div className="p-1.5 rounded-lg bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-900/40 line-clamp-1 truncate" title={art.valueOutcomes.visualAesthetic}>
                            🎨 {isZh ? '视觉呈现美观' : 'Visual Aesthetics'}
                          </div>
                        )}
                        {art.valueOutcomes.efficiencyGain && (
                          <div className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 border border-amber-100 dark:border-amber-900/40 line-clamp-1 truncate" title={art.valueOutcomes.efficiencyGain}>
                            ⚡ {isZh ? '效率飞跃提升' : 'Efficiency Gain'}
                          </div>
                        )}
                        {art.valueOutcomes.managementRigor && (
                          <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-900/40 line-clamp-1 truncate" title={art.valueOutcomes.managementRigor}>
                            📋 {isZh ? '管理标准规范' : 'Governance'}
                          </div>
                        )}
                      </div>
                    )}

                  </div>

                  {/* Footer tags & read more */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                    <div className="flex flex-wrap gap-1">
                      {articleTags.slice(0, 4).map((t) => (
                        <span key={t} className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                          #{t}
                        </span>
                      ))}
                      {articleTags.length > 4 && (
                        <span className="text-[10px] font-mono text-zinc-400">+{articleTags.length - 4}</span>
                      )}
                    </div>

                    <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold group-hover:underline flex items-center gap-1">
                      <span>{isZh ? '阅读技术全案' : 'Read Full Record'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </section>
      </>
      )}

    </div>
  );
};

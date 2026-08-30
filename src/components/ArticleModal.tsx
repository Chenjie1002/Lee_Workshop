import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  Code2, 
  Copy, 
  Check, 
  Star, 
  Edit3, 
  Trash2,
  Share2,
  BookOpen,
  ListTree,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  Eye,
  Type,
  Maximize2,
  Minimize2,
  Sparkles,
  ArrowUp,
  Download,
  ShieldCheck,
  Zap,
  Palette,
  CheckCircle2,
  Gauge,
  FileText,
  Info
} from 'lucide-react';
import { Article, ModuleCategory, AppLanguage } from '../types';
import { MarkdownRenderer, HeadingItem } from './MarkdownRenderer';
import { calculateReadingTime, calculateRemainingReadingTime } from '../utils/readingTime';

export type ArticlePresentation = 'modal' | 'page';

interface ArticleModalProps {
  article: Article | null;
  isOpen: boolean;
  isEditing: boolean;
  presentation?: ArticlePresentation;
  returnLabel?: string;
  lang?: AppLanguage;
  isAdmin?: boolean;
  onClose: () => void;
  onSave: (article: Article) => void;
  onDelete?: (id: string) => void;
}

const getIsMobileViewport = () =>
  typeof window !== 'undefined' && !window.matchMedia('(min-width: 768px)').matches;

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  isOpen,
  isEditing: initialIsEditing,
  presentation = 'modal',
  returnLabel,
  lang = 'zh',
  isAdmin = false,
  onClose,
  onSave,
  onDelete
}) => {
  const isZh = lang === 'zh';
  const isPagePresentation = presentation === 'page';
  const [isEditing, setIsEditing] = useState(initialIsEditing);
  const [copiedShare, setCopiedShare] = useState(false);
  const [copiedExport, setCopiedExport] = useState(false);
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() => getIsMobileViewport());
  const [showTocSidebar, setShowTocSidebar] = useState(() => !getIsMobileViewport());
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [activeHeadingId, setActiveHeadingId] = useState<string>('');
  const [coverLoadFailed, setCoverLoadFailed] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [previewTab, setPreviewTab] = useState<'edit' | 'preview'>('edit');
  const [tocFilter, setTocFilter] = useState('');
  const [showReadingStats, setShowReadingStats] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<Partial<Article>>({
    title: '',
    titleEn: '',
    category: 'plc',
    tags: [],
    tagsEn: [],
    summary: '',
    summaryEn: '',
    content: '',
    contentEn: '',
    readTime: '5 min',
    readTimeEn: '5 min read',
    author: '工业4.0架构师',
    authorEn: 'Indu4 Architect',
    starred: false,
    ...article
  });
  const [tagInput, setTagInput] = useState('');

  // Sync state when article or open status changes
  useEffect(() => {
    if (article) {
      setFormData(article);
      setIsEditing(initialIsEditing);
      setCoverLoadFailed(false);
    } else {
      setFormData({
        id: 'art-' + Date.now(),
        title: '',
        titleEn: '',
        category: 'plc',
        tags: ['OpennessAPI', 'SCL', '工业4.0'],
        tagsEn: ['OpennessAPI', 'SCL', 'Industry4.0'],
        summary: '',
        summaryEn: '',
        content: `### 1. 技术背景与应用痛点\n在工业智能化转型中...\n\n### 2. 数学机理与核心模型\n以生产效能综合评估指标 OEE 为例：\n$$\\text{OEE} = \\text{Availability} \\times \\text{Performance} \\times \\text{Quality}$$\n\n### 3. 核心 SCL 算法实现\n\`\`\`scl\nFUNCTION_BLOCK "FB_ProcessFilter"\nVAR_INPUT\n    i_RawSensorVal : Real;\n    i_FilterAlpha  : Real := 0.15;\nEND_VAR\nVAR_OUTPUT\n    q_FilteredVal  : Real;\nEND_VAR\nBEGIN\n    // 一阶滞后滤波算法\n    q_FilteredVal := (i_FilterAlpha * i_RawSensorVal) + ((1.0 - i_FilterAlpha) * q_FilteredVal);\nEND_FUNCTION_BLOCK\n\`\`\`\n\n### 4. 实施成效与三维收益\n- 缩短现场调试周期 60%\n- 建立统一代码审查规范`,
        contentEn: '',
        date: new Date().toISOString().split('T')[0],
        readTime: '6 min',
        readTimeEn: '6 min read',
        author: '工业4.0架构师',
        authorEn: 'Indu4 Architect',
        starred: false
      });
      setIsEditing(true);
    }
  }, [article, initialIsEditing, isOpen]);

  // Keep the reader's TOC mode aligned with the viewport and reset it for every reading-mode open.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const syncViewport = () => {
      const isMobile = !mediaQuery.matches;
      setIsMobileViewport(isMobile);

      if (isOpen && !isEditing && article) {
        setShowTocSidebar(!isMobile);
        setTocFilter('');
      }
    };

    syncViewport();
    mediaQuery.addEventListener('change', syncViewport);
    return () => mediaQuery.removeEventListener('change', syncViewport);
  }, [article, isEditing, isOpen]);

  // Reading mode owns keyboard dismissal; editing mode deliberately has no
  // Escape listener so a draft cannot be discarded accidentally.
  useEffect(() => {
    if (!isOpen || isEditing || isPagePresentation) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isEditing, isPagePresentation, onClose]);

  // ScrollSpy & Progress listener
  useEffect(() => {
    if (isEditing || typeof window === 'undefined') return;

    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      let progress = 0;

      if (isPagePresentation) {
        const readerRect = container.getBoundingClientRect();
        const readerTop = readerRect.top + window.scrollY;
        const readerScrollDistance = Math.max(0, readerRect.height - window.innerHeight);
        progress = readerScrollDistance > 0
          ? Math.min(100, Math.max(0, Math.round(((window.scrollY - readerTop) / readerScrollDistance) * 100)))
          : 0;
      } else {
        const { scrollTop, scrollHeight, clientHeight } = container;
        const totalScroll = scrollHeight - clientHeight;
        progress = totalScroll > 0 ? Math.min(100, Math.round((scrollTop / totalScroll) * 100)) : 0;
      }
      setScrollProgress(progress);

      // Detect active heading
      if (headings.length > 0) {
        const headingElements = headings
          .map(h => document.getElementById(h.id))
          .filter(Boolean) as HTMLElement[];

        const containerTop = container.getBoundingClientRect().top;
        let currentActive = headings[0].id;

        for (const el of headingElements) {
          const rect = el.getBoundingClientRect();
          if (isPagePresentation ? rect.top <= 160 : rect.top - containerTop <= 120) {
            currentActive = el.id;
          } else {
            break;
          }
        }
        setActiveHeadingId(currentActive);
      }
    };

    if (isPagePresentation) {
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleScroll);
      handleScroll();
      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleScroll);
      };
    }

    container.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => container.removeEventListener('scroll', handleScroll);
  }, [headings, isEditing, isPagePresentation]);

  const handleScrollToHeading = (headingId: string) => {
    const target = document.getElementById(headingId);
    const container = scrollContainerRef.current;
    if (target && isPagePresentation) {
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      setActiveHeadingId(headingId);
      return;
    }

    if (target && container) {
      const mobileToc = isMobileViewport
        ? document.getElementById('article-detail-toc-mobile')
        : null;

      if (mobileToc) {
        const targetRect = target.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        const collapsedTargetTop = container.scrollTop
          + targetRect.top
          - containerRect.top
          - mobileToc.getBoundingClientRect().height;

        container.scrollTo({
          top: Math.max(0, collapsedTargetTop),
          behavior: 'smooth'
        });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      setActiveHeadingId(headingId);
    }
  };

  const handleScrollToTop = () => {
    if (isPagePresentation) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddTag = () => {
    if (!tagInput.trim()) return;
    const currentTags = formData.tags || [];
    if (!currentTags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...currentTags, tagInput.trim()],
        tagsEn: [...(formData.tagsEn || currentTags), tagInput.trim()]
      });
    }
    setTagInput('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: (formData.tags || []).filter(t => t !== tagToRemove),
      tagsEn: (formData.tagsEn || []).filter(t => t !== tagToRemove)
    });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const handleExportMarkdown = () => {
    const title = isZh ? formData.title : (formData.titleEn || formData.title);
    const content = isZh ? formData.content : (formData.contentEn || formData.content);
    const mdText = `# ${title}\n\n> 作者: ${formData.author} | 日期: ${formData.date} | 预估阅读: ${formData.readTime}\n\n${content}`;
    
    const blob = new Blob([mdText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(formData.title || 'article').replace(/[\s/\\:]+/g, '_')}.md`;
    link.click();
    URL.revokeObjectURL(url);
    setCopiedExport(true);
    setTimeout(() => setCopiedExport(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;

    const finalArticle: Article = {
      id: formData.id || 'art-' + Date.now(),
      title: formData.title,
      titleEn: formData.titleEn || formData.title,
      category: (formData.category as ModuleCategory) || 'plc',
      tags: formData.tags || [],
      tagsEn: formData.tagsEn || formData.tags || [],
      summary: formData.summary || formData.content.slice(0, 120) + '...',
      summaryEn: formData.summaryEn || formData.contentEn?.slice(0, 120) || formData.summary,
      content: formData.content,
      contentEn: formData.contentEn || formData.content,
      date: formData.date || new Date().toISOString().split('T')[0],
      readTime: formData.readTime || '5 min',
      readTimeEn: formData.readTimeEn || '5 min read',
      author: formData.author || '工业4.0架构师',
      authorEn: formData.authorEn || 'Indu4 Architect',
      starred: formData.starred || false,
      cover: formData.cover,
      valueOutcomes: formData.valueOutcomes,
      codeSnippet: formData.codeSnippet
    };

    onSave(finalArticle);
    setIsEditing(false);
  };

  const categoryLabels: Record<ModuleCategory, { zh: string; en: string }> = {
    terminology: { zh: '💡 核心通识与术语引导', en: 'Terminology & Concepts Guide' },
    articles_archive: { zh: '📚 精选技术手记归档', en: 'Technical Records Archive' },
    productivity_ai: { zh: '✨ 日常/办公 AI 提效', en: 'Office & Daily AI Hacks' },
    edge_ai: { zh: '⚡ 边缘计算 & ST TinyML', en: 'Edge AI & ST TinyML' },
    ai_it: { zh: '💻 IT 与大模型通识', en: 'IT & Local LLMs' },
    plc: { zh: 'PLC & Openness 自动化', en: 'PLC & Openness Automation' },
    scada: { zh: 'SCADA 数据链路与Demo', en: 'SCADA & Pipeline Demo' },
    digital_twin: { zh: '数字孪生与演进辨析', en: 'Digital Twin & Transformation' },
    erp_cloud: { zh: 'ERP & 工业云协同', en: 'ERP & Industrial Cloud' },
    mes: { zh: 'MES & AI 智造洞察', en: 'MES & Industrial AI' },
    embedded: { zh: '自研嵌入式硬件工坊', en: 'Embedded Hardware & PCB' },
    intelligence: { zh: '资讯摘抄与知识图谱', en: 'Intelligence Hub & AI' },
    navigation: { zh: '工控高频导航矩阵', en: 'Industrial Navigation Hub' },
    future: { zh: '未来拓展实验室', en: 'Future Frontier Labs' }
  };

  const currentCat = (formData.category as ModuleCategory) || 'plc';
  const catLabel = isZh ? categoryLabels[currentCat]?.zh : categoryLabels[currentCat]?.en;

  const displayTitle = isZh ? formData.title : (formData.titleEn || formData.title);
  const displaySummary = isZh ? formData.summary : (formData.summaryEn || formData.summary);
  const displayContent = isZh ? (formData.content || '') : (formData.contentEn || formData.content || '');
  const displayAuthor = isZh ? formData.author : (formData.authorEn || formData.author);
  const displayTags = isZh 
    ? (formData.tags || []) 
    : ((formData.tagsEn && formData.tagsEn.length > 0) ? formData.tagsEn : (formData.tags || []));

  // Dynamic Technical Reading Time & Content Depth Computation
  const readingStats = useMemo(() => {
    const codeContent = formData.codeSnippet?.code || '';
    return calculateReadingTime(displayContent, codeContent);
  }, [displayContent, formData.codeSnippet]);

  const dynamicRemainingTime = useMemo(() => {
    return calculateRemainingReadingTime(readingStats.minutes, scrollProgress, isZh);
  }, [readingStats.minutes, scrollProgress, isZh]);

  const displayReadTime = isZh ? readingStats.formattedZh : readingStats.formattedEn;

  const filteredHeadings = useMemo(() => {
    if (!tocFilter.trim()) return headings;
    return headings.filter(h => h.text.toLowerCase().includes(tocFilter.toLowerCase()));
  }, [headings, tocFilter]);

  const handleModalBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isPagePresentation && !isEditing && event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id={isPagePresentation ? 'article-detail-page' : undefined}
      data-article-presentation={isPagePresentation ? 'page' : undefined}
      className={isPagePresentation
        ? 'w-full'
        : 'fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-md overflow-hidden animate-fadeIn'}
      onClick={isPagePresentation ? undefined : handleModalBackdropClick}
    >
      <div 
        id={isPagePresentation ? undefined : 'article-detail-modal'}
        className={isPagePresentation
          ? 'w-full bg-transparent text-zinc-900 dark:text-zinc-100 flex flex-col'
          : `relative w-full ${
              isFullscreen
                ? 'h-[98vh] max-w-[98vw] rounded-xl'
                : 'max-w-5xl max-h-[92vh] rounded-2xl'
            } bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden flex flex-col text-zinc-900 dark:text-zinc-100 transition-all duration-200`}
      >
        {/* Top Reading Progress Bar (Sleek, Dynamic, Smooth Feedback) */}
        {!isEditing && (
          <div 
            id="article-reading-progress-track"
            className={`w-full bg-zinc-200/70 dark:bg-zinc-800/80 h-1 sm:h-[4px] shrink-0 overflow-hidden relative border-b border-zinc-200/50 dark:border-zinc-800/60 ${isPagePresentation ? '' : 'z-30'}`}
            role="progressbar"
            aria-valuenow={scrollProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            title={`${isZh ? '阅读进度' : 'Reading Progress'}: ${scrollProgress}%`}
          >
            <div 
              className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500 transition-[width] duration-150 ease-out relative shadow-[0_0_8px_rgba(59,130,246,0.6)]"
              style={{ width: `${scrollProgress}%` }}
            >
              {/* Glowing leading indicator tip when scrolling */}
              {scrollProgress > 0 && scrollProgress < 100 && (
                <div className="absolute right-0 top-0 bottom-0 w-2.5 bg-white/90 dark:bg-white rounded-full shadow-[0_0_8px_#3b82f6] animate-pulse" />
              )}
            </div>
          </div>
        )}

        {/* Top Modal Header / in-page back bar */}
        {isPagePresentation ? (
          <div className="flex items-center justify-between gap-3 border-b border-zinc-200 py-3 dark:border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              aria-label={returnLabel || (isZh ? '返回上一页' : 'Back')}
              className="inline-flex min-h-11 min-w-[44px] items-center gap-2 rounded-lg px-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>{returnLabel || (isZh ? '返回上一页' : 'Back')}</span>
            </button>
            <span className="min-w-0 truncate text-right text-xs text-zinc-500 dark:text-zinc-400">
              {catLabel}
            </span>
          </div>
        ) : (
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-zinc-50/90 dark:bg-zinc-900/90 border-b border-zinc-200 dark:border-zinc-800 shrink-0 gap-2">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 font-medium whitespace-nowrap">
              {catLabel}
            </span>
            {formData.starred && (
              <span className="hidden sm:flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-md border border-amber-200 dark:border-amber-800 font-medium whitespace-nowrap">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                {isZh ? '精选长文' : 'Featured Record'}
              </span>
            )}

            {/* Reading Progress Percentage Indicator */}
            {!isEditing && (
              <div 
                className={`flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-0.5 rounded-md transition-all border ${
                  scrollProgress >= 100
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 font-semibold'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-700'
                }`}
                title={isZh ? `当前已阅读 ${scrollProgress}%` : `Read ${scrollProgress}%`}
              >
                {scrollProgress >= 100 ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{isZh ? '100% 已读完' : '100% Completed'}</span>
                  </>
                ) : (
                  <>
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shrink-0" />
                    <span>{scrollProgress}% {isZh ? '阅读进度' : 'Read'}</span>
                  </>
                )}
              </div>
            )}

            {/* Estimated Reading Time & Depth Pill (Next to progress bar with popover metrics) */}
            {!isEditing && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowReadingStats(prev => !prev)}
                  className={`flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-0.5 rounded-md transition-all border group cursor-pointer ${
                    showReadingStats
                      ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700'
                      : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-blue-50 dark:hover:bg-zinc-750 text-zinc-700 dark:text-zinc-300 border-zinc-200/80 dark:border-zinc-700'
                  }`}
                  title={isZh ? "点击展开篇幅体量与技术深度评估详情" : "Click to view technical reading assessment details"}
                >
                  <Clock className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span className="font-sans font-medium whitespace-nowrap">
                    {scrollProgress > 5 && scrollProgress < 98 ? dynamicRemainingTime : (isZh ? `预计 ${readingStats.minutes} 分钟` : `Est. ${readingStats.minutes} min`)}
                  </span>
                  <span className={`text-[10px] px-1 py-0.2 rounded font-sans font-semibold border ${
                    readingStats.complexityLevel === 'deep_dive'
                      ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800'
                      : readingStats.complexityLevel === 'practical'
                      ? 'bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                      : 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                  }`}>
                    {isZh ? readingStats.complexityLabelZh : readingStats.complexityLabelEn}
                  </span>
                  <Info className="w-3 h-3 text-zinc-400 group-hover:text-blue-500 transition-colors" />
                </button>

                {/* Popover Breakdown card */}
                {showReadingStats && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowReadingStats(false)} 
                    />
                    <div 
                      id="reading-stats-popover"
                      className="absolute left-0 top-full mt-2 z-50 w-72 sm:w-80 p-3.5 rounded-xl bg-white dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-700 shadow-2xl text-zinc-900 dark:text-zinc-100 text-xs animate-fadeIn"
                    >
                      <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-zinc-200 dark:border-zinc-700">
                        <div className="flex items-center gap-1.5 font-semibold text-zinc-800 dark:text-zinc-200">
                          <Gauge className="w-4 h-4 text-blue-500" />
                          <span>{isZh ? '篇幅体量与技术深度评估' : 'Reading & Tech Depth Metrics'}</span>
                        </div>
                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                          readingStats.complexityLevel === 'deep_dive'
                            ? 'bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300'
                            : readingStats.complexityLevel === 'practical'
                            ? 'bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300'
                            : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300'
                        }`}>
                          {isZh ? readingStats.complexityLabelZh : readingStats.complexityLabelEn}
                        </span>
                      </div>

                      {/* Metric Grid */}
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200/60 dark:border-zinc-700/60">
                          <div className="text-[10px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-blue-500" />
                            <span>{isZh ? '预计总耗时' : 'Total Est. Time'}</span>
                          </div>
                          <div className="text-sm font-bold text-zinc-800 dark:text-zinc-100 mt-0.5">
                            {readingStats.minutes} {isZh ? '分钟' : 'min'}
                          </div>
                        </div>

                        <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200/60 dark:border-zinc-700/60">
                          <div className="text-[10px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                            <FileText className="w-3 h-3 text-indigo-500" />
                            <span>{isZh ? '有效字数统计' : 'Total Word Count'}</span>
                          </div>
                          <div className="text-sm font-bold text-zinc-800 dark:text-zinc-100 mt-0.5">
                            {readingStats.totalWords.toLocaleString()} {isZh ? '字' : 'words'}
                          </div>
                        </div>

                        <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200/60 dark:border-zinc-700/60">
                          <div className="text-[10px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                            <Code2 className="w-3 h-3 text-emerald-500" />
                            <span>{isZh ? '源代码与算法' : 'Code Assets'}</span>
                          </div>
                          <div className="text-sm font-bold text-zinc-800 dark:text-zinc-100 mt-0.5">
                            {readingStats.codeBlocksCount} {isZh ? '个代码块' : 'blocks'} ({readingStats.codeLinesCount} {isZh ? '行' : 'lines'})
                          </div>
                        </div>

                        <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200/60 dark:border-zinc-700/60">
                          <div className="text-[10px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-amber-500" />
                            <span>{isZh ? '机理公式/图表' : 'Formulas & Tables'}</span>
                          </div>
                          <div className="text-sm font-bold text-zinc-800 dark:text-zinc-100 mt-0.5">
                            {readingStats.mathFormulasCount} {isZh ? '组公式' : 'math'} / {readingStats.tablesCount} {isZh ? '张表' : 'tbls'}
                          </div>
                        </div>
                      </div>

                      {/* Recommendation note */}
                      <div className="p-2.5 rounded-lg bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-900/60 text-[11px] leading-relaxed text-blue-800 dark:text-blue-300">
                        <strong className="font-semibold block mb-0.5">
                          {isZh ? '💡 工程师研读建议：' : '💡 Reading Recommendation:'}
                        </strong>
                        {readingStats.complexityLevel === 'deep_dive'
                          ? (isZh 
                              ? '本篇属于重度工程架构手记，包含底层 PLC 源码实现与数学机理推导，建议预留专注时间进行深入研读或作为现场实操参考。' 
                              : 'Deep technical architecture record with native PLC codes and math models. Recommended for focused study or implementation reference.')
                          : readingStats.complexityLevel === 'practical'
                          ? (isZh
                              ? '本篇属于标准实操指南，结构清晰且包含可直接复制的工程步骤与范例代码，预计 3~7 分钟即可掌握。'
                              : 'Hands-on practical guide with clear steps and copyable source snippets. Takes ~3-7 mins to complete.')
                          : (isZh
                              ? '本篇属于轻量通识速览，提炼了核心概念与业务收益，适合 1~3 分钟快速浏览掌握结论。'
                              : 'Lightweight overview summarizing core concepts and business gains. Quick 1-3 min read.')
                        }
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Reading Controls (TOC, Font Size, Fullscreen, Export) */}
            {!isEditing && (
              <>
                <button
                  type="button"
                  onClick={() => setShowTocSidebar(!showTocSidebar)}
                  aria-label={showTocSidebar ? (isZh ? '隐藏文章目录' : 'Hide table of contents') : (isZh ? '显示文章目录' : 'Show table of contents')}
                  aria-expanded={showTocSidebar}
                  aria-controls="article-detail-toc-desktop"
                  className={`hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                    showTocSidebar
                      ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                  title={showTocSidebar ? (isZh ? "隐藏目录" : "Hide TOC") : (isZh ? "显示目录" : "Show TOC")}
                >
                  <ListTree className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">{isZh ? '目录导航' : 'TOC'}</span>
                </button>

                {/* Font Size Adjuster */}
                <div className="hidden sm:flex items-center rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-0.5 text-xs">
                  <button
                    onClick={() => setFontSize('sm')}
                    className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                      fontSize === 'sm' ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-400 shadow-2xs' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                    title="小号字体"
                  >
                    A-
                  </button>
                  <button
                    onClick={() => setFontSize('base')}
                    className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                      fontSize === 'base' ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-400 shadow-2xs' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                    title="标准字体"
                  >
                    A
                  </button>
                  <button
                    onClick={() => setFontSize('lg')}
                    className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                      fontSize === 'lg' ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-400 shadow-2xs' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                    title="大号字体"
                  >
                    A+
                  </button>
                </div>

                {/* Export Markdown */}
                <button
                  onClick={handleExportMarkdown}
                  className="p-1.5 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700"
                  title={isZh ? "导出 Markdown 文本" : "Export Markdown"}
                >
                  {copiedExport ? <Check className="w-4 h-4 text-emerald-500" /> : <Download className="w-4 h-4" />}
                </button>

                {/* Share Link */}
                <button
                  onClick={handleShare}
                  className="p-1.5 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700"
                  title={isZh ? "复制链接" : "Share Link"}
                >
                  {copiedShare ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                </button>
              </>
            )}

            {/* Toggle Fullscreen */}
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-1.5 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
              title={isFullscreen ? (isZh ? "退出全屏" : "Exit Fullscreen") : (isZh ? "全屏沉浸阅读" : "Fullscreen")}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Edit Button - Admin Only */}
            {article && !isEditing && isAdmin && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/80 text-xs font-semibold transition-colors border border-blue-200 dark:border-blue-800 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isZh ? '编辑手记' : 'Edit'}</span>
              </button>
            )}

            {/* Delete Button - Admin Only */}
            {article && onDelete && isAdmin && (
              <button
                type="button"
                onClick={() => {
                  if (confirm(isZh ? '确认删除这篇学习记录吗？' : 'Are you sure you want to delete this record?')) {
                    onDelete(article.id);
                    onClose();
                  }
                }}
                className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 text-zinc-400 hover:text-rose-500 transition-colors cursor-pointer"
                title={isZh ? "删除文章" : "Delete Article"}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}

            {/* Close Modal */}
            <button
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        )}

        {/* Modal Main Body: Two Columns (TOC Sidebar + Main Content) */}
        <div className={isPagePresentation ? 'w-full' : 'relative flex flex-1 overflow-hidden'}>
          
          {/* Desktop TOC Sidebar for Reading Mode */}
          {!isEditing && !isPagePresentation && !isMobileViewport && showTocSidebar && (
            <aside
              id="article-detail-toc-desktop"
              aria-label={isZh ? '文章自动目录' : 'Table of Contents'}
              className="relative flex w-64 shrink-0 flex-col overflow-hidden border-r border-zinc-200 bg-zinc-50/70 transition-all duration-200 dark:border-zinc-800 dark:bg-zinc-900/50 sm:w-72"
            >
              <div className="p-3 border-b border-zinc-200 dark:border-zinc-800/80">
                <div className="flex items-center justify-between text-xs font-semibold text-zinc-800 dark:text-zinc-200 mb-2">
                  <span className="flex items-center gap-1.5">
                    <ListTree className="w-4 h-4 text-blue-500" />
                    {isZh ? '文章自动目录' : 'Table of Contents'}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400">
                    {headings.length} {isZh ? '个章节' : 'sections'}
                  </span>
                </div>
                {headings.length > 4 && (
                  <input
                    type="text"
                    value={tocFilter}
                    onChange={(e) => setTocFilter(e.target.value)}
                    placeholder={isZh ? "过滤章节目录..." : "Filter sections..."}
                    className="w-full px-2.5 py-1 text-xs rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                )}
              </div>

              <div className="flex-1 p-2 overflow-y-auto space-y-1 text-xs font-sans">
                {filteredHeadings.length === 0 ? (
                  <div className="p-4 text-center text-xs text-zinc-400">
                    {headings.length === 0 
                      ? (isZh ? '正文中暂未检测到标题' : 'No headings detected') 
                      : (isZh ? '无匹配章节' : 'No matching sections')}
                  </div>
                ) : (
                  filteredHeadings.map((h) => {
                    const isActive = activeHeadingId === h.id;
                    const paddingLeft = {
                      1: 'pl-2 font-semibold',
                      2: 'pl-3.5 font-medium',
                      3: 'pl-5 text-zinc-500 dark:text-zinc-400',
                      4: 'pl-6 text-zinc-400 dark:text-zinc-500 text-[11px]'
                    }[h.level as 1 | 2 | 3 | 4] || 'pl-2';

                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => handleScrollToHeading(h.id)}
                        className={`w-full text-left py-1.5 pr-2 rounded-lg transition-all flex items-start gap-1.5 group ${paddingLeft} ${
                          isActive
                            ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-l-2 border-blue-500 font-medium'
                            : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 hover:text-zinc-900 dark:hover:text-zinc-100'
                        }`}
                      >
                        <ChevronRight className={`w-3 h-3 mt-0.5 shrink-0 transition-transform ${
                          isActive ? 'text-blue-500 translate-x-0.5' : 'opacity-0 group-hover:opacity-60'
                        }`} />
                        <span className="line-clamp-2 leading-tight">{h.text}</span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Bottom Quick Tools */}
              <div className="p-2 border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-zinc-900/80 flex items-center justify-between text-xs text-zinc-500">
                <button
                  type="button"
                  onClick={handleScrollToTop}
                  className="flex items-center gap-1 px-2 py-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 transition-colors text-[11px]"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  {isZh ? '回到顶部' : 'Back to Top'}
                </button>
                <span className="text-[10px] font-mono text-zinc-400">
                  {displayReadTime}
                </span>
              </div>
            </aside>
          )}

          {/* Right Scrollable Content Container */}
          <div 
            ref={scrollContainerRef}
            className={isPagePresentation
              ? 'min-w-0 w-full overflow-visible text-zinc-800 dark:text-zinc-200 relative'
              : 'min-w-0 flex-1 overflow-y-auto p-4 sm:p-8 text-zinc-800 dark:text-zinc-200 relative scroll-smooth'}
          >
            {isEditing ? (
              /* Editing Form */
              <div className="space-y-6 max-w-4xl mx-auto">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewTab('edit')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        previewTab === 'edit'
                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      {isZh ? 'Markdown 编辑' : 'Edit Markdown'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTab('preview')}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        previewTab === 'preview'
                          ? 'bg-blue-600 text-white'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {isZh ? '实时渲染预览 (含KaTeX与高亮)' : 'Live KaTeX & Code Preview'}
                    </button>
                  </div>
                  <span className="text-xs text-zinc-400 font-mono">
                    {isZh ? '支持 $$...$$ 公式与 ```scl/csharp 代码块' : 'Supports LaTeX & Code Blocks'}
                  </span>
                </div>

                {previewTab === 'edit' ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {isZh ? '文章标题 (中文) *' : 'Article Title (ZH) *'}
                      </label>
                      <input
                        type="text"
                        value={formData.title || ''}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="例如：基于 TIA Portal Openness API 的 SCL 批量生成实战"
                        className="w-full px-3.5 py-2 text-xs rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {isZh ? '文章标题 (英文 English)' : 'Article Title (English)'}
                      </label>
                      <input
                        type="text"
                        value={formData.titleEn || ''}
                        onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                        placeholder="e.g., Batch SCL Code Generation via TIA Portal Openness API"
                        className="w-full px-3.5 py-2 text-xs rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          {isZh ? '所属核心模块 *' : 'Core Hub Module *'}
                        </label>
                        <select
                          value={formData.category || 'plc'}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value as ModuleCategory })}
                          className="w-full px-3.5 py-2 text-xs rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-sans"
                        >
                          <option value="plc">{isZh ? 'PLC & Openness 自动化' : 'PLC & Openness'}</option>
                          <option value="scada">{isZh ? 'SCADA 实时链路与Demo' : 'SCADA & Pipeline Demo'}</option>
                          <option value="digital_twin">{isZh ? '数字孪生与演进辨析' : 'Digital Twin & Evolution'}</option>
                          <option value="erp_cloud">{isZh ? 'ERP & 工业云协同' : 'ERP & Cloud IIoT'}</option>
                          <option value="mes">{isZh ? 'MES & AI 智造洞察' : 'MES & AI Insights'}</option>
                          <option value="embedded">{isZh ? '自研嵌入式硬件工坊' : 'Embedded Hardware DAQ'}</option>
                          <option value="intelligence">{isZh ? '资讯摘抄与知识图谱' : 'Intelligence & LLM'}</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          {isZh ? '阅读预估时长' : 'Read Time'}
                        </label>
                        <input
                          type="text"
                          value={formData.readTime || '8 min'}
                          onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                          className="w-full px-3.5 py-2 text-xs rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {isZh ? '核心摘要 (中文 Summary)' : 'Executive Summary (ZH)'}
                      </label>
                      <textarea
                        rows={2}
                        value={formData.summary || ''}
                        onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                        placeholder="简述解决的现场痛点与技术亮点..."
                        className="w-full px-3.5 py-2 text-xs rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                      />
                    </div>

                    {/* Value Triad Inputs */}
                    <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 space-y-3">
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                        {isZh ? '三维价值量化说明 (Value Triad)' : 'Value Triad Outcomes'}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[11px] font-medium text-emerald-600 dark:text-emerald-400 mb-1">
                            {isZh ? '1. 视觉美观/直观' : '1. Visual Aesthetic'}
                          </label>
                          <input
                            type="text"
                            value={formData.valueOutcomes?.visualAesthetic || ''}
                            onChange={(e) => setFormData({
                              ...formData,
                              valueOutcomes: {
                                ...formData.valueOutcomes,
                                visualAesthetic: e.target.value
                              }
                            })}
                            placeholder="如：结构图清晰对齐..."
                            className="w-full px-2.5 py-1.5 text-xs rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-medium text-blue-600 dark:text-blue-400 mb-1">
                            {isZh ? '2. 效率飞跃/加速' : '2. Efficiency Gain'}
                          </label>
                          <input
                            type="text"
                            value={formData.valueOutcomes?.efficiencyGain || ''}
                            onChange={(e) => setFormData({
                              ...formData,
                              valueOutcomes: {
                                ...formData.valueOutcomes,
                                efficiencyGain: e.target.value
                              }
                            })}
                            placeholder="如：配置效率提升 90%..."
                            className="w-full px-2.5 py-1.5 text-xs rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-medium text-purple-600 dark:text-purple-400 mb-1">
                            {isZh ? '3. 规范防错/质量' : '3. Standards & Rigor'}
                          </label>
                          <input
                            type="text"
                            value={formData.valueOutcomes?.managementRigor || ''}
                            onChange={(e) => setFormData({
                              ...formData,
                              valueOutcomes: {
                                ...formData.valueOutcomes,
                                managementRigor: e.target.value
                              }
                            })}
                            placeholder="如：符合 IEC 62443..."
                            className="w-full px-2.5 py-1.5 text-xs rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {isZh ? '技术标签 Tags (按回车添加)' : 'Technical Tags (Press Enter)'}
                      </label>
                      <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                        {(formData.tags || []).map((t) => (
                          <span
                            key={t}
                            className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200"
                          >
                            <span>#{t}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveTag(t)}
                              className="text-zinc-400 hover:text-rose-500"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                        <input
                          type="text"
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddTag();
                            }
                          }}
                          placeholder={isZh ? "输入标签并回车..." : "Add tag..."}
                          className="flex-1 min-w-[120px] bg-transparent text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {isZh ? '正文 Markdown 内容 (支持数学公式 $$...$$ 与代码块) *' : 'Article Markdown Body *'}
                      </label>
                      <textarea
                        rows={12}
                        value={formData.content || ''}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        placeholder="支持 Markdown 格式：可插入公式 $$...$$、代码块 ```scl、警告块 > [!NOTE]、表格 |...| ..."
                        className="w-full font-mono px-3.5 py-2.5 text-xs rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-blue-500 leading-relaxed"
                        required
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-4 py-2 text-xs rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                      >
                        {isZh ? '取消' : 'Cancel'}
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-sm transition-colors"
                      >
                        {isZh ? '保存技术手记' : 'Save Record'}
                      </button>
                    </div>
                  </form>
                ) : (
                  /* Live Preview Tab */
                  <div className="space-y-6">
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                      {formData.title || '（未命名文章）'}
                    </h1>
                    {formData.summary && (
                      <div className="p-3.5 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-200">
                        {formData.summary}
                      </div>
                    )}
                    <MarkdownRenderer 
                      content={formData.content || ''} 
                      fontSize={fontSize}
                    />
                  </div>
                )}
              </div>
            ) : (
              /* High-Craft Reading View */
              <div className="w-full max-w-[72ch] mx-auto space-y-6">
                {/* Title Header */}
                <div>
                  <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white leading-snug">
                    {displayTitle}
                  </h1>
                  
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-zinc-500 dark:text-zinc-400 mt-3.5 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-zinc-400" />
                      {displayAuthor}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                      {formData.date}
                    </span>
                    <span className="flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300">
                      <Clock className="w-3.5 h-3.5 text-blue-500" />
                      <span>{displayReadTime}</span>
                    </span>
                    <span className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md font-semibold border ${
                      readingStats.complexityLevel === 'deep_dive'
                        ? 'bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800'
                        : readingStats.complexityLevel === 'practical'
                        ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                        : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                    }`}>
                      <Gauge className="w-3 h-3" />
                      <span>{isZh ? readingStats.complexityLabelZh : readingStats.complexityLabelEn}</span>
                      <span className="text-zinc-400 dark:text-zinc-500 font-normal">
                        ({readingStats.totalWords.toLocaleString()} {isZh ? '字' : 'words'})
                      </span>
                    </span>
                    {headings.length > 0 && (
                      <span className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-medium">
                        <BookOpen className="w-3.5 h-3.5" />
                        {headings.length} {isZh ? '个章节导航' : 'TOC Sections'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Article lead cover */}
                {formData.cover && !coverLoadFailed && (
                  <figure className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 shadow-2xs">
                    <img
                      src={formData.cover.src}
                      alt={isZh ? formData.cover.altZh : formData.cover.altEn}
                      decoding="async"
                      className="aspect-video w-full object-cover"
                      onError={() => setCoverLoadFailed(true)}
                    />
                  </figure>
                )}

                {/* Mobile TOC stays in the reading document flow. */}
                <section
                  className="space-y-2 md:hidden"
                  aria-label={isZh ? '文章目录' : 'Table of Contents'}
                >
                  <button
                    type="button"
                    onClick={() => setShowTocSidebar(!showTocSidebar)}
                    aria-expanded={showTocSidebar}
                    aria-controls="article-detail-toc-mobile"
                    className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      showTocSidebar
                        ? 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-blue-200 hover:bg-blue-50/60 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200 dark:hover:border-blue-800 dark:hover:bg-blue-950/30'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <ListTree className="h-4 w-4 shrink-0 text-blue-500" />
                      <span>{isZh ? '文章目录' : 'Table of Contents'}</span>
                    </span>
                    <span className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      <span>{headings.length} {isZh ? '个章节' : 'sections'}</span>
                      <ChevronRight className={`h-4 w-4 shrink-0 ${showTocSidebar ? 'rotate-90' : ''}`} />
                    </span>
                  </button>

                  {showTocSidebar && (
                    <div
                      id="article-detail-toc-mobile"
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 dark:border-zinc-700 dark:bg-zinc-900/40"
                    >
                      {headings.length > 4 && (
                        <input
                          type="text"
                          value={tocFilter}
                          onChange={(e) => setTocFilter(e.target.value)}
                          placeholder={isZh ? "过滤章节目录..." : "Filter sections..."}
                          aria-label={isZh ? "过滤章节目录" : "Filter sections"}
                          className="mb-2 w-full rounded-md border border-zinc-200 bg-white px-2.5 py-2 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                        />
                      )}

                      <div className="space-y-1 text-sm font-sans">
                        {filteredHeadings.length === 0 ? (
                          <div className="p-3 text-center text-sm text-zinc-400">
                            {headings.length === 0
                              ? (isZh ? '正文中暂未检测到标题' : 'No headings detected')
                              : (isZh ? '无匹配章节' : 'No matching sections')}
                          </div>
                        ) : (
                          filteredHeadings.map((h) => {
                            const isActive = activeHeadingId === h.id;
                            const paddingLeft = {
                              1: 'pl-2 font-semibold',
                              2: 'pl-3.5 font-medium',
                              3: 'pl-5 text-zinc-500 dark:text-zinc-400',
                              4: 'pl-6 text-zinc-400 dark:text-zinc-500 text-xs'
                            }[h.level as 1 | 2 | 3 | 4] || 'pl-2';

                            return (
                              <button
                                key={h.id}
                                type="button"
                                onClick={() => {
                                  handleScrollToHeading(h.id);
                                  setShowTocSidebar(false);
                                }}
                                className={`flex min-h-10 w-full items-start gap-1.5 rounded-lg py-2 pr-2 text-left transition-colors ${paddingLeft} ${
                                  isActive
                                    ? 'border-l-2 border-blue-500 bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400'
                                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100'
                                }`}
                              >
                                <ChevronRight className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${isActive ? 'text-blue-500' : 'opacity-0'}`} />
                                <span className="line-clamp-2 leading-snug">{h.text}</span>
                              </button>
                            );
                          })
                        )}
                      </div>

                      <div className="mt-2 flex items-center justify-between border-t border-zinc-200 pt-2 text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                        <button
                          type="button"
                          onClick={handleScrollToTop}
                          className="flex min-h-10 items-center gap-1 rounded px-2 text-zinc-600 hover:bg-zinc-200 dark:text-zinc-400 dark:hover:bg-zinc-800"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                          {isZh ? '回到顶部' : 'Back to Top'}
                        </button>
                        <span className="font-mono text-[10px]">{displayReadTime}</span>
                      </div>
                    </div>
                  )}
                </section>

                {/* Executive Summary */}
                {displaySummary && (
                  <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-[1.8] font-sans shadow-2xs">
                    <strong className="text-zinc-900 dark:text-white font-semibold mr-1.5 flex items-center gap-1.5 mb-1 text-xs">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      {isZh ? '摘要导读 Executive Abstract：' : 'Executive Abstract:'}
                    </strong>
                    {displaySummary}
                  </div>
                )}

                {/* Value Triad Banner */}
                {formData.valueOutcomes && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-gradient-to-br from-zinc-50 to-zinc-100/70 dark:from-zinc-850 dark:to-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-2xs">
                    {formData.valueOutcomes.visualAesthetic && (
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <Palette className="w-3.5 h-3.5" />
                          <span>{isZh ? '视觉呈现直观' : 'Visual Aesthetics'}</span>
                        </div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                          {isZh ? formData.valueOutcomes.visualAesthetic : (formData.valueOutcomes.visualAestheticEn || formData.valueOutcomes.visualAesthetic)}
                        </p>
                      </div>
                    )}
                    {formData.valueOutcomes.efficiencyGain && (
                      <div className="space-y-1 sm:border-l sm:border-zinc-200 dark:sm:border-zinc-700 sm:pl-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                          <Zap className="w-3.5 h-3.5" />
                          <span>{isZh ? '效率飞跃提速' : 'Efficiency Gains'}</span>
                        </div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                          {isZh ? formData.valueOutcomes.efficiencyGain : (formData.valueOutcomes.efficiencyGainEn || formData.valueOutcomes.efficiencyGain)}
                        </p>
                      </div>
                    )}
                    {formData.valueOutcomes.managementRigor && (
                      <div className="space-y-1 sm:border-l sm:border-zinc-200 dark:sm:border-zinc-700 sm:pl-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-purple-600 dark:text-purple-400">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>{isZh ? '规范管理质量' : 'Standards & Rigor'}</span>
                        </div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                          {isZh ? formData.valueOutcomes.managementRigor : (formData.valueOutcomes.managementRigorEn || formData.valueOutcomes.managementRigor)}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Additional Attached Code Snippet if present */}
                {formData.codeSnippet && (
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                      <Code2 className="w-4 h-4 text-blue-500" />
                      <span>{isZh ? '核心程序清单 (Source Code Asset)' : 'Key Source Code Asset'}</span>
                    </div>
                    <MarkdownRenderer
                      content={`\`\`\`${formData.codeSnippet.language || 'scl'}\n// File: ${formData.codeSnippet.filename || 'source.scl'}\n${formData.codeSnippet.code}\n\`\`\``}
                      fontSize={fontSize}
                    />
                  </div>
                )}

                {/* Main Markdown Body Content with KaTeX, Code Highlight, and Heading IDs */}
                <div className="pt-2">
                  <MarkdownRenderer
                    content={displayContent}
                    onHeadingsExtracted={setHeadings}
                    fontSize={fontSize}
                  />
                </div>

                {/* Tags Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                  <div className="flex flex-wrap gap-1.5">
                    {displayTags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:border-blue-400 transition-colors"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={handleScrollToTop}
                    className="flex items-center gap-1 text-xs text-zinc-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-2.5 py-1 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                    <span>{isZh ? '回到顶部' : 'Back to Top'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { 
  HelpCircle, 
  FileText, 
  Sparkles, 
  Zap, 
  Code2,
  Terminal,
  ArrowRight,
  BookOpen,
  Layers,
  Cpu,
  Boxes,
  ShieldCheck,
  Flame,
  Star
} from 'lucide-react';
import { Article, ModuleCategory, PlcCommit, AppLanguage, UserRole } from '../types';
import { ProgressiveWizard } from './ProgressiveWizard';

interface HomeOverviewProps {
  articles: Article[];
  commits: PlcCommit[];
  onNavigateTab: (tab: ModuleCategory) => void;
  onOpenArticle: (article: Article) => void;
  onOpenPlatformAdvisor: () => void;
  onOpenNewArticle: () => void;
  lang: AppLanguage;
  userRole: UserRole;
  onToggleRole: (role: UserRole) => void;
}

export const HomeOverview: React.FC<HomeOverviewProps> = ({
  articles,
  onNavigateTab,
  onOpenArticle,
  lang
}) => {
  const isZh = lang === 'zh';

  // Feature cards styled in VitePress Theme Teek standard
  const teekFeatures = [
    {
      icon: HelpCircle,
      iconColor: 'text-amber-500 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800',
      titleZh: '💡 术语通识引导',
      titleEn: '💡 Terminology Guide',
      descZh: '按照工业 4.0 垂直堆栈（L5 工业云至 L0 物理层）逐层收窄加深，以生活比喻拆解核心概念。',
      descEn: 'Progressive ISA-95 stack walkthrough from Cloud to physical sensors, demystifying industrial concepts.',
      tab: 'terminology' as ModuleCategory,
      badgeZh: '通识科普',
      badgeEn: 'Starter'
    },
    {
      icon: Zap,
      iconColor: 'text-cyan-500 bg-cyan-50 dark:bg-cyan-950/60 border-cyan-200 dark:border-cyan-800',
      titleZh: '⚡ 边缘计算',
      titleEn: '⚡ Edge Computing',
      descZh: '涵盖 ST、NXP、ESP32 等端侧芯片与工业边缘网关，毫秒级异常推理与端侧算力实战。',
      descEn: 'MCU TinyML & industrial edge gateways across ST, NXP, and ESP32 with sub-10ms anomaly inference.',
      tab: 'edge_ai' as ModuleCategory,
      badgeZh: '端侧算力',
      badgeEn: 'Edge'
    },
    {
      icon: Sparkles,
      iconColor: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800',
      titleZh: '✨ 办公与日常 AI 提效',
      titleEn: '✨ Office & Daily AI Hacks',
      descZh: '无需高深编程，掌握智能报表转换、结构化 Prompt 提示词模板与职场效率自动化。',
      descEn: 'Practical structured prompts and tools to automate Excel tables and workplace workflows.',
      tab: 'productivity_ai' as ModuleCategory,
      badgeZh: '即拷即用',
      badgeEn: 'Productivity'
    },
    {
      icon: FileText,
      iconColor: 'text-blue-500 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800',
      titleZh: '📚 手记与实战成果',
      titleEn: '📚 Notes & Achievements',
      descZh: '收录 PLC Openness 自动化代码生成、SCADA 实时链路、数字孪生与自研硬件等成果归档。',
      descEn: 'Archive of practical engineering achievements: PLC Openness, SCADA, Digital Twin & custom HW.',
      tab: 'articles_archive' as ModuleCategory,
      badgeZh: '工程成果',
      badgeEn: 'Archive'
    }
  ];

  return (
    <div id="home-overview-container" className="space-y-10 animate-fadeIn text-zinc-900 dark:text-zinc-100 pb-12">
      
      {/* 1. VitePress Teek Style Hero Section (Clean, Centered, No Image, No Fine Tags) */}
      <section className="relative overflow-hidden rounded-3xl p-8 sm:p-12 bg-linear-to-b from-white via-zinc-50/50 to-white dark:from-zinc-900 dark:via-zinc-900/80 dark:to-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-xs text-center">
        
        {/* Subtle Teek Mesh Glow Accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-blue-500/5 dark:bg-blue-500/10 blur-3xl pointer-events-none rounded-full" />

        <div className="relative max-w-3xl mx-auto space-y-6">
          
          {/* Top Domain Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50/90 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800 text-xs font-mono font-medium shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>{isZh ? 'Lee 的胡闹工房 · 一个技术爱好者的记事本' : "Lee's Mischief Workshop · A Tech Enthusiast's Notebook"}</span>
          </div>

          {/* Big Teek-Style Heading */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
              <span className="bg-linear-to-r from-zinc-900 via-zinc-800 to-zinc-700 dark:from-white dark:via-zinc-100 dark:to-zinc-300 bg-clip-text text-transparent">
                {isZh ? 'Lee的胡闹工房' : "Lee's Mischief Workshop"}
              </span>
            </h1>
            
            {/* Tagline / Subtitle */}
            <p className="text-base sm:text-lg lg:text-xl font-normal text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed">
              {isZh 
                ? '分享我在工业自动化、边缘智能与工业AI领域的实践笔记、工程见解与技术成果。' 
                : 'Sharing my hands-on notes, engineering insights, and technical achievements in industrial automation, edge intelligence, and industrial AI.'}
            </p>
          </div>

          {/* Teek Hero Action Buttons (Exactly 2 Buttons) */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigateTab('terminology')}
              className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/15 flex items-center gap-2 transition-all cursor-pointer hover:scale-[1.02]"
            >
              <HelpCircle className="w-4 h-4 text-white" />
              <span>{isZh ? '💡 术语通识引导' : '💡 Terminology Guide'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab('articles_archive')}
              className="px-6 py-3 rounded-2xl bg-white hover:bg-zinc-50 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-750 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm font-bold shadow-2xs flex items-center gap-2 transition-all cursor-pointer hover:scale-[1.02]"
            >
              <FileText className="w-4 h-4 text-blue-500" />
              <span>{isZh ? '📚 查阅手记与成果' : '📚 Browse Archive'}</span>
            </button>
          </div>

        </div>

      </section>

      {/* 2. VitePress Teek Style 4-Column Feature Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {teekFeatures.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div
              key={idx}
              onClick={() => onNavigateTab(feat.tab)}
              className="group p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 hover:border-blue-400/90 dark:hover:border-blue-500/80 shadow-2xs hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/15 hover:-translate-y-1.5 hover:ring-1 hover:ring-blue-400/30 transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-2xl border ${feat.iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700">
                    {isZh ? feat.badgeZh : feat.badgeEn}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {isZh ? feat.titleZh : feat.titleEn}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
                    {isZh ? feat.descZh : feat.descEn}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                <span>{isZh ? '进入专区' : 'Explore'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. Progressive Guided Explorer: "想先从哪个切入点开始探索？" */}
      <section className="space-y-4">
        <ProgressiveWizard 
          lang={lang}
          onNavigateTab={onNavigateTab}
          onSkipWizard={() => onNavigateTab('articles_archive')}
        />
      </section>

    </div>
  );
};

import React, { useEffect, useRef } from 'react';
import { 
  Cpu, 
  Layers, 
  Sparkles, 
  Radio, 
  Code2, 
  Plus, 
  HelpCircle, 
  Search, 
  X,
  Sun,
  Moon,
  Globe,
  Box,
  Cloud,
  Bookmark,
  Compass,
  FileText,
  Lock,
  ShieldCheck,
  FileSpreadsheet,
  Terminal,
  Zap
} from 'lucide-react';
import { AppModuleCategory, AppTheme, AppLanguage, UserAuth } from '../types';
import { BrowserDateTime } from './BrowserDateTime';

interface NavbarProps {
  activeTab: AppModuleCategory;
  onSelectTab: (tab: AppModuleCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenAdminLogin: () => void;
  onOpenNewArticle: () => void;
  theme: AppTheme;
  onToggleTheme: () => void;
  lang: AppLanguage;
  onToggleLang: () => void;
  auth: UserAuth;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  onOpenAdminLogin,
  onOpenNewArticle,
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
  auth
}) => {
  const isZh = lang === 'zh';
  const navRailRef = useRef<HTMLDivElement | null>(null);
  const navButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const navItems = [
    { id: 'overview', label: isZh ? '首页' : 'Home', icon: Compass },
    { id: 'terminology', label: isZh ? '工业知识' : 'Industrial Knowledge', icon: HelpCircle },
    { id: 'articles_archive', label: isZh ? 'LEE的开发日记' : "Lee's Dev Journal", icon: FileText },
    { id: 'projects_works', label: isZh ? '项目与作品' : 'Projects & Works', icon: Box },
    { id: 'personal_sites', label: isZh ? '我的其他站点' : 'My Other Sites', icon: Globe },
    { id: 'navigation', label: isZh ? '常用在线工具' : 'Online Tools', icon: Bookmark },
  ];

  useEffect(() => {
    if (!navRailRef.current) return;

    navButtonRefs.current[activeTab]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center'
    });
  }, [activeTab, lang]);

  return (
    <header className="sticky top-0 z-40 w-full overflow-x-clip backdrop-blur-xl bg-white/85 dark:bg-zinc-950/85 border-b border-zinc-200/80 dark:border-zinc-800 transition-colors duration-200">
      <div className="max-w-7xl w-full min-w-0 mx-auto px-3 sm:px-6">
        
        {/* Top Tier: Clean, uncluttered layout: Logo | Global Search | Utilities & Admin Login */}
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-2 py-2 sm:h-14 sm:flex-nowrap sm:gap-4 sm:py-0">
          
          {/* Logo & Brand Name */}
          <div 
            onClick={() => onSelectTab('overview')}
            className="group flex min-w-0 flex-1 items-center gap-2.5 cursor-pointer select-none sm:flex-none"
          >
            <div className="w-8 h-8 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Cpu className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex min-w-0 items-center gap-1.5 text-sm font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
                <span className="truncate">{isZh ? 'Lee的胡闹工房' : "Lee's Mischief Workshop"}</span>
                <span className="hidden shrink-0 text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 sm:inline-flex">
                  Workshop
                </span>
              </div>
              <p className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400 hidden sm:block">
                {isZh ? '分享我的笔记，我的见解，我的成果。' : "Sharing my notes, insights, and achievements."}
              </p>
            </div>
          </div>

          {/* Minimalist Search Box */}
          <div className="order-3 basis-full min-w-0 flex-1 sm:order-none sm:basis-auto sm:max-w-md sm:mx-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={isZh ? '在工坊中搜索（Excel提效 / STM32 / DeepSeek / PLC / 术语...）' : 'Search workshop (Excel, STM32, DeepSeek, PLC, Terms)...'}
                className="w-full min-w-0 pl-8 pr-8 py-1.5 bg-zinc-100/90 dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-zinc-800 rounded-full text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Action Cluster: Language | Theme | Admin Login | New Article (if Admin) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            
            {/* Language Switcher */}
            <button
              type="button"
              onClick={onToggleLang}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-mono font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-colors"
              title={isZh ? '切换为英文 (Switch to English)' : '切换为中文 (Switch to Chinese)'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isZh ? 'EN' : '中'}</span>
            </button>

            {/* Light / Dark Mode Switcher */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-1.5 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-colors cursor-pointer"
              title={theme === 'dark' ? (isZh ? '切换为亮色模式' : 'Switch to Light') : (isZh ? '切换为暗色模式' : 'Switch to Dark')}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
            </button>

            {/* If Admin, Show New Article Quick Action */}
            {auth.isAdmin && (
              <button
                type="button"
                onClick={onOpenNewArticle}
                className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isZh ? '写新手记' : 'New Article'}</span>
              </button>
            )}

            {/* Admin Login / Auth Status Trigger */}
            <button
              type="button"
              onClick={onOpenAdminLogin}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                auth.isAdmin
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 shadow-2xs'
              }`}
            >
              {auth.isAdmin ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="hidden sm:inline">{auth.username}</span>
                  <span className="text-[10px] font-mono font-bold px-1 rounded bg-emerald-200/60 dark:bg-emerald-900/80">
                    ADMIN
                  </span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>{isZh ? '管理员登录' : 'Admin Login'}</span>
                </>
              )}
            </button>

          </div>

        </div>

        {/* Bottom Tier: Categorized Navigation Tabs (Horizontal Scrollable) */}
        <div className="flex min-w-0 items-center gap-2 py-1.5">
          <div
            ref={navRailRef}
            aria-label={isZh ? '工作坊主导航' : 'Workshop primary navigation'}
            className="min-w-0 flex-1 overflow-x-auto no-scrollbar scroll-smooth"
          >
            <div className="flex w-max min-w-full items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    ref={(element) => {
                      navButtonRefs.current[item.id] = element;
                    }}
                    onClick={() => onSelectTab(item.id as AppModuleCategory)}
                    aria-current={isSelected ? 'page' : undefined}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[13px] leading-5 font-medium whitespace-nowrap transition-all select-none cursor-pointer ${
                      isSelected
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white dark:text-zinc-900' : 'text-zinc-400 dark:text-zinc-500'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <BrowserDateTime lang={lang} />
        </div>

      </div>
    </header>
  );
};

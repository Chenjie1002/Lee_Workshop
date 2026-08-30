/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Github, ExternalLink } from 'lucide-react';
import { 
  INITIAL_ARTICLES, 
  INITIAL_PLC_COMMITS, 
  INITIAL_PLC_BLOCKS, 
  INITIAL_HARDWARE_PROJECTS, 
  INITIAL_FUTURE_CARDS,
  INITIAL_INFO_CLIPS,
  INITIAL_NAV_BOOKMARKS
} from './data/initialData';
import { 
  Article, 
  PlcCommit, 
  PlcBlock, 
  HardwareProject, 
  FutureCard,
  InfoClip,
  NavBookmark,
  AppTheme,
  AppLanguage,
  UserRole,
  UserAuth,
  AppModuleCategory
} from './types';
import { Navbar } from './components/Navbar';
import { HomeOverview } from './components/HomeOverview';
import { PlcOpennessHub } from './components/PlcOpennessHub';
import { ScadaPipelineDemo } from './components/ScadaPipelineDemo';
import { DigitalTwinHub } from './components/DigitalTwinHub';
import { ErpCloudHub } from './components/ErpCloudHub';
import { MesAiInsights } from './components/MesAiInsights';
import { EmbeddedHardwareHub } from './components/EmbeddedHardwareHub';
import { IntelligenceHub } from './components/IntelligenceHub';
import { NavigationDirectory } from './components/NavigationDirectory';
import { FutureLab } from './components/FutureLab';
import { TerminologyGuide } from './components/TerminologyGuide';
import { ArticlesArchiveHub } from './components/ArticlesArchiveHub';
import { ProjectsWorksHub } from './components/ProjectsWorksHub';
import { PersonalSitesHub } from './components/PersonalSitesHub';
import { ProductivityAiHub } from './components/ProductivityAiHub';
import { EdgeAiHub } from './components/EdgeAiHub';
import { AiItHub } from './components/AiItHub';
import { ArticleModal, ArticlePresentation } from './components/ArticleModal';
import { PlatformAdvisorModal } from './components/PlatformAdvisorModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AiAssistantBubble } from './components/AiAssistantBubble';

export function mergeCanonicalArticles(savedArticles: Article[]): Article[] {
  const mergedArticles: Article[] = [];
  const seenIds = new Set<string>();

  for (const savedArticle of savedArticles) {
    if (seenIds.has(savedArticle.id)) continue;
    const canonicalArticle = INITIAL_ARTICLES.find((article) => article.id === savedArticle.id);
    const articleToKeep =
      canonicalArticle?.cover && !savedArticle.cover
        ? { ...savedArticle, cover: canonicalArticle.cover }
        : savedArticle;
    mergedArticles.push(articleToKeep);
    seenIds.add(savedArticle.id);
  }

  for (const canonicalArticle of INITIAL_ARTICLES) {
    if (seenIds.has(canonicalArticle.id)) continue;
    mergedArticles.push(canonicalArticle);
    seenIds.add(canonicalArticle.id);
  }

  return mergedArticles;
}

export default function App() {
  // Theme & Language & Role Preferences
  const [theme, setTheme] = useState<AppTheme>(() => {
    const saved = localStorage.getItem('indu4_theme');
    return (saved as AppTheme) || 'light';
  });

  const [lang, setLang] = useState<AppLanguage>(() => {
    const saved = localStorage.getItem('indu4_lang');
    return (saved as AppLanguage) || 'zh';
  });

  const [userRole, setUserRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('indu4_user_role');
    return (saved as UserRole) || 'engineer';
  });

  // Admin Authentication State
  const [auth, setAuth] = useState<UserAuth>(() => {
    const saved = localStorage.getItem('indu4_auth');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      isLoggedIn: false,
      username: '',
      role: 'guest',
      isAdmin: false
    };
  });

  // Sync theme class to document element and body
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (theme === 'dark') {
      root.classList.add('dark');
      body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
    }
    localStorage.setItem('indu4_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('indu4_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('indu4_user_role', userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem('indu4_auth', JSON.stringify(auth));
  }, [auth]);

  // Navigation State
  const [activeTab, setActiveTab] = useState<AppModuleCategory>('overview');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Persistent / Local State
  const [articles, setArticles] = useState<Article[]>(() => {
    const saved = localStorage.getItem('indu4_articles');
    if (!saved) return INITIAL_ARTICLES;

    try {
      const savedArticles = JSON.parse(saved) as Article[];
      return mergeCanonicalArticles(savedArticles);
    } catch {
      return INITIAL_ARTICLES;
    }
  });

  const [commits, setCommits] = useState<PlcCommit[]>(() => {
    const saved = localStorage.getItem('indu4_commits');
    return saved ? JSON.parse(saved) : INITIAL_PLC_COMMITS;
  });

  const [clips, setClips] = useState<InfoClip[]>(() => {
    const saved = localStorage.getItem('indu4_clips');
    return saved ? JSON.parse(saved) : INITIAL_INFO_CLIPS;
  });

  const [bookmarks, setBookmarks] = useState<NavBookmark[]>(() => {
    const saved = localStorage.getItem('indu4_bookmarks');
    return saved ? JSON.parse(saved) : INITIAL_NAV_BOOKMARKS;
  });

  const [blocks] = useState<PlcBlock[]>(INITIAL_PLC_BLOCKS);
  const [projects] = useState<HardwareProject[]>(INITIAL_HARDWARE_PROJECTS);
  
  const [futureCards, setFutureCards] = useState<FutureCard[]>(() => {
    const saved = localStorage.getItem('indu4_future_cards');
    return saved ? JSON.parse(saved) : INITIAL_FUTURE_CARDS;
  });

  // Modal States
  const [isPlatformAdvisorOpen, setIsPlatformAdvisorOpen] = useState<boolean>(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState<boolean>(false);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [isArticleModalOpen, setIsArticleModalOpen] = useState<boolean>(false);
  const [isArticleEditing, setIsArticleEditing] = useState<boolean>(false);
  const [articlePresentation, setArticlePresentation] = useState<ArticlePresentation>('modal');
  const articleOriginScrollYRef = useRef(0);
  const articleOriginTabRef = useRef<AppModuleCategory>('articles_archive');
  const pageOpenScrollPendingRef = useRef(false);
  const handledArticleHashRef = useRef(false);

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('indu4_articles', JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    localStorage.setItem('indu4_commits', JSON.stringify(commits));
  }, [commits]);

  useEffect(() => {
    localStorage.setItem('indu4_clips', JSON.stringify(clips));
  }, [clips]);

  useEffect(() => {
    localStorage.setItem('indu4_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('indu4_future_cards', JSON.stringify(futureCards));
  }, [futureCards]);

  const clearArticleReadingState = () => {
    setIsArticleModalOpen(false);
    setActiveArticle(null);
    setIsArticleEditing(false);
    setArticlePresentation('modal');
  };

  const removeArticleHash = () => {
    if (typeof window === 'undefined' || !window.location.hash.startsWith('#article/')) return;

    const url = new URL(window.location.href);
    url.hash = '';
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}`);
  };

  const openArticlePage = (article: Article, pushHistory: boolean) => {
    articleOriginScrollYRef.current = window.scrollY;
    articleOriginTabRef.current = activeTab;
    pageOpenScrollPendingRef.current = true;
    setActiveArticle(article);
    setIsArticleEditing(false);
    setArticlePresentation('page');
    setIsArticleModalOpen(true);

    if (pushHistory) {
      window.history.pushState(
        { leeArticlePage: true, articleId: article.id },
        '',
        `#article/${encodeURIComponent(article.id)}`
      );
    }
  };

  // Handlers
  const handleOpenArticle = (article: Article) => {
    const openAsPage = typeof window !== 'undefined'
      && window.matchMedia('(max-width: 767px)').matches;

    if (openAsPage) {
      openArticlePage(article, true);
      return;
    }

    setArticlePresentation('modal');
    setActiveArticle(article);
    setIsArticleEditing(false);
    setIsArticleModalOpen(true);
  };

  const handleOpenNewArticle = () => {
    if (!auth.isAdmin) {
      setIsAdminLoginOpen(true);
      return;
    }
    if (isArticleModalOpen && articlePresentation === 'page') {
      removeArticleHash();
      clearArticleReadingState();
    }
    setArticlePresentation('modal');
    setActiveArticle(null);
    setIsArticleEditing(true);
    setIsArticleModalOpen(true);
  };

  const handleSaveArticle = (savedArticle: Article) => {
    if (!auth.isAdmin) {
      setIsAdminLoginOpen(true);
      return;
    }
    setArticles((prev) => {
      const exists = prev.some((a) => a.id === savedArticle.id);
      if (exists) {
        return prev.map((a) => (a.id === savedArticle.id ? savedArticle : a));
      } else {
        try {
          confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
        } catch (e) {}
        return [savedArticle, ...prev];
      }
    });
    setActiveArticle(savedArticle);
  };

  const handleDeleteArticle = (id: string) => {
    if (!auth.isAdmin) {
      setIsAdminLoginOpen(true);
      return;
    }
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  const handleCloseArticlePage = () => {
    if (typeof window === 'undefined') {
      clearArticleReadingState();
      return;
    }

    if (window.history.state?.leeArticlePage === true) {
      window.history.back();
      return;
    }

    removeArticleHash();
    clearArticleReadingState();
  };

  const handleSelectTab = (tab: AppModuleCategory) => {
    const wasArticlePageOpen = isArticleModalOpen && articlePresentation === 'page';

    if (wasArticlePageOpen) {
      removeArticleHash();
      clearArticleReadingState();
    }

    setActiveTab(tab);
    setSearchQuery('');

    if (wasArticlePageOpen) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  // A page open scrolls to the reader only after its normal-flow DOM is committed.
  useEffect(() => {
    if (!isArticleModalOpen || articlePresentation !== 'page' || !pageOpenScrollPendingRef.current) return;

    pageOpenScrollPendingRef.current = false;
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activeArticle, articlePresentation, isArticleModalOpen]);

  // Browser Back owns the page-close transition and restores the originating list state.
  useEffect(() => {
    const handlePopState = () => {
      if (!isArticleModalOpen || articlePresentation !== 'page') return;
      if (window.history.state?.leeArticlePage === true) return;

      const originTab = articleOriginTabRef.current;
      const originScrollY = articleOriginScrollYRef.current;
      removeArticleHash();
      clearArticleReadingState();

      if (activeTab !== originTab) {
        setActiveTab(originTab);
      }

      window.requestAnimationFrame(() => {
        window.scrollTo({ top: originScrollY, behavior: 'auto' });
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: originScrollY, behavior: 'auto' });
        });
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [activeTab, articlePresentation, isArticleModalOpen]);

  // Support a direct mobile #article/<id> entry without pushing another history entry.
  useEffect(() => {
    const handleArticleHash = () => {
      if (typeof window === 'undefined' || !window.matchMedia('(max-width: 767px)').matches) return;

      const hash = window.location.hash;
      if (!hash.startsWith('#article/')) {
        handledArticleHashRef.current = false;
        return;
      }

      if (isArticleModalOpen || handledArticleHashRef.current) return;

      let articleId = '';
      try {
        articleId = decodeURIComponent(hash.slice('#article/'.length));
      } catch {
        removeArticleHash();
        handledArticleHashRef.current = false;
        return;
      }

      const found = articles.find((article) => article.id === articleId);
      if (!found) {
        removeArticleHash();
        handledArticleHashRef.current = false;
        return;
      }

      handledArticleHashRef.current = true;
      openArticlePage(found, false);
    };

    handleArticleHash();
    window.addEventListener('hashchange', handleArticleHash);
    return () => window.removeEventListener('hashchange', handleArticleHash);
  }, [activeTab, articles, isArticleModalOpen]);

  // Admin login handler with backend fallback
  const handleAdminLogin = async (username: string, pass: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password: pass })
      });
      if (res.ok) {
        const data = await res.json();
        setAuth({
          isLoggedIn: true,
          username: data.user.username,
          role: 'admin',
          isAdmin: true
        });
        try {
          confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
        } catch (e) {}
        return true;
      }
    } catch (err) {
      console.warn('Backend login endpoint unavailable, using local validation:', err);
    }

    // Local fallback if offline or backend cold-starting
    if (username === 'admin' && pass === 'admin') {
      setAuth({
        isLoggedIn: true,
        username: 'admin',
        role: 'admin',
        isAdmin: true
      });
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
      return true;
    }

    return false;
  };

  const handleAdminLogout = () => {
    setAuth({
      isLoggedIn: false,
      username: '',
      role: 'guest',
      isAdmin: false
    });
  };

  const handleAddNewCommit = (newCommit: PlcCommit) => {
    setCommits((prev) => [newCommit, ...prev]);
    try {
      confetti({ particleCount: 50, spread: 50, origin: { y: 0.6 } });
    } catch (e) {}
  };

  const handleAddClip = (newClip: InfoClip) => {
    setClips((prev) => [newClip, ...prev]);
    try {
      confetti({ particleCount: 50, spread: 50, origin: { y: 0.6 } });
    } catch (e) {}
  };

  const handleDeleteClip = (id: string) => {
    setClips((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAddBookmark = (newBookmark: NavBookmark) => {
    setBookmarks((prev) => [newBookmark, ...prev]);
  };

  const handleDeleteBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  };

  const handleAddNewFutureCard = (newCard: FutureCard) => {
    setFutureCards((prev) => [newCard, ...prev]);
    try {
      confetti({ particleCount: 40, spread: 45, origin: { y: 0.6 } });
    } catch (e) {}
  };

  // Filtered by global search if active
  const filteredArticlesBySearch = searchQuery.trim()
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  const isZh = lang === 'zh';
  const isArticlePageOpen = isArticleModalOpen && articlePresentation === 'page' && Boolean(activeArticle);

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark' : ''} bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-200 selection:bg-blue-600 selection:text-white`}>
      
      {/* Top Navbar with Theme, Language, Search and Admin Authentication */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        onOpenNewArticle={handleOpenNewArticle}
        theme={theme}
        onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
        lang={lang}
        onToggleLang={() => setLang(l => l === 'zh' ? 'en' : 'zh')}
        auth={auth}
      />

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {isArticlePageOpen && activeArticle && (
          <ArticleModal
            article={activeArticle}
            isOpen
            isEditing={false}
            presentation="page"
            returnLabel={articleOriginTabRef.current === 'articles_archive'
              ? (isZh ? '返回 LEE的开发日记' : "Back to Lee's Dev Journal")
              : (isZh ? '返回上一页' : 'Back')}
            lang={lang}
            isAdmin={auth.isAdmin}
            onClose={handleCloseArticlePage}
            onSave={handleSaveArticle}
            onDelete={handleDeleteArticle}
          />
        )}

        <div className={isArticlePageOpen ? 'hidden' : undefined}>
        {/* Global Search Results Overlay/View if search active */}
        {searchQuery.trim() ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="text-xs text-zinc-600 dark:text-zinc-400">
                {isZh ? '搜索关键字: ' : 'Search Query: '}
                <strong className="text-blue-600 dark:text-blue-400 font-mono">"{searchQuery}"</strong>
                {isZh ? `（共找到 ${filteredArticlesBySearch.length} 条记录）` : ` (${filteredArticlesBySearch.length} matches found)`}
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 transition-colors cursor-pointer"
              >
                {isZh ? '清除搜索' : 'Clear Search'}
              </button>
            </div>

            {filteredArticlesBySearch.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredArticlesBySearch.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => handleOpenArticle(art)}
                    className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-blue-400 dark:hover:border-blue-600 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 space-y-2.5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 font-medium">
                        {art.category.toUpperCase()}
                      </span>
                      <span className="text-zinc-400 font-mono">{art.readTime} · {art.date}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      {isZh ? art.title : (art.titleEn || art.title)}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                      {isZh ? art.summary : (art.summaryEn || art.summary)}
                    </p>
                    <div className="flex gap-1.5 pt-1">
                      {art.tags.map((t) => (
                        <span key={t} className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center text-zinc-500 text-xs">
                {isZh ? `未找到与 "${searchQuery}" 相关的技术成果，请尝试更换关键词` : `No articles found matching "${searchQuery}"`}
              </div>
            )}
          </div>
        ) : (
          /* Normal Tab Router */
          <>
            {activeTab === 'overview' && (
              <HomeOverview
                articles={articles}
                commits={commits}
                onNavigateTab={handleSelectTab}
                onOpenArticle={handleOpenArticle}
                onOpenPlatformAdvisor={() => setIsPlatformAdvisorOpen(true)}
                onOpenNewArticle={handleOpenNewArticle}
                lang={lang}
                userRole={userRole}
                onToggleRole={setUserRole}
              />
            )}

            {activeTab === 'terminology' && (
              <TerminologyGuide
                articles={articles}
                onNavigateTab={handleSelectTab}
                onOpenArticleById={(articleId) => {
                  const found = articles.find(a => a.id === articleId);
                  if (found) handleOpenArticle(found);
                }}
                lang={lang}
                userRole={userRole}
              />
            )}

            {activeTab === 'projects_works' && (
              <ProjectsWorksHub
                projects={projects}
                articles={articles}
                onOpenArticle={handleOpenArticle}
                onNavigateTab={handleSelectTab}
                lang={lang}
              />
            )}

            {activeTab === 'personal_sites' && (
              <PersonalSitesHub lang={lang} />
            )}

            {activeTab === 'articles_archive' && (
              <ArticlesArchiveHub
                articles={articles}
                onOpenArticle={handleOpenArticle}
                onOpenNewArticle={handleOpenNewArticle}
                lang={lang}
                userRole={userRole}
                isAdmin={auth.isAdmin}
              />
            )}

            {activeTab === 'productivity_ai' && (
              <ProductivityAiHub
                lang={lang}
                articles={articles}
                onOpenArticle={handleOpenArticle}
              />
            )}

            {activeTab === 'edge_ai' && (
              <EdgeAiHub
                lang={lang}
                articles={articles}
                onOpenArticle={handleOpenArticle}
              />
            )}

            {activeTab === 'ai_it' && (
              <AiItHub
                lang={lang}
                articles={articles}
                onOpenArticle={handleOpenArticle}
              />
            )}

            {activeTab === 'plc' && (
              <PlcOpennessHub
                articles={articles}
                commits={commits}
                blocks={blocks}
                onOpenArticle={handleOpenArticle}
                onOpenNewArticle={handleOpenNewArticle}
                onAddNewCommit={handleAddNewCommit}
              />
            )}

            {activeTab === 'scada' && (
              <ScadaPipelineDemo
                articles={articles}
                onOpenArticle={handleOpenArticle}
                onOpenNewArticle={handleOpenNewArticle}
              />
            )}

            {activeTab === 'digital_twin' && (
              <DigitalTwinHub
                articles={articles}
                onOpenArticle={handleOpenArticle}
                onOpenNewArticle={handleOpenNewArticle}
                lang={lang}
                userRole={userRole}
              />
            )}

            {activeTab === 'erp_cloud' && (
              <ErpCloudHub
                articles={articles}
                onOpenArticle={handleOpenArticle}
                onOpenNewArticle={handleOpenNewArticle}
                lang={lang}
                userRole={userRole}
              />
            )}

            {activeTab === 'mes' && (
              <MesAiInsights
                articles={articles}
                onOpenArticle={handleOpenArticle}
                onOpenNewArticle={handleOpenNewArticle}
              />
            )}

            {activeTab === 'embedded' && (
              <EmbeddedHardwareHub
                articles={articles}
                projects={projects}
                onOpenArticle={handleOpenArticle}
                onOpenNewArticle={handleOpenNewArticle}
              />
            )}

            {activeTab === 'intelligence' && (
              <IntelligenceHub
                clips={clips}
                onAddClip={handleAddClip}
                onDeleteClip={handleDeleteClip}
                onNavigateTab={handleSelectTab}
                lang={lang}
                userRole={userRole}
              />
            )}

            {activeTab === 'navigation' && (
              <NavigationDirectory
                bookmarks={bookmarks}
                onAddBookmark={handleAddBookmark}
                onDeleteBookmark={handleDeleteBookmark}
                lang={lang}
              />
            )}

            {activeTab === 'future' && (
              <FutureLab
                cards={futureCards}
                onAddNewCard={handleAddNewFutureCard}
              />
            )}
          </>
        )}
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-zinc-950/80 border-t border-zinc-200 dark:border-zinc-800 py-6 text-zinc-500 text-xs mt-auto transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-center sm:text-left">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-zinc-900 dark:text-zinc-100 font-bold">
              {isZh ? 'Lee的胡闹工房' : "Lee's Mischief Workshop"}
            </span>
            <span className="text-zinc-400 hidden sm:inline">•</span>
            <span className="text-zinc-600 dark:text-zinc-400">
              {isZh ? '分享我的笔记，我的见解，我的成果。' : 'Sharing my notes, insights, and achievements.'}
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <a
              href={import.meta.env.VITE_GITHUB_URL || 'https://github.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-semibold transition-all border border-zinc-200/80 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600 shadow-xs cursor-pointer group"
              title="GitHub Profile & Repositories"
            >
              <Github className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300 group-hover:text-black dark:group-hover:text-white transition-colors" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300" />
            </a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {isArticleModalOpen && articlePresentation === 'modal' && (
        <ArticleModal
          article={activeArticle}
          isOpen
          isEditing={isArticleEditing}
          presentation="modal"
          lang={lang}
          isAdmin={auth.isAdmin}
          onClose={clearArticleReadingState}
          onSave={handleSaveArticle}
          onDelete={handleDeleteArticle}
        />
      )}

      <PlatformAdvisorModal
        isOpen={isPlatformAdvisorOpen}
        onClose={() => setIsPlatformAdvisorOpen(false)}
      />

      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        auth={auth}
        onLogin={handleAdminLogin}
        onLogout={handleAdminLogout}
        lang={lang}
      />

      {/* Floating AI Search & Knowledge Assistant Bubble */}
      <AiAssistantBubble
        articles={articles}
        onNavigateTab={handleSelectTab}
        onOpenArticleById={(articleId) => {
          const found = articles.find(a => a.id === articleId);
          if (found) {
            handleOpenArticle(found);
          }
        }}
        lang={lang}
        userRole={userRole}
      />

    </div>
  );
}

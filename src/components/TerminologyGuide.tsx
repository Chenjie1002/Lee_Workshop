import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { AppLanguage, Article, ModuleCategory, UserRole } from '../types';
import { StackArticleDirectory } from './terminology/StackArticleDirectory';
import { StackDecisionGuide } from './terminology/StackDecisionGuide';
import { StackOverlapMatrix } from './terminology/StackOverlapMatrix';
import { StackReferenceModel } from './terminology/StackReferenceModel';
import { StackScenarios } from './terminology/StackScenarios';

type TerminologyView = 'home' | 'reference' | 'articles' | 'overlap' | 'decision' | 'scenarios';
type FocusedTerminologyView = Exclude<TerminologyView, 'home'>;

interface TerminologyGuideProps {
  articles: Article[];
  onNavigateTab: (tab: ModuleCategory) => void;
  onOpenArticleById: (articleId: string) => void;
  lang: AppLanguage;
  userRole: UserRole;
}

const destinations: Array<{
  id: FocusedTerminologyView;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
}> = [
  {
    id: 'reference',
    titleZh: '工业层级怎么分',
    titleEn: 'How the industrial layers fit together',
    descriptionZh: '先看 ISA-95 基准层级，再理解边缘与云为什么是跨层扩展。',
    descriptionEn: 'Start with the ISA-95 baseline, then see why edge and cloud extend across layers.'
  },
  {
    id: 'articles',
    titleZh: '继续阅读相关文章',
    titleEn: 'Continue with related articles',
    descriptionZh: '按已有的工业栈绑定找到对应手记，并保留跨域关系。',
    descriptionEn: 'Find notes through their existing industrial-stack bindings and cross-domain relationships.'
  },
  {
    id: 'overlap',
    titleZh: '不同系统会做哪些相似的事',
    titleEn: 'Where system capabilities overlap',
    descriptionZh: '用能力矩阵比较相似职责，回到责任、时序和失败后果判断。',
    descriptionEn: 'Compare similar capabilities through responsibility, timing, and failure consequences.'
  },
  {
    id: 'decision',
    titleZh: '怎么判断该由谁负责',
    titleEn: 'How to decide who should own it',
    descriptionZh: '用五个简单问题厘清责任边界，而不是给产品硬贴层级。',
    descriptionEn: 'Use five simple questions to clarify ownership instead of forcing a product into a layer.'
  },
  {
    id: 'scenarios',
    titleZh: '五种常见协作场景',
    titleEn: 'Five common collaboration scenarios',
    descriptionZh: '沿着报警、配方、数据、AI 和控制命令看责任如何穿过接口。',
    descriptionEn: 'Trace responsibility across interfaces through alarms, recipes, data, AI, and commands.'
  }
];

export const TerminologyGuide: React.FC<TerminologyGuideProps> = ({
  articles,
  onOpenArticleById,
  lang
}) => {
  const [activeView, setActiveView] = useState<TerminologyView>('home');
  const isZh = lang === 'zh';

  return (
    <main id="terminology-guide" className="min-w-0 space-y-6 text-zinc-900 transition-colors animate-fadeIn dark:text-zinc-100">
      {activeView === 'home' ? (
        <section id="terminology-home" className="space-y-6" aria-labelledby="terminology-home-title">
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
            <div className="flex items-start gap-3 border-b border-zinc-100 pb-5 dark:border-zinc-800">
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-2.5 text-blue-600 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="max-w-3xl space-y-2">
                <div className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300">
                  {isZh ? '工业栈通识地图' : 'Industrial stack primer'}
                </div>
                <h1 id="terminology-home-title" className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
                  {isZh ? '术语通识：先找到问题所在，再看系统边界' : 'Industrial terminology: locate the problem before choosing a boundary'}
                </h1>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
                  {isZh
                    ? '这里把工业层级、系统能力、责任判断和协作场景拆成几条短路径。你可以从最接近当前问题的入口开始，逐步建立清晰的工业架构地图。'
                    : 'This guide separates industrial layers, system capabilities, ownership questions, and collaboration scenarios into short paths. Start with the entry closest to your question and build a clearer architecture map step by step.'}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {destinations.map((destination, index) => (
                <button
                  key={destination.id}
                  type="button"
                  data-testid="terminology-destination"
                  onClick={() => setActiveView(destination.id)}
                  className="group flex min-h-32 items-start justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-5 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/60 dark:border-zinc-800 dark:bg-zinc-950/40 dark:hover:border-blue-800 dark:hover:bg-blue-950/25"
                >
                  <span className="min-w-0">
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">{String(index + 1).padStart(2, '0')}</span>
                    <span className="mt-2 block text-lg font-bold leading-snug text-zinc-900 dark:text-zinc-100">
                      {isZh ? destination.titleZh : destination.titleEn}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
                      {isZh ? destination.descriptionZh : destination.descriptionEn}
                    </span>
                  </span>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-blue-600 transition-transform group-hover:translate-x-1 dark:text-blue-300" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          <button
            type="button"
            data-testid="terminology-back"
            onClick={() => setActiveView('home')}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-blue-700 dark:hover:text-blue-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{isZh ? '返回术语通识' : 'Back to terminology'}</span>
          </button>

          {activeView === 'reference' && <StackReferenceModel lang={lang} />}
          {activeView === 'articles' && (
            <StackArticleDirectory articles={articles} lang={lang} onOpenArticleById={onOpenArticleById} />
          )}
          {activeView === 'overlap' && <StackOverlapMatrix lang={lang} />}
          {activeView === 'decision' && <StackDecisionGuide lang={lang} />}
          {activeView === 'scenarios' && <StackScenarios lang={lang} />}
        </div>
      )}
    </main>
  );
};

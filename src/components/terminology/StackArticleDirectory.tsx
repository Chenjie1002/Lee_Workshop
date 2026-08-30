import React from 'react';
import { ArrowUpRight, BookOpen, Layers } from 'lucide-react';
import { AppLanguage, Article } from '../../types';
import { getArticlesForStackNode, STACK_NODES } from '../../data/stackArchitecture';

interface StackArticleDirectoryProps {
  articles: Article[];
  lang: AppLanguage;
  onOpenArticleById: (articleId: string) => void;
}

const nodeKindLabel = (kind: 'standard' | 'extension' | 'cross_domain', isZh: boolean) => {
  if (kind === 'standard') return isZh ? '标准层级' : 'Standards level';
  if (kind === 'extension') return isZh ? '扩展平面' : 'Extension plane';
  return isZh ? '跨域实践' : 'Cross-domain practice';
};

export const StackArticleDirectory: React.FC<StackArticleDirectoryProps> = ({
  articles,
  lang,
  onOpenArticleById
}) => {
  const isZh = lang === 'zh';
  const groupedArticles = STACK_NODES.map((node) => ({
    node,
    articles: getArticlesForStackNode(articles, node.id)
  })).filter((group) => group.articles.length > 0);

  return (
    <section id="stack-article-directory" className="min-w-0 space-y-5" aria-labelledby="stack-article-directory-title">
      <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
        <div className="flex items-start gap-3 border-b border-zinc-100 pb-5 dark:border-zinc-800">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-2.5 text-blue-600 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300">
              {isZh ? '按现有绑定查找' : 'Browse existing bindings'}
            </div>
            <h1 id="stack-article-directory-title" className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              {isZh ? '继续阅读相关文章' : 'Continue with related articles'}
            </h1>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
              {isZh
                ? '这里按现有工业栈节点整理手记；同一篇文章出现在多个分组时，表示它本来就跨越这些职责边界。'
                : 'These notes are grouped by their existing industrial-stack bindings. When an article appears in more than one group, it reflects an existing cross-boundary relationship.'}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-5">
          {groupedArticles.map(({ node, articles: nodeArticles }) => (
            <section key={node.id} className="rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-950/40" aria-labelledby={`article-group-${node.id}`}>
              <div className="flex items-start gap-3 border-b border-zinc-200/80 pb-3 dark:border-zinc-800/80">
                <Layers className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-300" />
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    {nodeKindLabel(node.kind, isZh)}
                  </div>
                  <h2 id={`article-group-${node.id}`} className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                    {isZh ? node.nameZh : node.nameEn}
                  </h2>
                </div>
                <span className="ml-auto shrink-0 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {nodeArticles.length} {isZh ? '篇' : nodeArticles.length === 1 ? 'article' : 'articles'}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2">
                {nodeArticles.map((article) => (
                  <button
                    key={`${node.id}-${article.id}`}
                    type="button"
                    onClick={() => onOpenArticleById(article.id)}
                    className="flex min-h-11 items-start gap-2 rounded-xl border border-zinc-200 bg-white p-3 text-left text-sm font-medium leading-relaxed text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-950/30"
                  >
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{isZh ? article.title : article.titleEn || article.title}</span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};

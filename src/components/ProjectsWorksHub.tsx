import React, { useMemo } from 'react';
import { ArrowUpRight, Box, Cpu, ExternalLink, Layers3, Radio, Wrench } from 'lucide-react';
import { AppLanguage, Article, HardwareProject, ModuleCategory } from '../types';

interface ProjectsWorksHubProps {
  projects: HardwareProject[];
  articles: Article[];
  onOpenArticle: (article: Article) => void;
  onNavigateTab: (tab: ModuleCategory) => void;
  lang: AppLanguage;
}

const statusLabels: Record<HardwareProject['status'], { zh: string; en: string }> = {
  'Mass Production': { zh: '量产中', en: 'Mass Production' },
  Testing: { zh: '测试中', en: 'Testing' },
  Prototype: { zh: '原型', en: 'Prototype' },
  'Design Done': { zh: '设计完成', en: 'Design Done' }
};

const projectTypeLabels: Record<HardwareProject['type'], { zh: string; en: string }> = {
  custom_designed: { zh: '自主设计', en: 'Custom designed' },
  opensource_derivative: { zh: '开源深度二次开发', en: 'Open-source derivative' }
};

export const ProjectsWorksHub: React.FC<ProjectsWorksHubProps> = ({
  projects,
  articles,
  onOpenArticle,
  onNavigateTab,
  lang
}) => {
  const isZh = lang === 'zh';
  const workArticles = useMemo(
    () => articles.filter((article) => {
      const outcomes = article.valueOutcomes;
      return Boolean(outcomes && Object.values(outcomes).some((value) => typeof value === 'string' && Boolean(value.trim())));
    }),
    [articles]
  );

  return (
    <div className="min-w-0 space-y-8 text-zinc-900 dark:text-zinc-100">
      <header className="min-w-0 rounded-3xl border border-zinc-200 bg-gradient-to-br from-zinc-50 via-blue-50/30 to-white p-6 shadow-xs dark:border-zinc-800 dark:from-zinc-900 dark:via-zinc-900/80 dark:to-zinc-900 sm:p-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300">
            <Layers3 className="h-3.5 w-3.5" />
            <span>{isZh ? '项目与作品 // 已有记录的聚合视图' : 'PROJECTS & WORKS // EXISTING RECORDS'}</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl lg:text-4xl">
            {isZh ? '项目与作品' : 'Projects & Works'}
          </h1>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {isZh
              ? '这里只汇总已有的硬件项目记录，以及带有现成价值说明的开发日记；页面不新增未记录的成果、指标或项目状态。'
              : 'This view only aggregates existing hardware project records and development journal entries with recorded outcomes; it does not add achievements, metrics, or statuses.'}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            <Box className="h-4 w-4 text-blue-500" />
            <span>{isZh ? '硬件项目记录' : 'Hardware project records'}</span>
          </div>
          <div className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white">{projects.length}</div>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            <Radio className="h-4 w-4 text-emerald-500" />
            <span>{isZh ? '带价值说明的开发日记' : 'Journal works with outcomes'}</span>
          </div>
          <div className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white">{workArticles.length}</div>
        </div>
      </div>

      <section aria-labelledby="projects-works-hardware" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
              {isZh ? 'Hardware Projects' : 'Hardware Projects'}
            </p>
            <h2 id="projects-works-hardware" className="mt-1 text-xl font-bold text-zinc-900 dark:text-white sm:text-2xl">
              {isZh ? '硬件项目记录' : 'Recorded hardware projects'}
            </h2>
          </div>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
          {projects.map((project) => {
            const status = statusLabels[project.status];
            const projectType = projectTypeLabels[project.type];
            return (
              <article key={project.id} className="min-w-0 space-y-5 rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex min-w-0 items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 font-medium text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300">
                        {isZh ? projectType.zh : projectType.en}
                      </span>
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                        {isZh ? status.zh : status.en}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-zinc-900 dark:text-white sm:text-xl">
                      {isZh ? project.title : (project.titleEn || project.title)}
                    </h3>
                  </div>
                  <Wrench className="mt-1 h-5 w-5 shrink-0 text-zinc-400" aria-hidden="true" />
                </div>

                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {isZh ? project.description : (project.descriptionEn || project.description)}
                </p>

                <dl className="grid grid-cols-1 gap-3 border-y border-zinc-100 py-4 text-sm dark:border-zinc-800 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">MCU</dt>
                    <dd className="mt-1 break-words font-mono text-zinc-800 dark:text-zinc-200">{project.mcu}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{isZh ? '供电' : 'Power input'}</dt>
                    <dd className="mt-1 break-words text-zinc-800 dark:text-zinc-200">{project.specs.voltage}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{isZh ? '尺寸' : 'Dimensions'}</dt>
                    <dd className="mt-1 break-words text-zinc-800 dark:text-zinc-200">{project.specs.dimensions}</dd>
                  </div>
                  {project.specs.samplingRate && (
                    <div>
                      <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{isZh ? '采样信息' : 'Sampling'}</dt>
                      <dd className="mt-1 break-words text-zinc-800 dark:text-zinc-200">{project.specs.samplingRate}</dd>
                    </div>
                  )}
                </dl>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    <Cpu className="h-4 w-4 text-blue-500" />
                    <span>{isZh ? '接口与固件' : 'Interfaces & firmware'}</span>
                  </div>
                  <ul className="space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-600 marker:text-blue-500 dark:text-zinc-400">
                    {project.specs.interfaces.map((item) => <li key={item}>{item}</li>)}
                    <li>{project.firmwareStack}</li>
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-zinc-100 px-2 py-1 text-[11px] font-mono text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="projects-works-journal" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
              {isZh ? 'Development Journal' : 'Development Journal'}
            </p>
            <h2 id="projects-works-journal" className="mt-1 text-xl font-bold text-zinc-900 dark:text-white sm:text-2xl">
              {isZh ? '开发日记中的作品线索' : 'Works documented in the journal'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('articles_archive')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            <span>{isZh ? '查看全部开发日记' : 'View the full journal'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
          {workArticles.map((article) => {
            const title = isZh ? article.title : (article.titleEn || article.title);
            const summary = isZh ? article.summary : (article.summaryEn || article.summary);
            const outcomes = [
              { label: isZh ? '视觉呈现' : 'Visual', value: isZh ? article.valueOutcomes?.visualAesthetic : (article.valueOutcomes?.visualAestheticEn || article.valueOutcomes?.visualAesthetic) },
              { label: isZh ? '效率收益' : 'Efficiency', value: isZh ? article.valueOutcomes?.efficiencyGain : (article.valueOutcomes?.efficiencyGainEn || article.valueOutcomes?.efficiencyGain) },
              { label: isZh ? '管理规范' : 'Governance', value: isZh ? article.valueOutcomes?.managementRigor : (article.valueOutcomes?.managementRigorEn || article.valueOutcomes?.managementRigor) }
            ].filter((item): item is { label: string; value: string } => Boolean(item.value?.trim()));

            return (
              <article key={article.id} className="min-w-0 rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono uppercase">{article.category}</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-zinc-900 dark:text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{summary}</p>
                  <div className="space-y-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    {outcomes.map((outcome) => (
                      <div key={outcome.label} className="grid grid-cols-[auto_1fr] gap-3 text-sm">
                        <span className="font-semibold text-zinc-700 dark:text-zinc-300">{outcome.label}</span>
                        <span className="text-zinc-600 dark:text-zinc-400">{outcome.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  <span>{isZh ? '在开发日记中阅读' : 'Read in the journal'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

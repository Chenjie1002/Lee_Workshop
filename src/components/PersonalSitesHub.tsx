import React from 'react';
import { Globe2, ShieldCheck } from 'lucide-react';
import { AppLanguage } from '../types';

interface PersonalSitesHubProps {
  lang: AppLanguage;
}

export const PersonalSitesHub: React.FC<PersonalSitesHubProps> = ({ lang }) => {
  const isZh = lang === 'zh';

  return (
    <div className="min-w-0 space-y-8 text-zinc-900 dark:text-zinc-100">
      <header className="min-w-0 rounded-3xl border border-zinc-200 bg-gradient-to-br from-zinc-50 via-blue-50/30 to-white p-6 shadow-xs dark:border-zinc-800 dark:from-zinc-900 dark:via-zinc-900/80 dark:to-zinc-900 sm:p-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300">
            <Globe2 className="h-3.5 w-3.5" />
            <span>{isZh ? '我的其他站点 // 已核验入口' : 'MY OTHER SITES // VERIFIED ENTRY POINTS'}</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl lg:text-4xl">
            {isZh ? '我的其他站点' : 'My Other Sites'}
          </h1>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {isZh
              ? '这里用于聚合 Lee 亲自确认过的其他站点入口；在链接完成核验前，页面保持为空。'
              : 'This hub is for other sites that Lee has personally verified; it stays empty until those links are checked.'}
          </p>
        </div>
      </header>

      <section aria-labelledby="personal-sites-empty" className="rounded-3xl border border-dashed border-zinc-300 bg-white p-8 shadow-2xs dark:border-zinc-700 dark:bg-zinc-900 sm:p-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300">
            <Globe2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 id="personal-sites-empty" className="text-xl font-bold text-zinc-900 dark:text-white sm:text-2xl">
            {isZh ? '暂未发布其他站点链接' : 'No other site links have been published yet'}
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {isZh
              ? '链接会在 Lee 完成核验后显示。当前不展示猜测的个人主页、社交账号或示例地址。'
              : 'Links will appear after Lee verifies them. Guessed profiles, social accounts, and example addresses are not shown here.'}
          </p>
          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>{isZh ? '仅显示已核验的真实入口' : 'Only verified, real entry points will be shown'}</span>
          </div>
        </div>
      </section>
    </div>
  );
};

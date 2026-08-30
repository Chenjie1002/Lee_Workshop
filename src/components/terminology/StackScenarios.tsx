import React from 'react';
import { ArrowRight, Compass, ShieldAlert } from 'lucide-react';
import { AppLanguage, StackRoleId, StackScenario } from '../../types';
import {
  STACK_EVIDENCE_CLASS_LABELS,
  STACK_ROLE_RECORDS,
  STACK_SCENARIOS
} from '../../data/stackArchitecture';

interface StackScenariosProps {
  lang: AppLanguage;
}

const roleLabel = (roleId: StackRoleId, isZh: boolean) => {
  const role = STACK_ROLE_RECORDS.find((item) => item.roleId === roleId);
  return role ? (isZh ? role.labelZh : role.labelEn) : roleId;
};

const evidenceLabel = (evidenceClass: keyof typeof STACK_EVIDENCE_CLASS_LABELS, isZh: boolean) =>
  isZh ? STACK_EVIDENCE_CLASS_LABELS[evidenceClass].zh : STACK_EVIDENCE_CLASS_LABELS[evidenceClass].en;

const ScenarioCard: React.FC<{ scenario: StackScenario; isZh: boolean }> = ({ scenario, isZh }) => (
  <article data-testid="stack-scenario-card" className="min-w-0 rounded-2xl border border-zinc-200/90 bg-zinc-50/80 p-5 dark:border-zinc-800 dark:bg-zinc-950/40">
    <div className="flex items-start gap-3 border-b border-zinc-200/80 pb-4 dark:border-zinc-800/80">
      <div className="rounded-xl border border-violet-200 bg-violet-50 p-2 text-violet-600 dark:border-violet-900 dark:bg-violet-950/50 dark:text-violet-300">
        <Compass className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{isZh ? scenario.titleZh : scenario.titleEn}</h2>
        <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">{isZh ? scenario.summaryZh : scenario.summaryEn}</p>
      </div>
    </div>

    <div className="mt-4 space-y-2.5">
      {scenario.steps.map((step, index) => (
        <div key={`${scenario.id}-${step.roleId}-${index}`} className="flex min-w-0 items-start gap-2.5">
          <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700 dark:bg-violet-950/70 dark:text-violet-200">
              {index + 1}
            </span>
            {index < scenario.steps.length - 1 && <ArrowRight className="h-4 w-4 text-zinc-300 dark:text-zinc-600" aria-hidden="true" />}
          </div>
          <div className="min-w-0 flex-1 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-bold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                {roleLabel(step.roleId, isZh)}
              </span>
              <span className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{isZh ? step.titleZh : step.titleEn}</span>
              <span className="text-xs font-mono text-zinc-400">{evidenceLabel(step.evidenceClass, isZh)}</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{isZh ? step.descriptionZh : step.descriptionEn}</p>
          </div>
        </div>
      ))}
    </div>

    {scenario.safetyNote && (
      <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50/80 p-3 text-sm leading-relaxed text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <div className="mb-0.5 font-bold">{isZh ? '安全边界' : 'Safety boundary'}</div>
          <div>{isZh ? scenario.safetyNote.zh : scenario.safetyNote.en}</div>
        </div>
      </div>
    )}
  </article>
);

export const StackScenarios: React.FC<StackScenariosProps> = ({ lang }) => {
  const isZh = lang === 'zh';

  return (
    <section id="stack-scenarios" className="min-w-0 space-y-5" aria-labelledby="stack-scenarios-title">
      <div className="rounded-3xl border border-violet-200/80 bg-violet-50/30 p-6 shadow-sm dark:border-violet-900/60 dark:bg-violet-950/15 sm:p-8">
        <div className="mb-5 flex items-start gap-3 border-b border-violet-200/80 pb-5 dark:border-violet-900/60">
          <div className="rounded-xl border border-violet-200 bg-white/80 p-2.5 text-violet-600 dark:border-violet-900 dark:bg-zinc-900/70 dark:text-violet-300">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300">
              {isZh ? '五种常见协作场景' : 'Five common collaboration scenarios'}
            </div>
            <h1 id="stack-scenarios-title" className="text-2xl font-extrabold text-zinc-900 dark:text-white sm:text-3xl">
              {isZh ? '五种常见协作场景' : 'Five common collaboration scenarios'}
            </h1>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
              {isZh
                ? '看责任如何穿过接口，而不是把系统排成单行。报警、配方/设定值、数据存储、分析/AI 和控制命令都可能跨越多个角色；每一步都要保留授权、验证和安全边界。'
                : 'Trace responsibility across interfaces instead of forcing a single line. Alarms, recipes/setpoints, storage, analytics/AI, and control commands can cross several roles; every step must retain authorization, validation, and safety boundaries.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {STACK_SCENARIOS.map((scenario) => (
            <ScenarioCard key={scenario.id} scenario={scenario} isZh={isZh} />
          ))}
        </div>
      </div>
    </section>
  );
};

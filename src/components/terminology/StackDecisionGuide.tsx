import React from 'react';
import { Database, GitBranch, ShieldAlert, Target } from 'lucide-react';
import { AppLanguage } from '../../types';
import {
  STACK_DECISION_AXES,
  STACK_EVIDENCE_CLASS_LABELS
} from '../../data/stackArchitecture';

interface StackDecisionGuideProps {
  lang: AppLanguage;
}

const axisIcons = [ClockIcon, Target, GitBranch, ShieldAlert, Database];

function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

const evidenceLabel = (evidenceClass: keyof typeof STACK_EVIDENCE_CLASS_LABELS, isZh: boolean) =>
  isZh ? STACK_EVIDENCE_CLASS_LABELS[evidenceClass].zh : STACK_EVIDENCE_CLASS_LABELS[evidenceClass].en;

export const StackDecisionGuide: React.FC<StackDecisionGuideProps> = ({ lang }) => {
  const isZh = lang === 'zh';

  return (
    <section id="stack-decision-guide" className="space-y-5" aria-labelledby="stack-decision-title">
      <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
        <div className="flex items-start gap-3 border-b border-zinc-100 pb-5 dark:border-zinc-800">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-amber-600 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
            <Target className="h-5 w-5" />
          </div>
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
              {isZh ? '怎么判断该由谁负责' : 'How to decide who should own it'}
            </div>
            <h1 id="stack-decision-title" className="text-2xl font-extrabold text-zinc-900 dark:text-white sm:text-3xl">
              {isZh ? '先问五个简单问题，再看该由谁负责' : 'Ask five simple questions before assigning responsibility'}
            </h1>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
              {isZh
                ? '这些轴是工程判断工具，不是给产品名称重新贴固定层级。它们帮助团队把能力、责任、数据路径和失败后果分开讨论。'
                : 'These axes are engineering decision tools, not a way to assign fixed levels to product names. They separate capability, responsibility, data path, and failure consequence.'}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">
          {STACK_DECISION_AXES.map((axis, index) => {
            const Icon = axisIcons[index] || Target;
            return (
              <article key={axis.id} className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
                <div className="flex items-start justify-between gap-2">
                  <Icon className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-300" />
                  <span className="text-xs font-mono text-amber-700 dark:text-amber-300">{evidenceLabel(axis.evidenceClass, isZh)}</span>
                </div>
                <h2 className="mt-3 text-lg font-bold text-zinc-900 dark:text-zinc-100">{isZh ? axis.labelZh : axis.labelEn}</h2>
                <p className="mt-1.5 text-sm font-semibold leading-relaxed text-zinc-700 dark:text-zinc-200 sm:text-base">{isZh ? axis.questionZh : axis.questionEn}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">{isZh ? axis.guidanceZh : axis.guidanceEn}</p>
              </article>
            );
          })}
        </div>
      </div>

    </section>
  );
};

import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Cloud,
  Cpu,
  Factory,
  Layers,
  Radio,
  ShieldCheck,
  Sparkles,
  Waypoints,
  Zap
} from 'lucide-react';
import { AppLanguage, StackArchitectureNode } from '../../types';
import {
  STACK_AUTHOR_VIEW,
  STACK_EVIDENCE_CLASS_LABELS,
  STACK_NODES,
  STACK_SOURCES,
  STACK_VENDOR_CONTEXT
} from '../../data/stackArchitecture';

interface StackReferenceModelProps {
  lang: AppLanguage;
}

const nodeIcon = (node: StackArchitectureNode) => {
  switch (node.id) {
    case 'physical_process':
      return Radio;
    case 'sensing_actuation':
      return Zap;
    case 'control_supervision':
      return Cpu;
    case 'manufacturing_operations':
      return Factory;
    case 'business_planning':
      return Building2;
    case 'edge_intelligence':
      return Waypoints;
    case 'industrial_cloud_ai':
      return Cloud;
    default:
      return Layers;
  }
};

const evidenceClasses = (evidenceClass: StackArchitectureNode['purpose']['evidenceClass'], isZh: boolean) =>
  isZh ? STACK_EVIDENCE_CLASS_LABELS[evidenceClass].zh : STACK_EVIDENCE_CLASS_LABELS[evidenceClass].en;

export const StackReferenceModel: React.FC<StackReferenceModelProps> = ({
  lang
}) => {
  const isZh = lang === 'zh';
  const standardNodes = STACK_NODES.filter((node) => node.kind === 'standard');
  const extensionNodes = STACK_NODES.filter((node) => node.kind === 'extension');
  const crossDomainNode = STACK_NODES.find((node) => node.kind === 'cross_domain');
  const isaSource = STACK_SOURCES.find((source) => source.id === 'isa95_official');
  const vendorSources = STACK_SOURCES.filter((source) => STACK_VENDOR_CONTEXT.statement.sourceIds?.includes(source.id));

  const renderNodeCard = (node: StackArchitectureNode) => {
    const Icon = nodeIcon(node);
    const fieldRows = [
      { labelZh: '目的', labelEn: 'Purpose', value: node.purpose },
      { labelZh: '范围', labelEn: 'Scope', value: node.scope },
      { labelZh: '典型时间尺度', labelEn: 'Typical time horizon', value: node.typicalTimeHorizon },
      { labelZh: '权威边界', labelEn: 'Authority boundary', value: node.authorityBoundary },
      { labelZh: '失败后果', labelEn: 'Failure consequence', value: node.failureConsequence }
    ];

    return (
      <article
        key={node.id}
        className="flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
      >
        <div className="flex items-start justify-between gap-3 border-b border-zinc-200/80 pb-3 dark:border-zinc-800/80">
          <div className="flex min-w-0 items-start gap-2.5">
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-2 text-blue-600 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-2 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                <span>{isZh ? `Level ${node.standardLevel}` : `Level ${node.standardLevel}`}</span>
                <span className="font-normal opacity-70">· {evidenceClasses(node.purpose.evidenceClass, isZh)}</span>
              </div>
              <h3 className="text-base font-bold leading-snug text-zinc-900 dark:text-zinc-100 sm:text-lg">
                {isZh ? node.nameZh : node.nameEn}
              </h3>
            </div>
          </div>
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
        </div>

        <dl className="mt-3 space-y-2.5">
          {fieldRows.map((field) => (
            <div key={field.labelEn}>
              <dt className="text-xs font-bold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                {isZh ? field.labelZh : field.labelEn}
              </dt>
              <dd className="mt-0.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
                {isZh ? field.value.zh : field.value.en}
              </dd>
            </div>
          ))}
        </dl>

      </article>
    );
  };

  return (
    <section id="stack-reference-model" className="min-w-0 space-y-5" aria-labelledby="stack-reference-title">
      <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
        <div className="flex flex-col gap-4 border-b border-zinc-100 pb-5 dark:border-zinc-800 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300">
              <Layers className="h-3.5 w-3.5" />
              <span>{isZh ? '标准基准 + AI 时代扩展' : 'Standards baseline + AI-era extensions'}</span>
            </div>
            <h1 id="stack-reference-title" className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              {isZh ? 'ISA-95 五级基准，不把扩展平面伪装成新层级' : 'ISA-95 five-level baseline without turning extensions into new levels'}
            </h1>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
              {isZh
                ? 'ISA-95 以活动和职责为中心，基准是 Level 0–4。Edge 与 Cloud 是跨层部署和协同的非编号扩展平面；SCADA 也应按实际功能判断，而不是按产品名称硬贴层级。'
                : 'ISA-95 is activity- and responsibility-oriented, with Levels 0–4 as the baseline. Edge and Cloud are non-numbered extension planes for cross-layer deployment and coordination; SCADA must be classified by function, not product label.'}
            </p>
          </div>
          {isaSource && (
            <a
              href={isaSource.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200"
            >
              <span>{isZh ? isaSource.labelZh : isaSource.labelEn}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">
          {standardNodes.map(renderNodeCard)}
        </div>
      </div>

      <div className="rounded-3xl border border-cyan-200/80 bg-cyan-50/40 p-6 shadow-sm dark:border-cyan-900/60 dark:bg-cyan-950/20 sm:p-8">
        <div className="mb-5 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-wide text-cyan-700 dark:border-cyan-900 dark:bg-zinc-900/40 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{isZh ? '非编号扩展平面' : 'Non-numbered extension planes'}</span>
          </div>
          <h2 className="text-xl font-extrabold text-zinc-900 dark:text-white sm:text-2xl">
            {isZh ? 'AI 时代的能力会跨层，但标准基准不被改写' : 'AI-era capabilities can span layers without rewriting the baseline'}
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
            {isZh
              ? '扩展平面描述部署和协同方式，不增加 ISA-95 的标准编号。能力最终归属仍由时延、权威、范围、失败后果和数据生命周期决定。'
              : 'Extension planes describe deployment and coordination patterns; they do not add ISA-95 numbers. Ownership still depends on time scale, authority, scope, failure consequence, and data lifecycle.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {extensionNodes.map((node) => (
            <div key={node.id} className="rounded-2xl border border-cyan-200/80 bg-white/80 p-5 dark:border-cyan-900/60 dark:bg-zinc-900/70">
              <div className="mb-3 flex items-start justify-between gap-3 border-b border-cyan-100 pb-3 dark:border-cyan-900/60">
                <div className="flex items-start gap-2.5">
                  {React.createElement(nodeIcon(node), { className: 'mt-0.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-300' })}
                  <div>
                    <div className="mb-1 inline-flex rounded-full bg-cyan-100 px-2 py-0.5 text-xs font-bold text-cyan-700 dark:bg-cyan-950/70 dark:text-cyan-300">
                      {isZh ? '非编号 · 不是 ISA-95 层级' : 'Non-numbered · not an ISA-95 level'}
                    </div>
                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 sm:text-lg">
                      {isZh ? node.nameZh : node.nameEn}
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono text-cyan-700 dark:text-cyan-300">{evidenceClasses(node.purpose.evidenceClass, isZh)}</span>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
                {[node.purpose, node.scope, node.typicalTimeHorizon, node.authorityBoundary, node.failureConsequence].map((copy, index) => (
                  <p key={index}>{isZh ? copy.zh : copy.en}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {crossDomainNode && (
          <div className="mt-4 rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-5 dark:border-zinc-700 dark:bg-zinc-900/50">
            <div className="mb-2 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-zinc-500" />
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 sm:text-lg">
                {isZh ? '跨域文章透镜：不强行归入单一层级' : 'Cross-domain article lens: do not force one level'}
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
              {isZh ? crossDomainNode.purpose.zh : crossDomainNode.purpose.en}
            </p>
          </div>
        )}

        <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/90 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
          <div className="mb-2 flex items-center gap-2 text-amber-800 dark:text-amber-200">
            <Sparkles className="h-4 w-4" />
            <h3 className="text-base font-bold sm:text-lg">{isZh ? STACK_AUTHOR_VIEW.titleZh : STACK_AUTHOR_VIEW.titleEn}</h3>
            <span className="rounded-full bg-amber-200/70 px-2 py-0.5 text-xs font-mono font-bold text-amber-800 dark:bg-amber-900/70 dark:text-amber-200">
              {isZh ? STACK_EVIDENCE_CLASS_LABELS.author_view.zh : STACK_EVIDENCE_CLASS_LABELS.author_view.en}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-amber-950 dark:text-amber-100 sm:text-base">
            {isZh ? STACK_AUTHOR_VIEW.statementZh : STACK_AUTHOR_VIEW.statementEn}
          </p>
          <p className="mt-2 text-sm text-amber-800/80 dark:text-amber-200/80">
            {isZh ? '这是我的观察，不是 ISA-95 标准结论。' : 'This is my observation, not an ISA-95 standards conclusion.'}
          </p>
        </div>

        <div className="mt-4 rounded-2xl border border-zinc-200 bg-white/70 p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div className="mb-2 flex items-center gap-2 text-zinc-800 dark:text-zinc-200">
            <BookOpen className="h-4 w-4 text-zinc-500" />
            <h3 className="text-base font-bold sm:text-lg">{isZh ? STACK_VENDOR_CONTEXT.titleZh : STACK_VENDOR_CONTEXT.titleEn}</h3>
            <span className="rounded-full bg-zinc-200 px-2 py-0.5 text-xs font-mono font-bold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              {isZh ? STACK_EVIDENCE_CLASS_LABELS.vendor_fact.zh : STACK_EVIDENCE_CLASS_LABELS.vendor_fact.en}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
            {isZh ? STACK_VENDOR_CONTEXT.statement.zh : STACK_VENDOR_CONTEXT.statement.en}
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            {vendorSources.map((source) => (
              <a
                key={source.id}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200"
              >
                <span>{isZh ? source.labelZh : source.labelEn}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

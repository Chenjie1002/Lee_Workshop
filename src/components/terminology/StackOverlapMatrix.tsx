import React from 'react';
import { Grid3X3, Info } from 'lucide-react';
import { AppLanguage, RoleStrength, StackCapability, StackCapabilityId, StackRoleId } from '../../types';
import {
  getStackMatrixEntry,
  STACK_CAPABILITIES,
  STACK_EVIDENCE_CLASS_LABELS,
  STACK_ROLE_RECORDS
} from '../../data/stackArchitecture';

interface StackOverlapMatrixProps {
  lang: AppLanguage;
}

const strengthLabels: Record<RoleStrength, { zh: string; en: string; className: string }> = {
  primary: { zh: '主责', en: 'Primary', className: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200' },
  supporting: { zh: '支持', en: 'Supporting', className: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-200' },
  conditional: { zh: '条件性', en: 'Conditional', className: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-200' },
  not_owner: { zh: '非最终责任方', en: 'Not owner', className: 'bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300' }
};

const renderStrength = (strength: RoleStrength, isZh: boolean) => {
  const label = strengthLabels[strength];
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-bold ${label.className}`}>
      {isZh ? label.zh : label.en}
    </span>
  );
};

const capabilityHeading = (capability: StackCapability, isZh: boolean) => (
  <div className="min-w-[132px] space-y-1">
    <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{isZh ? capability.nameZh : capability.nameEn}</div>
    <div className="font-mono text-xs font-normal text-zinc-400">{capability.id}</div>
  </div>
);

export const StackOverlapMatrix: React.FC<StackOverlapMatrixProps> = ({ lang }) => {
  const isZh = lang === 'zh';

  const renderCell = (roleId: StackRoleId, capabilityId: StackCapabilityId) => {
    const entry = getStackMatrixEntry(roleId, capabilityId);
    if (!entry) return null;
    return (
      <div className="min-w-[132px] space-y-2">
        {renderStrength(entry.strength, isZh)}
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {isZh ? entry.rationaleZh : entry.rationaleEn}
        </p>
      </div>
    );
  };

  return (
    <section id="stack-overlap-matrix" className="min-w-0 max-w-full overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8" aria-labelledby="stack-overlap-title">
      <div className="flex flex-col gap-3 border-b border-zinc-100 pb-5 dark:border-zinc-800 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300">
            <Grid3X3 className="h-3.5 w-3.5" />
            <span>{isZh ? '能力重叠矩阵' : 'Capability overlap matrix'}</span>
          </div>
          <h1 id="stack-overlap-title" className="text-2xl font-extrabold text-zinc-900 dark:text-white sm:text-3xl">
            {isZh ? 'PLC、Edge、SCADA、MES、ERP、Cloud 是角色，不是互斥盒子' : 'PLC, Edge, SCADA, MES, ERP, and Cloud are roles—not mutually exclusive boxes'}
          </h1>
          <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
            {isZh
              ? '相似能力可以出现在多个栈中；真正的区分依据是责任、上下文、时间尺度和失败行为。矩阵中的“条件性”表示必须回到产品、认证、部署和数据路径判断。'
              : 'Similar capabilities can appear in several stacks; responsibility, context, time scale, and failure behavior distinguish them. “Conditional” means the decision must return to the product, certification, deployment, and data path.'}
          </p>
        </div>
        <div className="inline-flex shrink-0 items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
          <Info className="h-3.5 w-3.5" />
          <span>{isZh ? '每格均含双语责任理由' : 'Every cell includes bilingual rationale'}</span>
        </div>
      </div>

      <div className="mt-5 hidden overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 lg:block">
        <table className="min-w-[2060px] border-collapse text-left text-sm">
          <thead className="bg-zinc-50 dark:bg-zinc-950/70">
            <tr>
              <th className="sticky left-0 z-10 min-w-[150px] border-b border-r border-zinc-200 bg-zinc-50 p-3 align-top font-bold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                {isZh ? '角色 / 能力' : 'Role / capability'}
              </th>
              {STACK_CAPABILITIES.map((capability) => (
                <th key={capability.id} className="border-b border-zinc-200 p-3 align-top dark:border-zinc-800">
                  {capabilityHeading(capability, isZh)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {STACK_ROLE_RECORDS.map((role) => (
              <tr key={role.roleId} className="align-top even:bg-zinc-50/60 dark:even:bg-zinc-950/30">
                <th className="sticky left-0 z-10 min-w-[150px] border-b border-r border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="font-bold text-zinc-900 dark:text-zinc-100">{isZh ? role.labelZh : role.labelEn}</div>
                  <p className="mt-1 text-sm font-normal leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {isZh ? role.responsibility.zh : role.responsibility.en}
                  </p>
                </th>
                {STACK_CAPABILITIES.map((capability) => (
                  <td key={capability.id} className="border-b border-zinc-200 p-3 dark:border-zinc-800">
                    {renderCell(role.roleId, capability.id)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 space-y-4 lg:hidden">
        {STACK_ROLE_RECORDS.map((role) => (
          <article key={role.roleId} className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
            <div className="border-b border-zinc-200 pb-3 dark:border-zinc-800">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{isZh ? role.labelZh : role.labelEn}</h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
                {isZh ? role.responsibility.zh : role.responsibility.en}
              </p>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {STACK_CAPABILITIES.map((capability) => {
                const entry = getStackMatrixEntry(role.roleId, capability.id);
                if (!entry) return null;
                return (
                  <div key={capability.id} className="rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="mb-1.5 flex items-start justify-between gap-2">
                      <span className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{isZh ? capability.nameZh : capability.nameEn}</span>
                      {renderStrength(entry.strength, isZh)}
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {isZh ? entry.rationaleZh : entry.rationaleEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        {Object.entries(strengthLabels).map(([strength, label]) => (
          <span key={strength} className="inline-flex items-center gap-1.5">
            {renderStrength(strength as RoleStrength, isZh)}
            <span>{isZh ? label.zh : label.en}</span>
          </span>
        ))}
        <span className="ml-auto">{isZh ? STACK_EVIDENCE_CLASS_LABELS.engineering_practice.zh : STACK_EVIDENCE_CLASS_LABELS.engineering_practice.en}</span>
      </div>
    </section>
  );
};

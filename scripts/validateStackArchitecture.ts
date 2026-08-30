import { INITIAL_ARTICLES } from '../src/data/initialData';
import { INITIAL_TERMINOLOGY_ITEMS } from '../src/data/terminologyData';
import {
  ARTICLE_STACK_BINDINGS,
  STACK_AUTHOR_VIEW,
  STACK_CAPABILITIES,
  STACK_DECISION_AXES,
  STACK_EVIDENCE_CLASS_LABELS,
  STACK_MATRIX,
  STACK_NODES,
  STACK_ROLE_RECORDS,
  STACK_SCENARIOS,
  STACK_SOURCES,
  STACK_VENDOR_CONTEXT
} from '../src/data/stackArchitecture';

const errors: string[] = [];
const fail = (message: string) => errors.push(message);
const hasText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const hasBilingualText = (value: { zh?: unknown; en?: unknown } | undefined, label: string) => {
  if (!value || !hasText(value.zh) || !hasText(value.en)) fail(`${label} requires zh and en text`);
};
const sameItems = (left: string[], right: string[]) => left.length === right.length && left.every((item, index) => item === right[index]);

const expectedStandardNodes = [
  ['physical_process', 0, '物理生产过程', 'Physical Production Process'],
  ['sensing_actuation', 1, '感知与执行', 'Sensing and Manipulation'],
  ['control_supervision', 2, '监控与监督控制', 'Monitoring and Supervising Control'],
  ['manufacturing_operations', 3, '制造运营管理', 'Manufacturing Operations Management'],
  ['business_planning', 4, '企业计划与物流', 'Business Planning and Logistics']
] as const;
const expectedExtensionIds = ['edge_intelligence', 'industrial_cloud_ai'];
const expectedRoleIds = ['PLC', 'Edge', 'SCADA', 'MES', 'ERP', 'Cloud'];
const expectedCapabilityIds = [
  'sense_collect',
  'deterministic_control',
  'protocol_connectivity',
  'buffer_preprocess',
  'ai_inference',
  'supervisory_operation',
  'alarm_event_management',
  'historian_storage',
  'production_orchestration',
  'quality_traceability',
  'planning_logistics',
  'cross_site_analytics',
  'safety_control'
];
const expectedScenarioIds = ['alarm', 'recipe_setpoint', 'data_storage', 'analytics_ai', 'control_command'];
const evidenceClasses = ['standard', 'vendor_fact', 'engineering_practice', 'illustrative_example', 'author_view'];

const nodeIds = STACK_NODES.map((node) => node.id);
const nodeIdSet = new Set(nodeIds);
const capabilityIds = STACK_CAPABILITIES.map((capability) => capability.id);
const capabilityIdSet = new Set(capabilityIds);
const roleIds = STACK_ROLE_RECORDS.map((role) => role.roleId);
const roleIdSet = new Set(roleIds);
const sourceIdSet = new Set(STACK_SOURCES.map((source) => source.id));

if (new Set(nodeIds).size !== nodeIds.length) fail('stack node ids are not unique');
if (new Set(capabilityIds).size !== capabilityIds.length) fail('capability ids are not unique');
if (!sameItems(STACK_NODES.filter((node) => node.kind === 'extension').map((node) => node.id), expectedExtensionIds)) fail('extension nodes must be exactly edge_intelligence and industrial_cloud_ai');
if (!sameItems(capabilityIds, expectedCapabilityIds)) fail('capabilities do not match the required 13-item contract');
if (!sameItems(STACK_NODES.filter((node) => node.kind === 'standard').map((node) => String(node.standardLevel)), ['0', '1', '2', '3', '4'])) {
  fail('standard levels must be exactly 0,1,2,3,4');
}

for (const [id, level, nameZh, nameEn] of expectedStandardNodes) {
  const node = STACK_NODES.find((item) => item.id === id);
  if (!node || node.kind !== 'standard' || node.standardLevel !== level || node.nameZh !== nameZh || node.nameEn !== nameEn) {
    fail(`standard node mismatch: ${id}`);
  }
}

for (const node of STACK_NODES) {
  if (node.kind === 'standard' && (node.standardLevel as number | undefined) === 5) fail(`standard node cannot be Level 5: ${node.id}`);
  if (node.kind !== 'standard' && node.standardLevel !== undefined) fail(`extension/cross-domain node cannot have a numeric level: ${node.id}`);
  if (node.kind === 'extension' && !expectedExtensionIds.includes(node.id)) fail(`unknown extension node: ${node.id}`);
  for (const [field, value] of Object.entries({
    purpose: node.purpose,
    scope: node.scope,
    typicalTimeHorizon: node.typicalTimeHorizon,
    authorityBoundary: node.authorityBoundary,
    failureConsequence: node.failureConsequence
  })) {
    hasBilingualText(value, `node ${node.id}.${field}`);
    if (value && !evidenceClasses.includes(value.evidenceClass)) fail(`unknown evidence class: node ${node.id}.${field}`);
    for (const sourceId of value?.sourceIds || []) if (!sourceIdSet.has(sourceId)) fail(`unknown source ${sourceId} in node ${node.id}.${field}`);
  }
}

if (STACK_CAPABILITIES.length !== 13) fail(`expected 13 capabilities, got ${STACK_CAPABILITIES.length}`);
for (const capability of STACK_CAPABILITIES) {
  if (!hasText(capability.nameZh) || !hasText(capability.nameEn)) fail(`capability ${capability.id} requires bilingual names`);
  hasBilingualText(capability.description, `capability ${capability.id}.description`);
  if (capability.description.evidenceClass !== 'engineering_practice') fail(`capability ${capability.id} must be engineering_practice`);
}

if (STACK_ROLE_RECORDS.length !== 6 || !sameItems(roleIds, expectedRoleIds)) fail('role records must contain exactly PLC, Edge, SCADA, MES, ERP, Cloud');
for (const role of STACK_ROLE_RECORDS) {
  if (!hasText(role.labelZh) || !hasText(role.labelEn)) fail(`role ${role.roleId} requires bilingual labels`);
  for (const [field, value] of Object.entries({
    responsibility: role.responsibility,
    authorityBoundary: role.authorityBoundary,
    typicalTimeHorizon: role.typicalTimeHorizon,
    failureConsequence: role.failureConsequence
  })) hasBilingualText(value, `role ${role.roleId}.${field}`);
}

const expectedMatrixSize = expectedRoleIds.length * capabilityIds.length;
if (STACK_MATRIX.length !== expectedMatrixSize) fail(`matrix must cover ${expectedMatrixSize} role-capability pairs`);
const matrixPairs = new Set<string>();
for (const entry of STACK_MATRIX) {
  const pair = `${entry.roleId}:${entry.capabilityId}`;
  if (matrixPairs.has(pair)) fail(`duplicate matrix pair: ${pair}`);
  matrixPairs.add(pair);
  if (!roleIdSet.has(entry.roleId)) fail(`unknown matrix role: ${entry.roleId}`);
  if (!capabilityIdSet.has(entry.capabilityId)) fail(`unknown matrix capability: ${entry.capabilityId}`);
  if (!['primary', 'supporting', 'conditional', 'not_owner'].includes(entry.strength)) fail(`unknown matrix strength: ${pair}`);
  if (!hasText(entry.rationaleZh) || !hasText(entry.rationaleEn)) fail(`matrix rationale is incomplete: ${pair}`);
  if (entry.evidenceClass !== 'engineering_practice') fail(`matrix evidence class is invalid: ${pair}`);
}
for (const roleId of expectedRoleIds) {
  for (const capabilityId of capabilityIds) {
    if (!matrixPairs.has(`${roleId}:${capabilityId}`)) fail(`missing matrix pair: ${roleId}:${capabilityId}`);
  }
}
for (const roleId of ['Edge', 'SCADA', 'MES', 'ERP', 'Cloud']) {
  const safetyEntry = STACK_MATRIX.find((entry) => entry.roleId === roleId && entry.capabilityId === 'safety_control');
  if (!safetyEntry || safetyEntry.strength === 'primary') fail(`${roleId} cannot be primary safety_control owner`);
}

if (STACK_DECISION_AXES.length !== 5) fail(`expected 5 decision axes, got ${STACK_DECISION_AXES.length}`);
for (const axis of STACK_DECISION_AXES) {
  for (const [field, value] of Object.entries({ labelZh: axis.labelZh, labelEn: axis.labelEn, questionZh: axis.questionZh, questionEn: axis.questionEn, guidanceZh: axis.guidanceZh, guidanceEn: axis.guidanceEn })) {
    if (!hasText(value)) fail(`decision axis ${axis.id}.${field} is empty`);
  }
  if (axis.evidenceClass !== 'engineering_practice') fail(`decision axis ${axis.id} must be engineering_practice`);
}
if (STACK_SCENARIOS.length !== 5 || !sameItems(STACK_SCENARIOS.map((scenario) => scenario.id), expectedScenarioIds)) fail('scenarios must cover alarm, recipe_setpoint, data_storage, analytics_ai, control_command');
for (const scenario of STACK_SCENARIOS) {
  for (const [field, value] of Object.entries({ titleZh: scenario.titleZh, titleEn: scenario.titleEn, summaryZh: scenario.summaryZh, summaryEn: scenario.summaryEn })) {
    if (!hasText(value)) fail(`scenario ${scenario.id}.${field} is empty`);
  }
  if (scenario.steps.length === 0) fail(`scenario ${scenario.id} has no steps`);
  for (const [index, step] of scenario.steps.entries()) {
    if (!roleIdSet.has(step.roleId)) fail(`scenario ${scenario.id} has unknown role at step ${index + 1}`);
    for (const [field, value] of Object.entries({ titleZh: step.titleZh, titleEn: step.titleEn, descriptionZh: step.descriptionZh, descriptionEn: step.descriptionEn })) {
      if (!hasText(value)) fail(`scenario ${scenario.id} step ${index + 1}.${field} is empty`);
    }
    if (!['illustrative_example', 'engineering_practice'].includes(step.evidenceClass)) fail(`scenario ${scenario.id} step ${index + 1} has invalid evidence class`);
  }
  if (scenario.safetyNote) hasBilingualText(scenario.safetyNote, `scenario ${scenario.id}.safetyNote`);
}

if (STACK_AUTHOR_VIEW.evidenceClass !== 'author_view') fail('author view must be classified as author_view');
if (!hasText(STACK_AUTHOR_VIEW.titleZh) || !hasText(STACK_AUTHOR_VIEW.titleEn) || !hasText(STACK_AUTHOR_VIEW.statementZh) || !hasText(STACK_AUTHOR_VIEW.statementEn)) fail('author view must be bilingual and non-empty');
if (!/ISA-95/i.test(STACK_AUTHOR_VIEW.statementEn) || !/not|does not/i.test(STACK_AUTHOR_VIEW.statementEn)) fail('author view must be explicitly marked as not an ISA standard conclusion in English context');
if (STACK_VENDOR_CONTEXT.statement.evidenceClass !== 'vendor_fact') fail('vendor context must be classified as vendor_fact');
for (const sourceId of STACK_VENDOR_CONTEXT.statement.sourceIds || []) if (!sourceIdSet.has(sourceId)) fail(`vendor context references unknown source: ${sourceId}`);
for (const evidenceClass of evidenceClasses) {
  const label = STACK_EVIDENCE_CLASS_LABELS[evidenceClass as keyof typeof STACK_EVIDENCE_CLASS_LABELS];
  if (!label || !hasText(label.zh) || !hasText(label.en)) fail(`evidence class label is incomplete: ${evidenceClass}`);
}
for (const source of STACK_SOURCES) {
  if (!/^https:\/\//.test(source.url)) fail(`source must use HTTPS: ${source.id}`);
  if (!hasText(source.labelZh) || !hasText(source.labelEn) || !hasText(source.descriptionZh) || !hasText(source.descriptionEn)) fail(`source is incomplete: ${source.id}`);
}

const articleIds = INITIAL_ARTICLES.map((article) => article.id);
const articleIdSet = new Set(articleIds);
const primaryCounts = new Map<string, number>();
for (const binding of ARTICLE_STACK_BINDINGS) {
  primaryCounts.set(binding.articleId, (primaryCounts.get(binding.articleId) || 0) + 1);
  if (!articleIdSet.has(binding.articleId)) fail(`binding references unknown article: ${binding.articleId}`);
  if (!nodeIdSet.has(binding.primaryNodeId)) fail(`binding references unknown primary node: ${binding.primaryNodeId}`);
  for (const nodeId of binding.relatedNodeIds) if (!nodeIdSet.has(nodeId)) fail(`binding references unknown related node: ${nodeId}`);
  for (const capabilityId of binding.capabilityIds) if (!capabilityIdSet.has(capabilityId)) fail(`binding references unknown capability: ${capabilityId}`);
  if (!hasText(binding.relationSummaryZh) || !hasText(binding.relationSummaryEn)) fail(`binding summary is incomplete: ${binding.articleId}`);
}
for (const articleId of articleIds) if (primaryCounts.get(articleId) !== 1) fail(`article must have exactly one primary binding: ${articleId}`);
for (const bindingArticleId of primaryCounts.keys()) if (!articleIdSet.has(bindingArticleId)) fail(`extra binding exists for non-initial article: ${bindingArticleId}`);

for (const node of STACK_NODES) {
  const expectedArticleIds = ARTICLE_STACK_BINDINGS
    .filter((binding) => binding.primaryNodeId === node.id || binding.relatedNodeIds.includes(node.id))
    .map((binding) => binding.articleId);
  if (!sameItems(node.relatedArticleIds, expectedArticleIds)) fail(`related article projection mismatch: ${node.id}`);
}

const terminologyNodeIds = INITIAL_TERMINOLOGY_ITEMS.map((item) => item.stackLevel);
for (const item of INITIAL_TERMINOLOGY_ITEMS) {
  if (!nodeIdSet.has(item.stackLevel)) fail(`terminology item references unknown node: ${item.id}`);
  if (!hasText(item.term) || !hasText(item.termEn) || !hasText(item.stackLayerNameZh) || !hasText(item.stackLayerNameEn)) fail(`terminology item is missing bilingual labels: ${item.id}`);
  if (!evidenceClasses.includes(item.evidenceClass)) fail(`terminology item has invalid evidence class: ${item.id}`);
  const node = STACK_NODES.find((candidate) => candidate.id === item.stackLevel);
  if (node?.kind === 'standard' && item.stackLevelNumber !== node.standardLevel) fail(`terminology level mismatch: ${item.id}`);
  if (node?.kind !== 'standard' && item.stackLevelNumber !== undefined) fail(`extension terminology item cannot have numeric level: ${item.id}`);
}
if (new Set(terminologyNodeIds).size !== terminologyNodeIds.length) fail('terminology items must map one-to-one to their stack nodes');

if (errors.length > 0) {
  console.error(`HOLD validate:stack (${errors.length} error${errors.length === 1 ? '' : 's'})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`PASS validate:stack nodes=${STACK_NODES.length} standards=5 extensions=2 roles=${STACK_ROLE_RECORDS.length} capabilities=${STACK_CAPABILITIES.length} matrix=${STACK_MATRIX.length} scenarios=${STACK_SCENARIOS.length} articles=${INITIAL_ARTICLES.length} bindings=${ARTICLE_STACK_BINDINGS.length}`);
}

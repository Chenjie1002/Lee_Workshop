import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INITIAL_ARTICLES } from '../src/data/initialData';
import { STACK_SCENARIOS } from '../src/data/stackArchitecture';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const expectedArticleIds = [
  'prod-ai-1',
  'prod-ai-2',
  'edge-st-1',
  'edge-st-2',
  'it-llm-1',
  'it-llm-2',
  'it-digital-assets-1',
  'plc-1',
  'plc-2',
  'scada-1',
  'dt-1',
  'dt-2',
  'erp-1',
  'erp-2',
  'mes-1',
  'hw-art-1',
  'hw-art-2'
] as const;

const textOnlyArticleIds = new Set(['hw-art-2', 'it-digital-assets-1']);
const coverArticleIds = expectedArticleIds.filter((articleId) => !textOnlyArticleIds.has(articleId));
const f01RequiredHeadingsZh = [
  '### 这是什么？',
  '### 它实现了什么？',
  '### 它用起来方便吗？',
  '### 实际使用过程',
  '### 系统由哪些部分组成',
  '### 为什么最终选择 BLE',
  '### 开发过程中解决的问题',
  '### 原理与关键设定',
  '### 当前限制与后续计划',
  '### 参考资料'
] as const;
const f01RequiredHeadingsEn = [
  '### What is it?',
  '### What does it implement?',
  '### Is it convenient to use?',
  '### Actual use',
  '### What the system is made of',
  '### Why I chose BLE',
  '### Problems solved during development',
  '### Principles and key settings',
  '### Current limitations and next steps',
  '### References'
] as const;
const f01TechnicalLiterals = ['IR2104', 'MOSFET', 'INA226', 'PCNT', 'FreeRTOS', 'PSRAM', 'EMA', '0x'];
const f01BannedLiterals = [
  '工业级智能电机驱动器',
  '高精度有刷直流电机',
  '0.5 秒',
  '< 15ms',
  '发热量降低 80%',
  '资源富余 75%',
  '0 冲突',
  '0 丢包',
  '完美满足',
  '零 CPU 占用',
  '卡顿彻底绝迹',
  '极致丝滑',
  '零延迟',
  '内嵌 2MB PSRAM',
  '2MB Embedded PSRAM',
  '0x4327',
  '64 次过采样'
] as const;
const g01RequiredHeadingsZh = [
  '### 一个普通人已经可以“制造软件”',
  '### 数字资产究竟是什么',
  '### 什么条件让数字内容成为资产',
  '### 开发者平民化改变了什么',
  '### 被降低的是开发门槛，不是工程责任',
  '### 两个概念为什么在 AI 时代汇合',
  '### 短期：未来 12—24 个月应该关注什么',
  '### 长期：未来 3—10 年应该投入什么',
  '### 个人、小团队与大企业如何配置资源',
  '### 哪些投入容易变成泡沫',
  '### 我的判断',
  '### 参考资料'
] as const;
const g01RequiredHeadingsEn = [
  '### An ordinary person can now “make software”',
  '### What digital assets actually are',
  '### What makes digital content an asset',
  '### What developer democratization changes',
  '### The threshold is lower, not the engineering responsibility',
  '### Why the two ideas converge in the AI era',
  '### Short term: What to focus on in the next 12–24 months',
  '### Long term: What to invest in over the next 3–10 years',
  '### How individuals, small teams, and large enterprises should allocate resources',
  '### What investments are likely to become bubbles',
  '### My judgment',
  '### References'
] as const;
const g01RequiredPrimarySourceUrls = [
  'https://www.wipo.int/web-publications/world-intangible-investment-highlights-2026/en/key-trends-and-insights.html',
  'https://dora.dev/research/2025/dora-report/',
  'https://survey.stackoverflow.co/2025/ai',
  'https://github.blog/octoverse/',
  'https://learn.microsoft.com/en-us/power-platform/guidance/adoption/coe',
  'https://csrc.nist.gov/projects/ssdf',
  'https://www.oecd.org/en/publications/tokenisation-of-assets-and-distributed-ledger-technologies-in-financial-markets_40e7f217-en.html',
  'https://www.bis.org/publ/arpdf/ar2025e3.htm'
] as const;
const g01BannedLiterals = [
  '数字资产就是加密货币',
  '人人都是程序员',
  '不再需要专业开发者',
  'AI 会取代所有开发者',
  '代码不再重要',
  '保证收益',
  '稳赚',
  '零风险',
  '必然升值'
] as const;

const requiredUiFiles = [
  'package.json',
  'src/App.tsx',
  'src/index.css',
  'src/types.ts',
  'src/data/initialData.ts',
  'src/components/Navbar.tsx',
  'src/components/HomeOverview.tsx',
  'src/components/ArticlesArchiveHub.tsx',
  'src/components/ArticleModal.tsx',
  'src/components/MarkdownRenderer.tsx',
  'src/components/BrowserDateTime.tsx',
  'src/components/ProjectsWorksHub.tsx',
  'src/components/ProgressiveWizard.tsx',
  'src/components/NavigationDirectory.tsx',
  'src/components/PersonalSitesHub.tsx',
  'scripts/validateUiPresentation.ts'
];

const errors: string[] = [];
const expectedIdSet = new Set(expectedArticleIds);
const actualIdSet = new Set(INITIAL_ARTICLES.map((article) => article.id));

if (INITIAL_ARTICLES.length !== expectedArticleIds.length) {
  errors.push(`article count ${INITIAL_ARTICLES.length} !== ${expectedArticleIds.length}`);
}

for (const articleId of expectedArticleIds) {
  if (!actualIdSet.has(articleId)) {
    errors.push(`missing article id ${articleId}`);
  }
}

for (const actualId of actualIdSet) {
  if (!expectedIdSet.has(actualId as typeof expectedArticleIds[number])) {
    errors.push(`unexpected article id ${actualId}`);
  }
}

const seenPaths = new Set<string>();
const placeholderAltText = new Set([
  'image',
  'cover',
  'article cover',
  'image cover',
  '图片',
  '文章首图',
  '封面'
]);

for (const articleId of coverArticleIds) {
  const article = INITIAL_ARTICLES.find((item) => item.id === articleId);
  const cover = article?.cover;
  if (!cover) {
    errors.push(`${articleId}: missing cover metadata`);
    continue;
  }

  const pathMatch = cover.src.match(/^\/images\/article-covers\/([^/]+)\.webp$/);
  if (!pathMatch) {
    errors.push(`${articleId}: invalid cover path ${cover.src}`);
    continue;
  }

  const pathId = pathMatch[1];
  if (pathId !== articleId) {
    errors.push(`${articleId}: cover path id ${pathId} does not match article id`);
  }
  if (seenPaths.has(cover.src)) {
    errors.push(`${articleId}: duplicate cover path ${cover.src}`);
  }
  seenPaths.add(cover.src);

  const altZh = cover.altZh.trim();
  const altEn = cover.altEn.trim();
  if (!altZh) errors.push(`${articleId}: Chinese alt text is empty`);
  if (!altEn) errors.push(`${articleId}: English alt text is empty`);
  if (altZh.toLowerCase() === altEn.toLowerCase()) {
    errors.push(`${articleId}: Chinese and English alt text are identical`);
  }
  if (placeholderAltText.has(altZh.toLowerCase()) || placeholderAltText.has(altEn.toLowerCase())) {
    errors.push(`${articleId}: placeholder alt text is not allowed`);
  }

  const assetPath = path.join(projectRoot, 'public', cover.src.slice(1));
  try {
    const assetStat = fs.lstatSync(assetPath);
    if (assetStat.isSymbolicLink()) {
      errors.push(`${articleId}: cover asset is a symbolic link`);
    } else if (!assetStat.isFile()) {
      errors.push(`${articleId}: cover asset is not a regular file`);
    }
  } catch {
    errors.push(`${articleId}: cover asset does not resolve to ${assetPath}`);
  }
}

const f01Article = INITIAL_ARTICLES.find((article) => article.id === 'hw-art-2');
if (!f01Article) {
  errors.push('missing F01 article hw-art-2');
} else {
  if (f01Article.category !== 'embedded') {
    errors.push('hw-art-2: category must be embedded');
  }

  const requiredF01Strings = [
    ['categoryEn', f01Article.categoryEn],
    ['title', f01Article.title],
    ['titleEn', f01Article.titleEn],
    ['summary', f01Article.summary],
    ['summaryEn', f01Article.summaryEn],
    ['content', f01Article.content],
    ['contentEn', f01Article.contentEn],
    ['author', f01Article.author],
    ['authorEn', f01Article.authorEn],
    ['date', f01Article.date],
    ['readTime', f01Article.readTime],
    ['readTimeEn', f01Article.readTimeEn]
  ] as const;
  for (const [field, value] of requiredF01Strings) {
    if (typeof value !== 'string' || !value.trim()) {
      errors.push(`hw-art-2: ${field} must be non-empty`);
    }
  }
  if (f01Article.tags.length === 0 || f01Article.tags.some((tag) => !tag.trim())) {
    errors.push('hw-art-2: Chinese tags must be non-empty');
  }
  if (!f01Article.tagsEn || f01Article.tagsEn.length === 0 || f01Article.tagsEn.some((tag) => !tag.trim())) {
    errors.push('hw-art-2: English tags must be non-empty');
  }
  if (f01Article.tagsEn && f01Article.tagsEn.length !== f01Article.tags.length) {
    errors.push('hw-art-2: bilingual tag counts must match');
  }

  for (const optionalTextOnlyField of ['cover', 'attachments', 'codeSnippet'] as const) {
    if (Object.prototype.hasOwnProperty.call(f01Article, optionalTextOnlyField)) {
      errors.push(`hw-art-2: text-only article must not define ${optionalTextOnlyField}`);
    }
  }

  const zhBody = f01Article.content;
  const enBody = f01Article.contentEn || '';
  const headingOrderCheck = (body: string, headings: readonly string[], language: string) => {
    let previousIndex = -1;
    for (const heading of headings) {
      const currentIndex = body.indexOf(heading);
      if (currentIndex <= previousIndex) {
        errors.push(`hw-art-2: ${language} heading order is invalid at ${heading}`);
        break;
      }
      previousIndex = currentIndex;
    }
  };
  headingOrderCheck(zhBody, f01RequiredHeadingsZh, 'Chinese');
  headingOrderCheck(enBody, f01RequiredHeadingsEn, 'English');

  const firstThreeEnd = zhBody.indexOf(f01RequiredHeadingsZh[2]);
  const technicalBeforePlainLanguage = f01TechnicalLiterals
    .map((literal) => zhBody.indexOf(literal))
    .filter((index) => index >= 0)
    .some((index) => index < firstThreeEnd);
  if (firstThreeEnd < 0 || technicalBeforePlainLanguage) {
    errors.push('hw-art-2: first three Chinese headings must precede technical literals');
  }
  if (zhBody.includes('我们') || zhBody.includes('LEE')) {
    errors.push('hw-art-2: Chinese body contains prohibited first-person or studio wording');
  }

  const f01Outcomes = f01Article.valueOutcomes;
  const outcomeFields = [
    'visualAesthetic',
    'visualAestheticEn',
    'efficiencyGain',
    'efficiencyGainEn',
    'managementRigor',
    'managementRigorEn'
  ] as const;
  const outcomeValues = outcomeFields.map((field) => f01Outcomes?.[field]);
  if (!f01Outcomes || outcomeValues.some((value) => typeof value !== 'string' || !value.trim())) {
    errors.push('hw-art-2: bilingual qualitative valueOutcomes are incomplete');
  }
  if (outcomeValues.some((value) => typeof value === 'string' && /\d|%/.test(value))) {
    errors.push('hw-art-2: valueOutcomes must remain qualitative without numeric metrics');
  }

  const f01SearchText = [
    f01Article.title,
    f01Article.titleEn,
    f01Article.summary,
    f01Article.summaryEn,
    ...outcomeValues,
    zhBody,
    enBody
  ].filter((value): value is string => typeof value === 'string').join('\n');
  for (const bannedLiteral of f01BannedLiterals) {
    if (f01SearchText.includes(bannedLiteral)) {
      errors.push(`hw-art-2: banned literal remains: ${bannedLiteral}`);
    }
  }
  for (const officialReference of [
    'https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-guides/coexist.html',
    'https://www.ti.com/lit/ds/symlink/ina226.pdf'
  ]) {
    if (!zhBody.includes(officialReference)) {
      errors.push(`hw-art-2: missing official Chinese reference ${officialReference}`);
    }
  }
  if (/!\[[^\]]*\]\(|<img\b|\/images\/|\.(?:webp|png|jpe?g)\b/i.test(`${zhBody}\n${enBody}`)) {
    errors.push('hw-art-2: article body contains an image or placeholder reference');
  }
}

const g01Article = INITIAL_ARTICLES.find((article) => article.id === 'it-digital-assets-1');
if (!g01Article) {
  errors.push('missing G01 article it-digital-assets-1');
} else {
  if (g01Article.category !== 'ai_it') {
    errors.push('it-digital-assets-1: category must be ai_it');
  }
  if (g01Article.categoryEn !== 'AI & IT Foundations') {
    errors.push('it-digital-assets-1: categoryEn must be AI & IT Foundations');
  }
  if (g01Article.title !== '当软件不再稀缺：重新理解数字资产与开发者平民化') {
    errors.push('it-digital-assets-1: Chinese title is incorrect');
  }
  if (g01Article.titleEn !== 'When Software Is No Longer Scarce: Rethinking Digital Assets and Developer Democratization') {
    errors.push('it-digital-assets-1: English title is incorrect');
  }
  if (g01Article.date !== '2026-08-31') {
    errors.push('it-digital-assets-1: date must be 2026-08-31');
  }
  if (g01Article.author !== '我' || g01Article.authorEn !== 'I') {
    errors.push('it-digital-assets-1: author metadata must be first-person bilingual');
  }

  const requiredG01Strings = [
    ['summary', g01Article.summary],
    ['summaryEn', g01Article.summaryEn],
    ['content', g01Article.content],
    ['contentEn', g01Article.contentEn],
    ['readTime', g01Article.readTime],
    ['readTimeEn', g01Article.readTimeEn]
  ] as const;
  for (const [field, value] of requiredG01Strings) {
    if (typeof value !== 'string' || !value.trim()) {
      errors.push(`it-digital-assets-1: ${field} must be non-empty`);
    }
  }
  if (g01Article.tags.length === 0 || g01Article.tags.some((tag) => !tag.trim())) {
    errors.push('it-digital-assets-1: Chinese tags must be non-empty');
  }
  if (!g01Article.tagsEn || g01Article.tagsEn.length === 0 || g01Article.tagsEn.some((tag) => !tag.trim())) {
    errors.push('it-digital-assets-1: English tags must be non-empty');
  }
  if (g01Article.tagsEn && g01Article.tagsEn.length !== g01Article.tags.length) {
    errors.push('it-digital-assets-1: bilingual tag counts must match');
  }

  for (const textOnlyField of ['cover', 'attachments', 'codeSnippet', 'valueOutcomes'] as const) {
    if (Object.prototype.hasOwnProperty.call(g01Article, textOnlyField)) {
      errors.push(`it-digital-assets-1: text-only article must not define ${textOnlyField}`);
    }
  }

  const g01ZhBody = g01Article.content;
  const g01EnBody = g01Article.contentEn || '';
  const g01HeadingOrderCheck = (body: string, headings: readonly string[], language: string) => {
    let previousIndex = -1;
    for (const heading of headings) {
      const currentIndex = body.indexOf(heading);
      if (currentIndex <= previousIndex) {
        errors.push(`it-digital-assets-1: ${language} heading order is invalid at ${heading}`);
        break;
      }
      previousIndex = currentIndex;
    }
  };
  g01HeadingOrderCheck(g01ZhBody, g01RequiredHeadingsZh, 'Chinese');
  g01HeadingOrderCheck(g01EnBody, g01RequiredHeadingsEn, 'English');

  const g01SearchText = [
    g01Article.title,
    g01Article.titleEn,
    g01Article.summary,
    g01Article.summaryEn,
    ...g01Article.tags,
    ...(g01Article.tagsEn || []),
    g01ZhBody,
    g01EnBody
  ].filter((value): value is string => typeof value === 'string').join('\n');
  for (const bannedLiteral of g01BannedLiterals) {
    if (g01SearchText.includes(bannedLiteral)) {
      errors.push(`it-digital-assets-1: banned literal remains: ${bannedLiteral}`);
    }
  }
  if (g01ZhBody.includes('我们') || g01ZhBody.includes('LEE')) {
    errors.push('it-digital-assets-1: Chinese body contains prohibited first-person or studio wording');
  }

  const g01RequiredZhConcepts = [
    '运营型数字资产',
    '知识产权与组织资产',
    '金融数字资产',
    '加密资产',
    '受监管的代币化资产',
    '不是本文默认使用的含义',
    '文件、提示词、数据集或代码仓库不会自动成为资产',
    '权利和所有权清晰',
    '上下文和来源可信',
    '可复用或能形成持续能力',
    '有人可以维护和更新',
    '价值或避免成本可以被观察',
    '访问、安全、合规和生命周期可治理'
  ];
  for (const requiredText of g01RequiredZhConcepts) {
    if (!g01ZhBody.includes(requiredText)) {
      errors.push(`it-digital-assets-1: missing Chinese concept contract: ${requiredText}`);
    }
  }
  const g01RequiredEnConcepts = [
    'Operational digital assets',
    'Intellectual and organizational assets',
    'Financial digital assets',
    'crypto-assets',
    'regulated tokenized claims',
    'not the default meaning in this article',
    'a file, prompt, dataset, or code repository is not automatically an asset',
    'rights and ownership are clear',
    'context and provenance are trustworthy',
    'reusable or creates continuing capability',
    'someone can maintain and update it',
    'value or avoided cost can be observed',
    'access, security, compliance, and lifecycle are governable'
  ];
  for (const requiredText of g01RequiredEnConcepts) {
    if (!g01EnBody.includes(requiredText)) {
      errors.push(`it-digital-assets-1: missing English concept contract: ${requiredText}`);
    }
  }

  const g01RequiredZhResourceTerms = [
    '| 个人 |',
    '| 小团队 |',
    '| 大企业 |',
    '时间而不是资金',
    '一个真实且反复出现的问题',
    '一到三个',
    '敏感数据',
    '投机性加密资产',
    '一个或两个流程试点',
    '业务负责人',
    '领域专家',
    '技术复核人',
    '外部用户',
    '支付',
    '安全',
    '运营依赖',
    '多个受控用例',
    '联邦式开发者',
    '批准的连接器和模型',
    '身份与访问控制',
    '资产清单',
    '数据血缘',
    '审计',
    '安全软件开发生命周期',
    '卓越中心',
    '采用率',
    '生命周期成本'
  ];
  for (const requiredText of g01RequiredZhResourceTerms) {
    if (!g01ZhBody.includes(requiredText)) {
      errors.push(`it-digital-assets-1: missing Chinese resource-matrix term: ${requiredText}`);
    }
  }
  const g01RequiredEnResourceTerms = [
    '| Individual |',
    '| Small team |',
    '| Large enterprise |',
    'time before capital',
    'one real recurring problem',
    'one to three',
    'sensitive data',
    'speculative crypto exposure',
    'one or two workflow pilots',
    'business owner',
    'domain expert',
    'technical reviewer',
    'external users',
    'payments',
    'safety',
    'operational dependence',
    'several controlled use cases',
    'federated makers',
    'approved connectors and models',
    'identity and access controls',
    'asset inventory',
    'lineage',
    'audit',
    'secure SDLC',
    'Center of Excellence',
    'adoption',
    'lifecycle cost'
  ];
  for (const requiredText of g01RequiredEnResourceTerms) {
    if (!g01EnBody.includes(requiredText)) {
      errors.push(`it-digital-assets-1: missing English resource-matrix term: ${requiredText}`);
    }
  }
  if (!g01ZhBody.includes('我的建议起点') || !g01EnBody.includes('My suggested starting point')) {
    errors.push('it-digital-assets-1: resource matrix is missing an explicit author-view starting-point label');
  }
  if (!g01ZhBody.includes('12—24 个月') || !g01ZhBody.includes('3—10 年') || !g01EnBody.includes('12–24 months') || !g01EnBody.includes('3–10 years')) {
    errors.push('it-digital-assets-1: short-term and long-term horizons are incomplete');
  }

  for (const requiredFailureMode of [
    '购买订阅却没有选择真实且反复出现的问题',
    '影子应用和数据孤岛',
    '只统计产出量',
    '代币价格投机',
    '生产关键'
  ]) {
    if (!g01ZhBody.includes(requiredFailureMode)) {
      errors.push(`it-digital-assets-1: missing Chinese failure mode: ${requiredFailureMode}`);
    }
  }
  for (const requiredFailureMode of [
    'buying subscriptions without selecting a real recurring problem',
    'shadow applications and data silos',
    'measuring output volume',
    'token price speculation',
    'production-critical'
  ]) {
    if (!g01EnBody.includes(requiredFailureMode)) {
      errors.push(`it-digital-assets-1: missing English failure mode: ${requiredFailureMode}`);
    }
  }

  const firstDefinitionIndex = g01ZhBody.indexOf(g01RequiredHeadingsZh[1]);
  const firstSourceIndex = g01ZhBody.indexOf(g01RequiredHeadingsZh[g01RequiredHeadingsZh.length - 1]);
  const firstMatrixIndex = g01ZhBody.indexOf(g01RequiredHeadingsZh[8]);
  if (firstDefinitionIndex < 0 || firstMatrixIndex < 0 || firstSourceIndex < 0 || firstMatrixIndex < firstDefinitionIndex || firstSourceIndex < firstDefinitionIndex) {
    errors.push('it-digital-assets-1: reader-first opening order is invalid');
  }
  for (const openingMarker of ['无代码工具', 'AI 编程助手', '智能体', '不会自动变成可靠产品', '验证和维护']) {
    if (!g01ZhBody.includes(openingMarker)) {
      errors.push(`it-digital-assets-1: plain-language opening is missing: ${openingMarker}`);
    }
  }

  const g01ZhTableHeader = '| 角色 | 短期投入 | 长期投入 | 主要风险 | 停止或升级条件 |';
  const g01EnTableHeader = '| Role | Short-term investment | Long-term investment | Main risks | Stop or escalate when |';
  if (!g01ZhBody.includes(g01ZhTableHeader) || !g01EnBody.includes(g01EnTableHeader)) {
    errors.push('it-digital-assets-1: bilingual resource matrix table headers are missing');
  }
  for (const officialReference of g01RequiredPrimarySourceUrls) {
    if (!g01SearchText.includes(officialReference)) {
      errors.push(`it-digital-assets-1: missing required primary source URL ${officialReference}`);
    }
  }
  if (/!\[[^\]]*\]\(|<img\b|\/images\/|\.(?:webp|png|jpe?g)\b/i.test(`${g01ZhBody}\n${g01EnBody}`)) {
    errors.push('it-digital-assets-1: article body contains an image or placeholder reference');
  }
}

const sourceText = requiredUiFiles
  .filter((relativePath) => fs.existsSync(path.join(projectRoot, relativePath)))
  .map((relativePath) => fs.readFileSync(path.join(projectRoot, relativePath), 'utf8'))
  .join('\n');

for (const relativePath of requiredUiFiles) {
  if (!fs.existsSync(path.join(projectRoot, relativePath))) {
    errors.push(`missing required UI file ${relativePath}`);
  }
}

if (!sourceText.includes('LEE的开发日记')) {
  errors.push('exact Chinese journal label is missing');
}
if (!sourceText.includes("Lee's Dev Journal")) {
  errors.push('exact English journal label is missing');
}

const homeSource = fs.readFileSync(path.join(projectRoot, 'src/components/HomeOverview.tsx'), 'utf8');
const heroSection = homeSource.match(/<section\b[\s\S]*?<\/section>/)?.[0] || '';
for (const obsoleteCta of ['术语通识引导', '查阅手记与成果', 'Terminology Guide', 'Browse Archive']) {
  if (heroSection.includes(obsoleteCta)) {
    errors.push(`obsolete hero CTA string remains in hero area: ${obsoleteCta}`);
  }
}

const packageJson = JSON.parse(fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8')) as {
  scripts?: Record<string, string>;
};
if (packageJson.scripts?.['validate:ui'] !== 'tsx scripts/validateUiPresentation.ts') {
  errors.push('package.json validate:ui script is missing or incorrect');
}

const progressivePath = path.join(projectRoot, 'src/components/ProgressiveWizard.tsx');
const navbarPath = path.join(projectRoot, 'src/components/Navbar.tsx');
const navigationDirectoryPath = path.join(projectRoot, 'src/components/NavigationDirectory.tsx');
const appPath = path.join(projectRoot, 'src/App.tsx');
const typesPath = path.join(projectRoot, 'src/types.ts');
const progressiveSource = fs.readFileSync(progressivePath, 'utf8');
const navbarSource = fs.readFileSync(navbarPath, 'utf8');
const navigationDirectorySource = fs.readFileSync(navigationDirectoryPath, 'utf8');
const appSource = fs.readFileSync(appPath, 'utf8');
const typesSource = fs.readFileSync(typesPath, 'utf8');
const migrationFunctionStart = appSource.indexOf('export function mergeCanonicalArticles');
if (migrationFunctionStart < 0) {
  errors.push('article migration function mergeCanonicalArticles is missing');
} else {
  const migrationFunctionOpeningBrace = appSource.indexOf('{', migrationFunctionStart);
  let migrationFunctionEnd = -1;
  let braceDepth = 0;
  for (let index = migrationFunctionOpeningBrace; index < appSource.length; index += 1) {
    if (appSource[index] === '{') braceDepth += 1;
    if (appSource[index] === '}') {
      braceDepth -= 1;
      if (braceDepth === 0) {
        migrationFunctionEnd = index + 1;
        break;
      }
    }
  }
  const migrationFunctionSource = migrationFunctionEnd > migrationFunctionOpeningBrace
    ? appSource.slice(migrationFunctionStart, migrationFunctionEnd)
    : '';
  const migrationContractPatterns = [
    ['saved article iteration', /for\s*\(const savedArticle of savedArticles\)/],
    ['saved duplicate guard', /seenIds\.has\(savedArticle\.id\)/],
    ['saved article retention', /mergedArticles\.push\(articleToKeep\)/],
    ['canonical lookup for saved article', /INITIAL_ARTICLES\.find\(\(article\) => article\.id === savedArticle\.id\)/],
    ['canonical cover fallback', /canonicalArticle\?\.cover && !savedArticle\.cover/],
    ['saved article spread', /\{\s*\.\.\.savedArticle,\s*cover:\s*canonicalArticle\.cover\s*\}/],
    ['missing canonical iteration', /for\s*\(const canonicalArticle of INITIAL_ARTICLES\)/],
    ['missing canonical duplicate guard', /seenIds\.has\(canonicalArticle\.id\)/],
    ['missing canonical retention', /mergedArticles\.push\(canonicalArticle\)/],
    ['saved id registration', /seenIds\.add\(savedArticle\.id\)/],
    ['canonical id registration', /seenIds\.add\(canonicalArticle\.id\)/],
    ['merged result', /return mergedArticles/]
  ] as const;
  for (const [label, pattern] of migrationContractPatterns) {
    if (!pattern.test(migrationFunctionSource)) {
      errors.push('article migration contract is missing ' + label);
    }
  }
}
for (const [label, pattern] of [
  ['saved JSON input', /const savedArticles = JSON\.parse\(saved\) as Article\[\];/],
  ['initializer migration call', /return mergeCanonicalArticles\(savedArticles\);/],
  ['empty-state fallback', /if \(!saved\) return INITIAL_ARTICLES;/],
  ['invalid-JSON fallback', /catch\s*\{\s*return INITIAL_ARTICLES;\s*\}/]
] as const) {
  if (!pattern.test(appSource)) {
    errors.push('article migration initializer is missing ' + label);
  }
}
const storyDataMatch = progressiveSource.match(/const INDUSTRY_STACK_STORIES: GuidedTopic\[\] = \[([\s\S]*?)\n\];/);
const storyDataSource = storyDataMatch?.[1] || '';
const expectedStoryIds = [
  'story-layer0',
  'story-layer1',
  'story-layer2',
  'story-layer3',
  'story-layer4',
  'story-layer5'
];
const storyIds = Array.from(storyDataSource.matchAll(/\bid:\s*'([^']+)'/g), (match) => match[1]);
if (!storyDataMatch) {
  errors.push('INDUSTRY_STACK_STORIES data block is missing');
}
if (storyIds.length !== 6 || new Set(storyIds).size !== 6) {
  errors.push(`story ids must contain exactly six unique entries; found ${storyIds.length}`);
}
if (JSON.stringify(storyIds) !== JSON.stringify(expectedStoryIds)) {
  errors.push(`story ids do not match the six expected layers: ${storyIds.join(', ')}`);
}

const expectedNavLabelsZh = ['传感与控制', 'PLC', '数据与边缘', 'MES', 'ERP', '工业云与 AI'];
const expectedNavLabelsEn = ['Sensing & Control', 'PLC', 'Data & Edge', 'MES', 'ERP', 'Cloud & AI'];
const storyNavLabelsZh = Array.from(storyDataSource.matchAll(/\bnavLabelZh:\s*'([^']+)'/g), (match) => match[1]);
const storyNavLabelsEn = Array.from(storyDataSource.matchAll(/\bnavLabelEn:\s*'([^']+)'/g), (match) => match[1]);
if (JSON.stringify(storyNavLabelsZh) !== JSON.stringify(expectedNavLabelsZh)) {
  errors.push(`story Chinese navigation labels are not the exact six labels: ${storyNavLabelsZh.join(', ')}`);
}
if (JSON.stringify(storyNavLabelsEn) !== JSON.stringify(expectedNavLabelsEn)) {
  errors.push(`story English navigation labels are not the exact six labels: ${storyNavLabelsEn.join(', ')}`);
}

const storyTitles = [
  ...Array.from(storyDataSource.matchAll(/\btitleZh:\s*'([^']+)'/g), (match) => match[1]),
  ...Array.from(storyDataSource.matchAll(/\btitleEn:\s*'([^']+)'/g), (match) => match[1])
];
if (storyTitles.some((title) => /^[1-6]\.\s/.test(title))) {
  errors.push('story titles must not begin with a numeric prefix');
}

for (const removedText of [
  'painPointZh',
  'painPointEn',
  'solutionZh',
  'solutionEn',
  '工业界遇到了什么痛点？为什么必须要有它？',
  '最终的设计解决方案与成效'
]) {
  if (progressiveSource.includes(removedText)) {
    errors.push(`removed story field or label remains in ProgressiveWizard.tsx: ${removedText}`);
  }
}

for (const field of ['role', 'metaphor', 'why', 'perspective']) {
  for (const language of ['Zh', 'En']) {
    const values = Array.from(
      storyDataSource.matchAll(new RegExp(`\\b${field}${language}:\\s*'([^']*)'`, 'g')),
      (match) => match[1].trim()
    );
    if (values.length !== 6 || values.some((value) => !value)) {
      errors.push(`each story must have six non-empty bilingual ${field} fields; ${field}${language} found ${values.length}`);
    }
  }
}

const cloudStorySource = storyDataSource.slice(storyDataSource.lastIndexOf("id: 'story-layer5'"));
if (!cloudStorySource.includes('不是 ISA-95 的固定新层级') || !/not a fixed numbered level in ISA-95/i.test(cloudStorySource)) {
  errors.push('cloud story is missing the bilingual non-numbered ISA-95 boundary');
}

if (!/storyButtonRefs[\s\S]*?scrollIntoView\(\{[\s\S]*?behavior:\s*'smooth'[\s\S]*?block:\s*'nearest'[\s\S]*?inline:\s*'center'/.test(progressiveSource)) {
  errors.push('story navigation is missing active-item scrollIntoView behavior');
}
if (!progressiveSource.includes("aria-current={isActive ? 'step' : undefined}")) {
  errors.push('story navigation is missing active-only aria-current=step');
}
if (!progressiveSource.includes('ref={storyRailRef}') || !progressiveSource.includes('[activeStory?.id]')) {
  errors.push('story navigation rail or active-story effect binding is missing');
}

for (const navbarLabel of ['我的其他站点', 'My Other Sites', '常用在线工具', 'Online Tools']) {
  if (!navbarSource.includes(navbarLabel)) {
    errors.push(`Navbar label is missing: ${navbarLabel}`);
  }
}
if (!/navButtonRefs[\s\S]*?scrollIntoView\(\{[\s\S]*?behavior:\s*'smooth'[\s\S]*?block:\s*'nearest'[\s\S]*?inline:\s*'center'/.test(navbarSource)) {
  errors.push('Navbar navigation is missing active-item scrollIntoView behavior');
}
if (!navbarSource.includes("aria-current={isSelected ? 'page' : undefined}")) {
  errors.push('Navbar navigation is missing active-only aria-current=page');
}
const navbarActiveScrollCallCount = (navbarSource.match(/navButtonRefs\.current\[activeTab\]\?\.scrollIntoView\(/g) ?? []).length;
if (navbarActiveScrollCallCount !== 1) {
  errors.push(`Navbar must contain exactly one active-item scroll effect; found ${navbarActiveScrollCallCount}`);
}
if (!navbarSource.includes('ref={navRailRef}')) {
  errors.push('Navbar rail binding is missing');
}
if (!/useEffect\(\(\) => \{[\s\S]*?navButtonRefs\.current\[activeTab\]\?\.scrollIntoView\(\{[\s\S]*?behavior:\s*'smooth'[\s\S]*?block:\s*'nearest'[\s\S]*?inline:\s*'center'[\s\S]*?\}\);\s*\}, \[activeTab, lang\]\);/.test(navbarSource)) {
  errors.push('Navbar active-item scroll effect must depend on both activeTab and lang');
}

const bookmarkCardSource = navigationDirectorySource.match(/\/\* Bookmark Cards Grid \*\/([\s\S]*?)\/\* Add Custom Bookmark Modal \*\//)?.[1] || '';
for (const directoryContract of [
  "{isZh ? '常用推荐' : 'Recommended'}",
  "title={isZh ? '删除网址' : 'Delete link'}",
  "aria-label={isZh ? '删除网址' : 'Delete link'}",
  "<span>{isZh ? '直达网站' : 'Visit site'}</span>"
]) {
  if (!navigationDirectorySource.includes(directoryContract)) {
    errors.push(`NavigationDirectory bilingual interface contract is missing: ${directoryContract}`);
  }
}

for (const formerUnconditionalRender of [
  />\s*常用推荐\s*</,
  /title="删除网址"/,
  /aria-label="删除网址"/,
  /<span>\s*直达网站\s*<\/span>/
]) {
  if (formerUnconditionalRender.test(bookmarkCardSource)) {
    errors.push(`NavigationDirectory unconditional interface render remains: ${formerUnconditionalRender}`);
  }
}

const moduleCategoryDeclaration = typesSource.match(/export type ModuleCategory =([\s\S]*?);/)?.[0] || '';
const appModuleCategoryDeclaration = typesSource.match(/export type AppModuleCategory =([\s\S]*?);/)?.[0] || '';
if (!appModuleCategoryDeclaration.includes("'personal_sites'")) {
  errors.push('personal_sites is missing from AppModuleCategory');
}
if (moduleCategoryDeclaration.includes("'personal_sites'")) {
  errors.push('personal_sites must not be added to ModuleCategory');
}
if (!appSource.includes("activeTab === 'personal_sites'") || !appSource.includes('PersonalSitesHub')) {
  errors.push('App is missing the personal_sites render branch');
}

const personalSitesPath = path.join(projectRoot, 'src/components/PersonalSitesHub.tsx');
if (!fs.existsSync(personalSitesPath)) {
  errors.push('PersonalSitesHub.tsx is missing');
} else {
  const personalSitesSource = fs.readFileSync(personalSitesPath, 'utf8');
  if (/https?:\/\/|www\.|javascript:|\bhref\s*=|<a\b/i.test(personalSitesSource)) {
    errors.push('PersonalSitesHub.tsx contains an external or placeholder URL');
  }
}

const e01RelativePaths = [
  'src/components/TerminologyGuide.tsx',
  'src/components/terminology/StackReferenceModel.tsx',
  'src/components/terminology/StackArticleDirectory.tsx',
  'src/components/terminology/StackOverlapMatrix.tsx',
  'src/components/terminology/StackDecisionGuide.tsx',
  'src/components/terminology/StackScenarios.tsx',
  'src/data/stackArchitecture.ts'
];
const e01Sources = new Map<string, string>();
for (const relativePath of e01RelativePaths) {
  const absolutePath = path.join(projectRoot, relativePath);
  if (!fs.existsSync(absolutePath)) {
    errors.push(`missing E01 UI file ${relativePath}`);
    continue;
  }
  e01Sources.set(relativePath, fs.readFileSync(absolutePath, 'utf8'));
}

const terminologySource = e01Sources.get('src/components/TerminologyGuide.tsx') || '';
const referenceSource = e01Sources.get('src/components/terminology/StackReferenceModel.tsx') || '';
const articleDirectorySource = e01Sources.get('src/components/terminology/StackArticleDirectory.tsx') || '';
const overlapSource = e01Sources.get('src/components/terminology/StackOverlapMatrix.tsx') || '';
const decisionSource = e01Sources.get('src/components/terminology/StackDecisionGuide.tsx') || '';
const scenariosSource = e01Sources.get('src/components/terminology/StackScenarios.tsx') || '';
const stackArchitectureSource = e01Sources.get('src/data/stackArchitecture.ts') || '';

const overlapIntroMatch = overlapSource.match(
  /<p\s+className="([^"]+)">\s*\{\s*isZh\s*\?\s*'[^']*相似能力可以出现在多个栈中[^']*'\s*:\s*'[^']*Similar capabilities can appear in several stacks[^']*'\s*\}\s*<\/p>/
);
const expectedOverlapIntroClass = 'text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base';
if (!overlapIntroMatch) {
  errors.push('StackOverlapMatrix bilingual overlap introduction paragraph is missing');
} else if (overlapIntroMatch[1].trim().replace(/\s+/g, ' ') !== expectedOverlapIntroClass) {
  errors.push(`StackOverlapMatrix overlap introduction must use the mobile 15px and desktop 16px class contract; found ${overlapIntroMatch[1]}`);
}

for (const sideControlContract of [
  "aria-label={isZh ? '上一个概念' : 'Previous concept'}",
  "aria-label={isZh ? '下一个概念' : 'Next concept'}",
  'disabled={!canGoPrevious}',
  'disabled={!canGoNext}'
]) {
  if (!progressiveSource.includes(sideControlContract)) {
    errors.push(`story side-control contract is missing: ${sideControlContract}`);
  }
}
if (!/const canGoPrevious = activeStoryIndex > 0/.test(progressiveSource)) {
  errors.push('story previous control does not disable at the first item');
}
if (!/const canGoNext = activeStoryIndex >= 0 && activeStoryIndex < INDUSTRY_STACK_STORIES\.length - 1/.test(progressiveSource)) {
  errors.push('story next control does not disable at the last item');
}
if (/%\s*INDUSTRY_STACK_STORIES\.length/.test(progressiveSource)) {
  errors.push('story side controls must not wrap around the six-step order');
}
for (const obsoleteFooterAction of ['看下一个概念 ➔', 'Next Concept ➔']) {
  if (progressiveSource.includes(obsoleteFooterAction)) {
    errors.push(`obsolete story footer action remains: ${obsoleteFooterAction}`);
  }
}

const viewUnion = terminologySource.match(/type TerminologyView = ([^;]+);/)?.[1] || '';
const terminologyViewIds = Array.from(viewUnion.matchAll(/'([^']+)'/g), (match) => match[1]);
const expectedTerminologyViewIds = ['home', 'reference', 'articles', 'overlap', 'decision', 'scenarios'];
if (JSON.stringify(terminologyViewIds) !== JSON.stringify(expectedTerminologyViewIds)) {
  errors.push(`TerminologyGuide must declare exactly six internal view ids: ${terminologyViewIds.join(', ')}`);
}
for (const landingDestination of [
  '工业层级怎么分',
  'How the industrial layers fit together',
  '继续阅读相关文章',
  'Continue with related articles',
  '不同系统会做哪些相似的事',
  'Where system capabilities overlap',
  '怎么判断该由谁负责',
  'How to decide who should own it',
  '五种常见协作场景',
  'Five common collaboration scenarios'
]) {
  if (!terminologySource.includes(landingDestination)) {
    errors.push(`TerminologyGuide landing destination is missing: ${landingDestination}`);
  }
}
const destinationData = terminologySource.match(/const destinations:[\s\S]*?= \[([\s\S]*?)\n\];/)?.[1] || '';
const destinationIds = Array.from(destinationData.matchAll(/\bid:\s*'([^']+)'/g), (match) => match[1]);
if (JSON.stringify(destinationIds) !== JSON.stringify(['reference', 'articles', 'overlap', 'decision', 'scenarios'])) {
  errors.push(`TerminologyGuide landing must expose exactly five destinations: ${destinationIds.join(', ')}`);
}

for (const viewRenderContract of [
  { view: 'overlap', component: 'StackOverlapMatrix' },
  { view: 'decision', component: 'StackDecisionGuide' },
  { view: 'scenarios', component: 'StackScenarios' },
  { view: 'reference', component: 'StackReferenceModel' },
  { view: 'articles', component: 'StackArticleDirectory' }
]) {
  const renderPattern = new RegExp(`activeView === '${viewRenderContract.view}'[\\s\\S]{0,180}<${viewRenderContract.component}\\b`);
  if (!renderPattern.test(terminologySource)) {
    errors.push(`${viewRenderContract.component} is not rendered only through the ${viewRenderContract.view} view`);
  }
}
if (decisionSource.includes('STACK_SCENARIOS') || decisionSource.includes('ScenarioCard') || decisionSource.includes('StackScenario')) {
  errors.push('StackDecisionGuide still imports or renders scenarios');
}
if (!scenariosSource.includes('STACK_SCENARIOS') || !/STACK_SCENARIOS\.map\(\(scenario\)/.test(scenariosSource) || STACK_SCENARIOS.length !== 5) {
  errors.push('StackScenarios must consume all five existing STACK_SCENARIOS records');
}

for (const forbiddenReferenceContract of ['getArticlesForStackNode', 'onOpenArticleById', 'relatedArticles']) {
  if (referenceSource.includes(forbiddenReferenceContract)) {
    errors.push(`StackReferenceModel still contains inline article inventory contract: ${forbiddenReferenceContract}`);
  }
}
for (const directoryContract of ['getArticlesForStackNode', 'STACK_NODES', 'onOpenArticleById', '<button']) {
  if (!articleDirectorySource.includes(directoryContract)) {
    errors.push(`StackArticleDirectory contract is missing: ${directoryContract}`);
  }
}

for (const plainLanguageHeading of [
  '怎么判断该由谁负责',
  'How to decide who should own it',
  '先问五个简单问题，再看该由谁负责',
  'Ask five simple questions before assigning responsibility'
]) {
  if (!decisionSource.includes(plainLanguageHeading)) {
    errors.push(`plain-language responsibility heading is missing: ${plainLanguageHeading}`);
  }
}
for (const oldDecisionHeading of ['归属判断框架', 'Ownership decision framework', '先问五个问题，再决定放在哪个栈', 'Ask five questions before assigning a stack']) {
  if (decisionSource.includes(oldDecisionHeading)) {
    errors.push(`old responsibility heading remains: ${oldDecisionHeading}`);
  }
}

const authorViewSource = `${stackArchitectureSource}\n${referenceSource}`;
if (!authorViewSource.includes('我的观察') || !/my observation/i.test(authorViewSource)) {
  errors.push('author-view explanatory copy is missing 我的 / my wording');
}
for (const prohibitedAuthorViewForm of [/Lee\s+的观察/, /Lee['’]s observation/i, /it is Lee['’]s observation/i]) {
  if (prohibitedAuthorViewForm.test(authorViewSource)) {
    errors.push(`prohibited first-person author-view form remains: ${prohibitedAuthorViewForm}`);
  }
}

for (const [relativePath, source] of [
  ['src/components/TerminologyGuide.tsx', terminologySource],
  ['src/components/terminology/StackReferenceModel.tsx', referenceSource],
  ['src/components/terminology/StackArticleDirectory.tsx', articleDirectorySource],
  ['src/components/terminology/StackOverlapMatrix.tsx', overlapSource],
  ['src/components/terminology/StackDecisionGuide.tsx', decisionSource],
  ['src/components/terminology/StackScenarios.tsx', scenariosSource]
] as const) {
  if (/text-(?:\[(?:9|10|11)px\]|(?:9|10|11)px)/.test(source)) {
    errors.push(`${relativePath} contains 9–11px typography in a focused terminology view`);
  }
}
for (const [relativePath, source] of [
  ['src/components/terminology/StackReferenceModel.tsx', referenceSource],
  ['src/components/terminology/StackOverlapMatrix.tsx', overlapSource],
  ['src/components/terminology/StackDecisionGuide.tsx', decisionSource],
  ['src/components/terminology/StackArticleDirectory.tsx', articleDirectorySource],
  ['src/components/terminology/StackScenarios.tsx', scenariosSource]
] as const) {
  if (!/text-2xl[\s\S]{0,120}sm:text-3xl/.test(source)) {
    errors.push(`${relativePath} is missing the mobile/desktop primary title font floor`);
  }
  if (!/text-sm[\s\S]{0,120}sm:text-base/.test(source)) {
    errors.push(`${relativePath} is missing the mobile/desktop explanatory body font floor`);
  }
}

if (errors.length > 0) {
  console.error(`FAIL validate:ui errors=${errors.length}`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`PASS validate:ui articles=${INITIAL_ARTICLES.length} covers=${seenPaths.size} assets=${seenPaths.size} journal-labels=2 ui-files=${requiredUiFiles.length}`);
}

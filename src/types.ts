export type ModuleCategory = 
  | 'terminology'
  | 'articles_archive'
  | 'productivity_ai'
  | 'edge_ai'
  | 'ai_it'
  | 'plc' 
  | 'scada' 
  | 'digital_twin' 
  | 'erp_cloud' 
  | 'mes' 
  | 'embedded' 
  | 'intelligence' 
  | 'navigation' 
  | 'future';

// Primary navigation can expose cross-cutting destinations that are not
// article/content categories. Keep ModuleCategory narrow for existing data
// consumers while making utility destinations explicit.
export type AppModuleCategory = 'overview' | ModuleCategory | 'projects_works' | 'personal_sites';

export type UserRole = 'business' | 'engineer' | 'all';
export type AppTheme = 'light' | 'dark';
export type AppLanguage = 'zh' | 'en';

export type ContentEvidenceClass =
  | 'standard'
  | 'vendor_fact'
  | 'engineering_practice'
  | 'illustrative_example'
  | 'author_view';

export type StandardLevel = 0 | 1 | 2 | 3 | 4;

export type StandardStackNodeId =
  | 'physical_process'
  | 'sensing_actuation'
  | 'control_supervision'
  | 'manufacturing_operations'
  | 'business_planning';

export type ExtensionStackPlaneId = 'edge_intelligence' | 'industrial_cloud_ai';
export type CrossDomainNodeId = 'cross_domain_practice';
export type StackNodeId = StandardStackNodeId | ExtensionStackPlaneId | CrossDomainNodeId;

export type StackRoleId = 'PLC' | 'Edge' | 'SCADA' | 'MES' | 'ERP' | 'Cloud';
export type RoleStrength = 'primary' | 'supporting' | 'conditional' | 'not_owner';

export type StackCapabilityId =
  | 'sense_collect'
  | 'deterministic_control'
  | 'protocol_connectivity'
  | 'buffer_preprocess'
  | 'ai_inference'
  | 'supervisory_operation'
  | 'alarm_event_management'
  | 'historian_storage'
  | 'production_orchestration'
  | 'quality_traceability'
  | 'planning_logistics'
  | 'cross_site_analytics'
  | 'safety_control';

export interface BilingualEvidenceText {
  zh: string;
  en: string;
  evidenceClass: ContentEvidenceClass;
  sourceIds?: string[];
}

export interface StackReferenceSource {
  id: string;
  labelZh: string;
  labelEn: string;
  url: string;
  descriptionZh: string;
  descriptionEn: string;
  evidenceClass: ContentEvidenceClass;
}

export interface StackArchitectureNode {
  id: StackNodeId;
  kind: 'standard' | 'extension' | 'cross_domain';
  standardLevel?: StandardLevel;
  nameZh: string;
  nameEn: string;
  purpose: BilingualEvidenceText;
  scope: BilingualEvidenceText;
  typicalTimeHorizon: BilingualEvidenceText;
  authorityBoundary: BilingualEvidenceText;
  failureConsequence: BilingualEvidenceText;
  relatedArticleIds: string[];
}

export interface StackRoleRecord {
  roleId: StackRoleId;
  labelZh: string;
  labelEn: string;
  responsibility: BilingualEvidenceText;
  authorityBoundary: BilingualEvidenceText;
  typicalTimeHorizon: BilingualEvidenceText;
  failureConsequence: BilingualEvidenceText;
}

export interface StackCapability {
  id: StackCapabilityId;
  nameZh: string;
  nameEn: string;
  description: BilingualEvidenceText;
}

export interface StackMatrixEntry {
  roleId: StackRoleId;
  capabilityId: StackCapabilityId;
  strength: RoleStrength;
  rationaleZh: string;
  rationaleEn: string;
  evidenceClass: ContentEvidenceClass;
}

export interface StackDecisionAxis {
  id: string;
  labelZh: string;
  labelEn: string;
  questionZh: string;
  questionEn: string;
  guidanceZh: string;
  guidanceEn: string;
  evidenceClass: ContentEvidenceClass;
}

export interface StackScenarioStep {
  roleId: StackRoleId;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  evidenceClass: ContentEvidenceClass;
}

export interface StackScenario {
  id: string;
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  steps: StackScenarioStep[];
  safetyNote?: BilingualEvidenceText;
}

export interface StackAuthorView {
  titleZh: string;
  titleEn: string;
  statementZh: string;
  statementEn: string;
  evidenceClass: 'author_view';
}

export interface StackEvidenceNote {
  id: string;
  titleZh: string;
  titleEn: string;
  statement: BilingualEvidenceText;
}

export interface ArticleStackBinding {
  articleId: string;
  primaryNodeId: StackNodeId;
  relatedNodeIds: StackNodeId[];
  capabilityIds: StackCapabilityId[];
  relationSummaryZh: string;
  relationSummaryEn: string;
}

export interface UserAuth {
  isAdmin: boolean;
  username: string;
  loginTime?: string;
}


export interface ArticleValueOutcomes {
  visualAesthetic?: string; // 视觉呈现与直观交互
  visualAestheticEn?: string;
  efficiencyGain?: string;  // 效率提升与吞吐加速
  efficiencyGainEn?: string;
  managementRigor?: string; // 管理规范与合规控制
  managementRigorEn?: string;
}

export interface ArticleCover {
  src: string;
  altZh: string;
  altEn: string;
}

export interface Article {
  id: string;
  title: string;
  titleEn?: string;
  category: ModuleCategory;
  categoryEn?: string;
  summary: string;
  summaryEn?: string;
  content: string;
  contentEn?: string;
  tags: string[];
  tagsEn?: string[];
  date: string;
  readTime: string;
  readTimeEn?: string;
  author: string;
  authorEn?: string;
  starred?: boolean;
  valueOutcomes?: ArticleValueOutcomes;
  cover?: ArticleCover;
  codeSnippet?: {
    language: string;
    code: string;
    filename?: string;
  };
  attachments?: {
    name: string;
    type: string;
    size: string;
  }[];
}

export interface TerminologyItem {
  id: string;
  term: string;
  termEn: string;
  shortTag: string;
  stackLevel: StackNodeId;
  stackLevelNumber?: StandardLevel;
  stackLayerNameZh: string;
  stackLayerNameEn: string;
  depthScopeZh: string;
  depthScopeEn: string;
  timeResolution: string;
  category: 'foundation' | 'ot_control' | 'data_pipeline' | 'digital_twin' | 'enterprise_ai';
  categoryLabelZh: string;
  categoryLabelEn: string;
  evidenceClass: ContentEvidenceClass;
  
  // 1. 大白话生活比喻与严谨专业定义
  metaphor: string; // 通俗生活比喻（人话）
  metaphorEn: string;
  whatIsIt: string; // 严谨专业定义
  whatIsItEn: string;

  // 现场过程专属及通用：用来干什么 & 工业落地案例（如螺丝拧紧）
  purposeAndFunction?: string;
  purposeAndFunctionEn?: string;
  exampleScenario: string; // 落地场景案例
  exampleScenarioEn: string;

  // 2. 为什么工业喜欢/为什么需要它（代替直接写痛点和运营价值）
  whyNeedItTitleZh?: string;
  whyNeedItTitleEn?: string;
  whyNeedItPoints?: {
    titleZh: string;
    titleEn: string;
    descZh: string;
    descEn: string;
  }[];

  // 3. 落地实施流程（按实际功能与接口边界描述）
  applicationFlow?: {
    step: number;
    title: string;
    titleEn: string;
    desc: string;
    descEn: string;
  }[];

  // 4. 必备技能树（按实际角色与责任边界描述）
  prerequisites?: {
    field: string;
    fieldEn: string;
    skills: string[];
  }[];

  // 5. 智能化展望（Agent接入、版本管理、功能模块化等）
  intelligentOutlook?: {
    titleZh: string;
    titleEn: string;
    descZh: string;
    descEn: string;
    tagZh?: string;
    tagEn?: string;
  }[];

  // Level 4 business planning 国内外常用服务提供商
  erpVendors?: {
    categoryZh: string;
    categoryEn: string;
    vendors: { name: string; country: string; highlightZh: string; highlightEn: string }[];
  }[];

  // Industrial Cloud & Enterprise AI non-numbered extension outlook
  grandVisionPoints?: {
    titleZh: string;
    titleEn: string;
    descZh: string;
    descEn: string;
  }[];

  // 兼容字段
  valueOutcomes?: {
    visual: string;
    visualEn: string;
    efficiency: string;
    efficiencyEn: string;
    management: string;
    managementEn: string;
  };
  businessValue?: string[];
  businessValueEn?: string[];
  relatedModule?: ModuleCategory;
}

export interface PlcCommit {
  id: string;
  hash: string;
  message: string;
  messageEn?: string;
  author: string;
  date: string;
  branch: string;
  changedFiles: {
    filename: string;
    type: 'SCL' | 'DB' | 'FB' | 'FC' | 'UDT' | 'XML';
    status: 'modified' | 'added' | 'deleted';
    additions: number;
    deletions: number;
    diffBefore: string;
    diffAfter: string;
  }[];
}

export interface PlcBlock {
  id: string;
  name: string;
  type: 'FB' | 'FC' | 'DB' | 'UDT' | 'OB';
  language: 'SCL' | 'LAD' | 'FBD' | 'XML' | 'DB';
  size: string;
  lastModified: string;
  opennessExported: boolean;
  content: string;
}

export interface HardwareProject {
  id: string;
  title: string;
  titleEn?: string;
  type: 'custom_designed' | 'opensource_derivative';
  mcu: string;
  description: string;
  descriptionEn?: string;
  specs: {
    voltage: string;
    interfaces: string[];
    pcbLayers: number;
    dimensions: string;
    samplingRate?: string;
    protection?: string;
  };
  status: 'Mass Production' | 'Testing' | 'Prototype' | 'Design Done';
  tags: string[];
  schematicSummary: string;
  pinoutSummary: string[];
  firmwareStack: string;
  sampleCode?: string;
}

export interface FutureCard {
  id: string;
  title: string;
  titleEn?: string;
  category: string;
  categoryEn?: string;
  status: 'Planning' | 'In Research' | 'Prototype' | 'Reserved';
  description: string;
  descriptionEn?: string;
  techStack: string[];
  targetMilestone: string;
  iconName: string;
}

export interface AlarmItem {
  id: string;
  timestamp: string;
  level: 'CRITICAL' | 'WARNING' | 'INFO';
  source: string;
  message: string;
  value: number | string;
  threshold: number | string;
  acknowledged: boolean;
}

export interface ProductionOrder {
  id: string;
  orderNumber: string;
  productName: string;
  targetQuantity: number;
  completedQuantity: number;
  scrapQuantity: number;
  status: 'In Production' | 'Completed' | 'Pending' | 'Paused';
  startTime: string;
  plannedEndTime: string;
}

// Information Clip & Intelligence Hub Item
export interface InfoClip {
  id: string;
  title: string;
  titleEn?: string;
  type: 'news' | 'video' | 'tutorial' | 'paper' | 'repo';
  url?: string;
  rawContent: string;
  aiSummary: string;
  keyInsights: string[];
  targetModule: ModuleCategory;
  tags: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  authorOrSource: string;
  addedDate: string;
  knowledgeNodes: string[];
}

// Navigation Bookmark Item
export interface NavBookmark {
  id: string;
  name: string;
  nameEn: string;
  category: 'plc_automation' | 'protocols_opensource' | 'embedded_eda' | 'iiot_database' | 'ai_vision' | 'standards_community';
  url: string;
  description: string;
  descriptionEn: string;
  iconType: string;
  tags: string[];
  isPopular?: boolean;
}

// Digital Twin Reality vs Hype Comparison Item
export interface DigitalTwinComparisonItem {
  dimension: string;
  dimensionEn: string;
  hype: string;
  hypeEn: string;
  reality: string;
  realityEn: string;
  engineeringApproach: string;
  engineeringApproachEn: string;
}

// ERP to MES Flow Item
export interface ErpMesFlowStep {
  step: number;
  level: 'Level 4 ERP' | 'Level 3 MES' | 'SCADA L2/L3 boundary' | 'Level 2 control';
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  dataExchanged: string;
}

export interface MatchedResource {
  id: string;
  type: 'article' | 'terminology' | 'module' | 'bookmark';
  title: string;
  titleEn?: string;
  category?: ModuleCategory;
  relevanceScore: number; // 0.0 - 1.0
  relevanceText: string; // e.g. "🎯 极高可能与您的需求匹配 (~96%)"
  reason: string; // why this matches
  url?: string;
  articleId?: string;
  terminologyId?: string;
  targetModule?: ModuleCategory;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  matchedResources?: MatchedResource[];
  isNotFound?: boolean;
  suggestIssueCreation?: boolean;
  prefilledIssueTopic?: string;
}

export interface UserSubmittedIssue {
  id: string;
  title: string;
  category: string;
  description: string;
  email?: string;
  urgency: 'normal' | 'urgent' | 'feature_request';
  status: 'Received' | 'In Review' | 'Planned in Sprint';
  createdAt: string;
}

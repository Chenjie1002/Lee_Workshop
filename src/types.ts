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

export type UserRole = 'business' | 'engineer' | 'all';
export type AppTheme = 'light' | 'dark';
export type AppLanguage = 'zh' | 'en';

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
  stackLevel: 'L0_SENSOR' | 'L1_PLC' | 'L2_EDGE' | 'L2_SCADA' | 'L3_MES' | 'L4_ERP' | 'L5_CLOUD';
  stackLevelNumber: number; // 0, 1, 2, 2.5, 3, 4, 5
  stackLayerNameZh: string;
  stackLayerNameEn: string;
  depthScopeZh: string;
  depthScopeEn: string;
  timeResolution: string;
  category: 'foundation' | 'ot_control' | 'data_pipeline' | 'digital_twin' | 'enterprise_ai';
  categoryLabelZh: string;
  categoryLabelEn: string;
  
  // 1. 大白话生活比喻与严谨专业定义
  metaphor: string; // 通俗生活比喻（人话）
  metaphorEn: string;
  whatIsIt: string; // 严谨专业定义
  whatIsItEn: string;

  // L0 专属及通用：用来干什么 & 工业落地案例（如螺丝拧紧）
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

  // 3. 落地实施流程（L2, L2.5, L3等）
  applicationFlow?: {
    step: number;
    title: string;
    titleEn: string;
    desc: string;
    descEn: string;
  }[];

  // 4. 必备技能树（L1, L2, L2.5, L3等）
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

  // L4 ERP 国内外常用服务提供商
  erpVendors?: {
    categoryZh: string;
    categoryEn: string;
    vendors: { name: string; country: string; highlightZh: string; highlightEn: string }[];
  }[];

  // L5 宏观愿景与前沿探索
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
  level: 'L4 ERP' | 'L3 MES' | 'L2 SCADA' | 'L1 PLC';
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

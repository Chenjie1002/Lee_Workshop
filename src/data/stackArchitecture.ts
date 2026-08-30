import {
  Article,
  ArticleStackBinding,
  BilingualEvidenceText,
  ContentEvidenceClass,
  StackArchitectureNode,
  StackAuthorView,
  StackCapability,
  StackCapabilityId,
  StackDecisionAxis,
  StackEvidenceNote,
  StackMatrixEntry,
  StackNodeId,
  StackReferenceSource,
  StackRoleId,
  StackRoleRecord,
  StackScenario,
  RoleStrength
} from '../types';

const statement = (
  zh: string,
  en: string,
  evidenceClass: ContentEvidenceClass,
  sourceIds?: string[]
): BilingualEvidenceText => ({ zh, en, evidenceClass, sourceIds });

export const STACK_EVIDENCE_CLASS_LABELS: Record<ContentEvidenceClass, { zh: string; en: string }> = {
  standard: { zh: '标准基准', en: 'Standards baseline' },
  vendor_fact: { zh: '厂商事实', en: 'Vendor fact' },
  engineering_practice: { zh: '工程实践', en: 'Engineering practice' },
  illustrative_example: { zh: '示例说明', en: 'Illustrative example' },
  author_view: { zh: '我的观察', en: 'My observation' }
};

export const STACK_SOURCES: StackReferenceSource[] = [
  {
    id: 'isa95_official',
    labelZh: 'ISA-95 官方说明',
    labelEn: 'ISA-95 official description',
    url: 'https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard',
    descriptionZh: '用于 ISA-95 五个标准层级与 SCADA/MES Level 3 说明。',
    descriptionEn: 'First-party reference for the five ISA-95 levels and SCADA/MES Level 3 context.',
    evidenceClass: 'standard'
  },
  {
    id: 'siemens_nvidia_2025',
    labelZh: 'Siemens × NVIDIA 2025 公告',
    labelEn: 'Siemens × NVIDIA 2025 announcement',
    url: 'https://press.siemens.com/jp/en/pressrelease/pr-20250611',
    descriptionZh: '厂商一手事实：工业 AI、数字孪生、加速计算与制造工作流协同。',
    descriptionEn: 'First-party vendor context on industrial AI, digital twins, accelerated computing, and manufacturing workflows.',
    evidenceClass: 'vendor_fact'
  },
  {
    id: 'siemens_nvidia_2026',
    labelZh: 'Siemens × NVIDIA 2026 公告',
    labelEn: 'Siemens × NVIDIA 2026 announcement',
    url: 'https://nvidianews.nvidia.com/news/siemens-and-nvidia-expand-partnership-industrial-ai-operating-system',
    descriptionZh: '厂商一手事实：AI 加速的设计、仿真、制造、运营与供应链方向。',
    descriptionEn: 'First-party vendor context on AI-accelerated design, simulation, manufacturing, operations, and supply chains.',
    evidenceClass: 'vendor_fact'
  }
];

export const STACK_CAPABILITIES: StackCapability[] = [
  {
    id: 'sense_collect',
    nameZh: '感知与采集',
    nameEn: 'Sensing & data acquisition',
    description: statement('读取现场信号、设备状态和测量值。', 'Reads field signals, equipment states, and measurements.', 'engineering_practice')
  },
  {
    id: 'deterministic_control',
    nameZh: '确定性控制',
    nameEn: 'Deterministic control',
    description: statement('在有界时序内执行状态机、闭环和动作逻辑。', 'Executes state, closed-loop, and action logic within bounded timing.', 'engineering_practice')
  },
  {
    id: 'protocol_connectivity',
    nameZh: '协议互联与转换',
    nameEn: 'Protocol connectivity & conversion',
    description: statement('连接异构设备并转换通信协议或数据模型。', 'Connects heterogeneous devices and translates protocols or data models.', 'engineering_practice')
  },
  {
    id: 'buffer_preprocess',
    nameZh: '缓冲与预处理',
    nameEn: 'Buffering & preprocessing',
    description: statement('在传输前暂存、过滤、聚合和提取特征。', 'Buffers, filters, aggregates, and extracts features before transport.', 'engineering_practice')
  },
  {
    id: 'ai_inference',
    nameZh: 'AI 推理',
    nameEn: 'AI inference',
    description: statement('执行诊断、分类、预测或其他模型推理。', 'Runs diagnostic, classification, predictive, or other model inference.', 'engineering_practice')
  },
  {
    id: 'supervisory_operation',
    nameZh: '监督操作',
    nameEn: 'Supervisory operation',
    description: statement('提供操作员可见的状态、模式和经授权的监督命令。', 'Provides operator-visible state, modes, and authorized supervisory commands.', 'engineering_practice')
  },
  {
    id: 'alarm_event_management',
    nameZh: '报警与事件管理',
    nameEn: 'Alarm & event management',
    description: statement('管理报警优先级、确认、抑制、事件记录和上下文。', 'Manages alarm priority, acknowledgement, suppression, event history, and context.', 'engineering_practice')
  },
  {
    id: 'historian_storage',
    nameZh: '历史数据与存储',
    nameEn: 'Historian & storage',
    description: statement('保存过程趋势、生产记录、长周期数据或可检索的历史事实。', 'Stores process trends, production records, long-horizon data, or searchable history.', 'engineering_practice')
  },
  {
    id: 'production_orchestration',
    nameZh: '生产编排',
    nameEn: 'Production orchestration',
    description: statement('把生产意图分解为工单、工序、资源和执行约束。', 'Decomposes production intent into orders, operations, resources, and execution constraints.', 'engineering_practice')
  },
  {
    id: 'quality_traceability',
    nameZh: '质量与追溯',
    nameEn: 'Quality & traceability',
    description: statement('绑定物料、人员、设备、工艺参数和产品结果。', 'Binds materials, people, equipment, process parameters, and product results.', 'engineering_practice')
  },
  {
    id: 'planning_logistics',
    nameZh: '计划与物流',
    nameEn: 'Planning & logistics',
    description: statement('协调订单、物料、采购、交付、成本和财务计划。', 'Coordinates orders, materials, procurement, delivery, cost, and financial plans.', 'engineering_practice')
  },
  {
    id: 'cross_site_analytics',
    nameZh: '跨站点分析与集中计算',
    nameEn: 'Cross-site analytics & centralized computing',
    description: statement('汇聚多个工厂或业务域，支持长周期分析、训练和集中计算。', 'Aggregates plants or business domains for long-horizon analysis, training, and centralized compute.', 'engineering_practice')
  },
  {
    id: 'safety_control',
    nameZh: '安全控制',
    nameEn: 'Safety control',
    description: statement('执行经过适当设计、验证和认证的安全功能与独立保护动作。', 'Executes appropriately designed, validated, and certified safety functions and independent protective actions.', 'engineering_practice')
  }
];

export const STACK_ROLE_RECORDS: StackRoleRecord[] = [
  {
    roleId: 'PLC',
    labelZh: 'PLC',
    labelEn: 'PLC',
    responsibility: statement('在设备和单元现场执行确定性逻辑、状态机、联锁和受限动作。', 'Executes deterministic logic, state machines, interlocks, and bounded actions at the machine or cell.', 'engineering_practice'),
    authorityBoundary: statement('可以验证机器状态并驱动普通执行器；安全动作须由合适的安全 PLC、SIS、继电器或独立保护系统承担。', 'Validates machine state and drives ordinary actuators; safety actions belong to an appropriate safety PLC, SIS, relay, or independent protection system.', 'engineering_practice'),
    typicalTimeHorizon: statement('微秒、毫秒和设备扫描周期。', 'Microseconds, milliseconds, and device scan cycles.', 'engineering_practice'),
    failureConsequence: statement('控制时序、设备状态或联锁不正确可能造成设备损坏或安全风险，因此必须保持有界、可验证。', 'Incorrect timing, state, or interlocks can damage equipment or create safety risk, so behavior must remain bounded and verifiable.', 'engineering_practice')
  },
  {
    roleId: 'Edge',
    labelZh: '边缘',
    labelEn: 'Edge',
    responsibility: statement('在靠近数据源的位置做协议适配、缓冲、预处理和低延迟分析。', 'Performs protocol adaptation, buffering, preprocessing, and low-latency analytics close to the data source.', 'engineering_practice'),
    authorityBoundary: statement('可按部署和认证条件跨越 L1–L3 提供局部能力；普通边缘设备不是确定性机器控制或认证安全功能的默认最终责任方。', 'Can span L1–L3 depending on deployment and certification; ordinary edge devices are not the default final owner of deterministic machine control or certified safety functions.', 'engineering_practice'),
    typicalTimeHorizon: statement('毫秒、秒和短时断网缓冲窗口。', 'Milliseconds, seconds, and short disconnected-buffer windows.', 'engineering_practice'),
    failureConsequence: statement('异常通常表现为数据延迟、丢失、误诊断或局部服务退化；必须设计断网和回退边界。', 'Failures usually appear as delayed or lost data, false diagnostics, or degraded local service; disconnect and fallback boundaries must be designed.', 'engineering_practice')
  },
  {
    roleId: 'SCADA',
    labelZh: 'SCADA',
    labelEn: 'SCADA',
    responsibility: statement('汇聚现场状态，提供监控、监督操作、报警事件管理和过程历史。', 'Aggregates field state and provides monitoring, supervisory operation, alarm/event management, and process history.', 'standard'),
    authorityBoundary: statement('按功能可落在 Level 2 监督控制或 Level 3 制造运营活动；产品标签本身不决定 ISA-95 层级。', 'By function it can sit in Level 2 supervisory control or Level 3 manufacturing operations; the product label does not determine the ISA-95 level.', 'standard', ['isa95_official']),
    typicalTimeHorizon: statement('秒、分钟和班次内的过程观察与操作。', 'Seconds, minutes, and within-shift process observation and operation.', 'engineering_practice'),
    failureConsequence: statement('可能失去态势可见性、报警处理和操作入口，但不应因此把安全保护迁移给普通 SCADA。', 'Visibility, alarm handling, and operator access may be lost, but safety protection must not thereby be transferred to ordinary SCADA.', 'engineering_practice')
  },
  {
    roleId: 'MES',
    labelZh: 'MES',
    labelEn: 'MES',
    responsibility: statement('管理制造运营、工单执行、质量、追溯、资源和生产上下文。', 'Manages manufacturing operations, order execution, quality, traceability, resources, and production context.', 'standard', ['isa95_official']),
    authorityBoundary: statement('下达生产意图和受控配方版本，不能越过接口直接成为线圈级或安全动作的最终责任方。', 'Issues production intent and controlled recipe versions; it cannot bypass interfaces to become the final owner of coil-level or safety actions.', 'engineering_practice'),
    typicalTimeHorizon: statement('秒、分钟、工序、班次和生产日。', 'Seconds, minutes, operations, shifts, and production days.', 'engineering_practice'),
    failureConsequence: statement('可能造成工单、质量履历或生产节拍失真；设备应在边界内保持可控或进入定义好的降级状态。', 'Orders, genealogy, or production cadence may become inaccurate; equipment should remain controllable within boundaries or enter a defined degraded state.', 'engineering_practice')
  },
  {
    roleId: 'ERP',
    labelZh: 'ERP',
    labelEn: 'ERP',
    responsibility: statement('协调企业计划、采购、库存、交付、成本和财务业务。', 'Coordinates enterprise planning, procurement, inventory, delivery, cost, and finance.', 'standard', ['isa95_official']),
    authorityBoundary: statement('提供订单、物料和交付意图；通过 MES 等接口进入制造执行，不直接拥有现场控制权。', 'Provides order, material, and delivery intent; enters manufacturing execution through interfaces such as MES and does not own field control directly.', 'engineering_practice'),
    typicalTimeHorizon: statement('小时、班次、天、月和集团计划周期。', 'Hours, shifts, days, months, and group planning cycles.', 'engineering_practice'),
    failureConsequence: statement('可能造成计划、库存或结算延迟；不应因为业务系统不可用而让现场安全依赖其在线状态。', 'Planning, inventory, or settlement may be delayed; shop-floor safety must not depend on the business system being online.', 'engineering_practice')
  },
  {
    roleId: 'Cloud',
    labelZh: '云与集中式基础设施',
    labelEn: 'Cloud & centralized infrastructure',
    responsibility: statement('汇聚跨站点数据，承接弹性计算、模型训练、长周期分析和企业协同。', 'Aggregates cross-site data and provides elastic compute, model training, long-horizon analytics, and enterprise coordination.', 'engineering_practice'),
    authorityBoundary: statement('可以协调企业或跨工厂决策，但不是车间硬实时控制、安全保护或现场离线自治的默认所有者。', 'Can coordinate enterprise or multi-plant decisions, but is not the default owner of shop-floor hard-real-time control, safety protection, or offline local autonomy.', 'engineering_practice'),
    typicalTimeHorizon: statement('小时、天、月和跨工厂长期趋势。', 'Hours, days, months, and long-term cross-plant trends.', 'engineering_practice'),
    failureConsequence: statement('通常表现为分析、训练或跨站点协同不可用；现场系统应按设计继续本地运行或安全降级。', 'Failures usually affect analytics, training, or cross-site coordination; local systems should continue or degrade safely by design.', 'engineering_practice')
  }
];

const roleName = (roleId: StackRoleId, lang: 'zh' | 'en') => {
  const role = STACK_ROLE_RECORDS.find((item) => item.roleId === roleId);
  return role ? (lang === 'zh' ? role.labelZh : role.labelEn) : roleId;
};

const capabilityName = (capabilityId: StackCapabilityId, lang: 'zh' | 'en') => {
  const capability = STACK_CAPABILITIES.find((item) => item.id === capabilityId);
  return capability ? (lang === 'zh' ? capability.nameZh : capability.nameEn) : capabilityId;
};

const strengthRationale = (strength: RoleStrength, lang: 'zh' | 'en') => {
  const textByStrength: Record<RoleStrength, { zh: string; en: string }> = {
    primary: {
      zh: '通常承担该责任的主责，但仍受具体功能边界约束。',
      en: 'Normally owns this responsibility, subject to the boundary of the actual function.'
    },
    supporting: {
      zh: '提供数据、局部能力或协同支持，最终主责通常在其他角色。',
      en: 'Provides data, local capability, or assistance; final ownership usually sits elsewhere.'
    },
    conditional: {
      zh: '只有在产品、认证、数据路径和部署条件满足时才可承担，不能泛化为固定层级。',
      en: 'Applies only when product, certification, data path, and deployment conditions support it; it is not a fixed layer assignment.'
    },
    not_owner: {
      zh: '不应被当作该能力的最终责任方，避免越过接口和安全边界。',
      en: 'Must not be treated as the final owner of this capability, avoiding interface and safety boundary violations.'
    }
  };
  return textByStrength[strength][lang];
};

const ROLE_ORDER: StackRoleId[] = ['PLC', 'Edge', 'SCADA', 'MES', 'ERP', 'Cloud'];
const CAPABILITY_ORDER: StackCapabilityId[] = STACK_CAPABILITIES.map((capability) => capability.id);

const ROLE_STRENGTHS: Record<StackRoleId, Record<StackCapabilityId, RoleStrength>> = {
  PLC: {
    sense_collect: 'primary',
    deterministic_control: 'primary',
    protocol_connectivity: 'supporting',
    buffer_preprocess: 'supporting',
    ai_inference: 'conditional',
    supervisory_operation: 'supporting',
    alarm_event_management: 'conditional',
    historian_storage: 'supporting',
    production_orchestration: 'not_owner',
    quality_traceability: 'supporting',
    planning_logistics: 'not_owner',
    cross_site_analytics: 'not_owner',
    safety_control: 'conditional'
  },
  Edge: {
    sense_collect: 'supporting',
    deterministic_control: 'conditional',
    protocol_connectivity: 'primary',
    buffer_preprocess: 'primary',
    ai_inference: 'primary',
    supervisory_operation: 'supporting',
    alarm_event_management: 'supporting',
    historian_storage: 'supporting',
    production_orchestration: 'conditional',
    quality_traceability: 'supporting',
    planning_logistics: 'not_owner',
    cross_site_analytics: 'conditional',
    safety_control: 'not_owner'
  },
  SCADA: {
    sense_collect: 'primary',
    deterministic_control: 'not_owner',
    protocol_connectivity: 'primary',
    buffer_preprocess: 'supporting',
    ai_inference: 'conditional',
    supervisory_operation: 'primary',
    alarm_event_management: 'primary',
    historian_storage: 'primary',
    production_orchestration: 'supporting',
    quality_traceability: 'supporting',
    planning_logistics: 'not_owner',
    cross_site_analytics: 'conditional',
    safety_control: 'not_owner'
  },
  MES: {
    sense_collect: 'supporting',
    deterministic_control: 'not_owner',
    protocol_connectivity: 'supporting',
    buffer_preprocess: 'supporting',
    ai_inference: 'conditional',
    supervisory_operation: 'supporting',
    alarm_event_management: 'supporting',
    historian_storage: 'supporting',
    production_orchestration: 'primary',
    quality_traceability: 'primary',
    planning_logistics: 'supporting',
    cross_site_analytics: 'conditional',
    safety_control: 'not_owner'
  },
  ERP: {
    sense_collect: 'not_owner',
    deterministic_control: 'not_owner',
    protocol_connectivity: 'not_owner',
    buffer_preprocess: 'not_owner',
    ai_inference: 'conditional',
    supervisory_operation: 'not_owner',
    alarm_event_management: 'not_owner',
    historian_storage: 'supporting',
    production_orchestration: 'supporting',
    quality_traceability: 'supporting',
    planning_logistics: 'primary',
    cross_site_analytics: 'supporting',
    safety_control: 'not_owner'
  },
  Cloud: {
    sense_collect: 'supporting',
    deterministic_control: 'not_owner',
    protocol_connectivity: 'supporting',
    buffer_preprocess: 'supporting',
    ai_inference: 'primary',
    supervisory_operation: 'not_owner',
    alarm_event_management: 'supporting',
    historian_storage: 'conditional',
    production_orchestration: 'conditional',
    quality_traceability: 'supporting',
    planning_logistics: 'supporting',
    cross_site_analytics: 'primary',
    safety_control: 'not_owner'
  }
};

export const STACK_MATRIX: StackMatrixEntry[] = ROLE_ORDER.flatMap((roleId) =>
  CAPABILITY_ORDER.map((capabilityId) => {
    const strength = ROLE_STRENGTHS[roleId][capabilityId];
    return {
      roleId,
      capabilityId,
      strength,
      rationaleZh: `${roleName(roleId, 'zh')}在“${capabilityName(capabilityId, 'zh')}”上的定位：${strengthRationale(strength, 'zh')}`,
      rationaleEn: `${roleName(roleId, 'en')} for “${capabilityName(capabilityId, 'en')}": ${strengthRationale(strength, 'en')}`,
      evidenceClass: 'engineering_practice'
    };
  })
);

export const getStackMatrixEntry = (roleId: StackRoleId, capabilityId: StackCapabilityId) =>
  STACK_MATRIX.find((entry) => entry.roleId === roleId && entry.capabilityId === capabilityId);

export const STACK_DECISION_AXES: StackDecisionAxis[] = [
  {
    id: 'time_scale',
    labelZh: '时间尺度',
    labelEn: 'Time scale',
    questionZh: '这个决定需要在多快的时间内生效？',
    questionEn: 'How quickly must this decision take effect?',
    guidanceZh: '微秒/毫秒通常靠近控制；秒/分钟适合监督与执行；班次/天适合制造运营；月度/集团范围适合计划与跨站点分析。',
    guidanceEn: 'Microseconds/milliseconds stay close to control; seconds/minutes suit supervision and execution; shifts/days suit operations; monthly/group-wide horizons suit planning and cross-site analysis.',
    evidenceClass: 'engineering_practice'
  },
  {
    id: 'authority',
    labelZh: '权威边界',
    labelEn: 'Authority',
    questionZh: '谁能对结果承担最终责任？',
    questionEn: 'Which role can own the final responsibility for the outcome?',
    guidanceZh: '物理输出由控制与执行边界负责；监督命令由 SCADA/HMI 等经授权入口发出；生产意图由 MES 承接；业务计划由 ERP 或企业系统提供。',
    guidanceEn: 'Physical output belongs at the control/actuation boundary; authorized supervisory entry points issue commands; MES carries production intent; ERP or enterprise systems provide business plans.',
    evidenceClass: 'engineering_practice'
  },
  {
    id: 'scope',
    labelZh: '作用范围',
    labelEn: 'Scope',
    questionZh: '问题发生在信号、设备、产线还是集团？',
    questionEn: 'Is the problem about a signal, machine, line, plant, or group?',
    guidanceZh: '信号级靠近设备；机台/单元由控制与边缘协同；产线/车间由 SCADA 与 MES 组织；工厂群由 ERP、云和集中式分析协调。',
    guidanceEn: 'Signal-level work stays near devices; machine/cell work is shared by control and edge; line/workshop work is organized by SCADA and MES; plant groups are coordinated by ERP, cloud, and centralized analytics.',
    evidenceClass: 'engineering_practice'
  },
  {
    id: 'failure_consequence',
    labelZh: '失败后果',
    labelEn: 'Failure consequence',
    questionZh: '断开、延迟或误判会造成什么？',
    questionEn: 'What happens if the function disconnects, delays, or misclassifies?',
    guidanceZh: '涉及安全或硬实时的功能必须有独立、可验证的保护路径；可接受延迟或重试的任务才适合上移到运营、企业或云端。',
    guidanceEn: 'Safety- or hard-real-time functions need an independent, verifiable protection path; only delay- or retry-tolerant work should move into operations, enterprise, or cloud layers.',
    evidenceClass: 'engineering_practice'
  },
  {
    id: 'data_lifecycle',
    labelZh: '数据生命周期',
    labelEn: 'Data lifecycle',
    questionZh: '数据是瞬时 I/O、短时缓冲、过程历史、产品履历还是企业长期数据？',
    questionEn: 'Is the data transient I/O, a short buffer, process history, product genealogy, or long-term enterprise data?',
    guidanceZh: '瞬时 I/O 留在现场；短时断网数据由边缘缓冲；过程趋势由 SCADA 归档；产品履历由 MES 组织；跨站点长期数据由企业或云平台治理。',
    guidanceEn: 'Transient I/O stays at the field boundary; edge buffers short disconnects; SCADA archives process trends; MES organizes product genealogy; enterprise or cloud platforms govern long-term cross-site data.',
    evidenceClass: 'engineering_practice'
  }
];

export const STACK_SCENARIOS: StackScenario[] = [
  {
    id: 'alarm',
    titleZh: '报警：从设备状态到运营上下文',
    titleEn: 'Alarm: From equipment state to operational context',
    summaryZh: '同一个报警信号在不同角色中有不同责任：检测、解释、呈现、运营评估和跨站点分析不能混为一谈。',
    summaryEn: 'The same alarm signal has different responsibilities across roles: detection, interpretation, presentation, operational impact, and fleet analysis are not interchangeable.',
    steps: [
      { roleId: 'PLC', titleZh: '检测确定性条件', titleEn: 'Detect deterministic conditions', descriptionZh: 'PLC 检测设备条件并暴露可验证的设备状态。', descriptionEn: 'The PLC detects equipment conditions and exposes verifiable device state.', evidenceClass: 'illustrative_example' },
      { roleId: 'Edge', titleZh: '聚合特征与局部分析', titleEn: 'Aggregate features locally', descriptionZh: '边缘可聚合特征或增加异常分析，但不自动取得安全保护最终权威。', descriptionEn: 'Edge may aggregate features or add anomaly analysis, but does not automatically become the final safety authority.', evidenceClass: 'illustrative_example' },
      { roleId: 'SCADA', titleZh: '管理报警交互', titleEn: 'Manage alarm interaction', descriptionZh: 'SCADA 负责报警呈现、优先级、确认、抑制和过程历史。', descriptionEn: 'SCADA owns alarm presentation, priority, acknowledgement, suppression, and process history.', evidenceClass: 'illustrative_example' },
      { roleId: 'MES', titleZh: '评估生产影响', titleEn: 'Evaluate production impact', descriptionZh: 'MES 评估报警对生产、质量和工单的影响，并决定运营处置。', descriptionEn: 'MES evaluates production, quality, and work-order impact and coordinates the operational response.', evidenceClass: 'illustrative_example' },
      { roleId: 'Cloud', titleZh: '做跨站点统计', titleEn: 'Analyze fleet patterns', descriptionZh: '云或集中式基础设施可做跨工厂统计和长期模型分析。', descriptionEn: 'Cloud or centralized infrastructure may provide fleet-wide statistics and long-term model analysis.', evidenceClass: 'illustrative_example' }
    ],
    safetyNote: statement('普通报警链不能替代安全保护；安全动作必须走适当设计和认证的安全路径。', 'An ordinary alarm chain does not replace safety protection; safety action must follow an appropriately designed and certified safety path.', 'engineering_practice')
  },
  {
    id: 'recipe_setpoint',
    titleZh: '配方与设定值：意图逐级受控落地',
    titleEn: 'Recipe & setpoint: Controlled descent of intent',
    summaryZh: '配方不是把企业订单直接写进线圈，而是经过任务选择、授权监督、机器校验和确定性执行。',
    summaryEn: 'A recipe is not an enterprise order written directly into a coil; it passes task selection, authorized supervision, machine validation, and deterministic execution.',
    steps: [
      { roleId: 'ERP', titleZh: '提供订单与物料意图', titleEn: 'Provide order and material intent', descriptionZh: 'ERP 提供订单、物料和交付计划等业务意图。', descriptionEn: 'ERP provides business intent such as orders, materials, and delivery plans.', evidenceClass: 'illustrative_example' },
      { roleId: 'MES', titleZh: '选择任务和受控版本', titleEn: 'Select task and controlled version', descriptionZh: 'MES 选择生产任务和受控配方版本，并绑定工单上下文。', descriptionEn: 'MES selects the production task and controlled recipe version and binds work-order context.', evidenceClass: 'illustrative_example' },
      { roleId: 'SCADA', titleZh: '提供授权监督入口', titleEn: 'Provide an authorized supervisory entry point', descriptionZh: 'SCADA/HMI 呈现并允许经授权的监督操作。', descriptionEn: 'SCADA/HMI presents and permits authorized supervisory operation.', evidenceClass: 'illustrative_example' },
      { roleId: 'PLC', titleZh: '校验并执行', titleEn: 'Validate and execute', descriptionZh: 'PLC 校验机器状态、联锁和边界，再执行确定性控制。', descriptionEn: 'The PLC validates machine state, interlocks, and limits before executing deterministic control.', evidenceClass: 'illustrative_example' },
      { roleId: 'Edge', titleZh: '适配而非越权', titleEn: 'Adapt without overclaiming authority', descriptionZh: '边缘可做协议适配或局部校验，但不会自动成为最终控制权威。', descriptionEn: 'Edge may adapt protocols or perform local validation, but does not automatically become the final control authority.', evidenceClass: 'illustrative_example' }
    ]
  },
  {
    id: 'data_storage',
    titleZh: '数据存储：按生命周期分层',
    titleEn: 'Data storage: Layering by lifecycle',
    summaryZh: '不同数据保存位置取决于时效、上下文、断网要求和长期治理，而不是简单的“全部上云”。',
    summaryEn: 'Storage placement depends on time sensitivity, context, disconnect requirements, and long-term governance—not on simply sending everything to the cloud.',
    steps: [
      { roleId: 'PLC', titleZh: '保留瞬时状态', titleEn: 'Keep transient state', descriptionZh: 'PLC 保持短生命周期的运行状态或有限缓冲。', descriptionEn: 'The PLC keeps short-lived operational state or a bounded buffer.', evidenceClass: 'illustrative_example' },
      { roleId: 'Edge', titleZh: '断网缓冲与过滤', titleEn: 'Buffer and filter during disconnects', descriptionZh: '边缘在断网时缓冲、过滤并转发数据。', descriptionEn: 'Edge buffers during disconnection, filters data, and forwards it when appropriate.', evidenceClass: 'illustrative_example' },
      { roleId: 'SCADA', titleZh: '保存过程历史', titleEn: 'Store process history', descriptionZh: 'SCADA historian 保存过程趋势、事件和操作上下文。', descriptionEn: 'The SCADA historian stores process trends, events, and operator context.', evidenceClass: 'illustrative_example' },
      { roleId: 'MES', titleZh: '组织产品履历', titleEn: 'Organize product genealogy', descriptionZh: 'MES 保存产品履历、生产结果和质量上下文。', descriptionEn: 'MES stores genealogy, production results, and quality context.', evidenceClass: 'illustrative_example' },
      { roleId: 'Cloud', titleZh: '支撑长期集中分析', titleEn: 'Support long-horizon analysis', descriptionZh: '云或数据平台保存跨站点数据，用于长期分析和模型训练。', descriptionEn: 'Cloud or data platforms store cross-site data for long-horizon analysis and model training.', evidenceClass: 'illustrative_example' }
    ]
  },
  {
    id: 'analytics_ai',
    titleZh: '分析与 AI：从有界诊断到集中训练',
    titleEn: 'Analytics & AI: From bounded diagnostics to centralized training',
    summaryZh: 'AI 可以横跨多个角色，但推理位置与责任仍由时延、数据、失败后果和授权边界决定。',
    summaryEn: 'AI can span multiple roles, but inference placement and responsibility still depend on latency, data, failure consequence, and authority boundaries.',
    steps: [
      { roleId: 'PLC', titleZh: '执行确定性规则', titleEn: 'Run deterministic rules', descriptionZh: 'PLC 使用确定性规则、状态机和有界诊断。', descriptionEn: 'The PLC uses deterministic rules, state machines, and bounded diagnostics.', evidenceClass: 'illustrative_example' },
      { roleId: 'Edge', titleZh: '做低延迟特征与推理', titleEn: 'Run low-latency features and inference', descriptionZh: '边缘执行对时延敏感的特征提取和本地推理。', descriptionEn: 'Edge performs latency-sensitive feature extraction and local inference.', evidenceClass: 'illustrative_example' },
      { roleId: 'SCADA', titleZh: '结合趋势与操作上下文', titleEn: 'Combine trends and operator context', descriptionZh: 'SCADA 分析趋势、报警和操作员上下文。', descriptionEn: 'SCADA analyzes trends, alarms, and operator context.', evidenceClass: 'illustrative_example' },
      { roleId: 'MES', titleZh: '结合制造上下文', titleEn: 'Add manufacturing context', descriptionZh: 'MES 分析 OEE、质量、工单和制造上下文。', descriptionEn: 'MES analyzes OEE, quality, work orders, and manufacturing context.', evidenceClass: 'illustrative_example' },
      { roleId: 'Cloud', titleZh: '做跨站点计算与训练', titleEn: 'Compute and train across sites', descriptionZh: '云执行跨站点分析、集中训练和计算密集型任务。', descriptionEn: 'Cloud performs cross-site analytics, centralized training, and compute-intensive tasks.', evidenceClass: 'illustrative_example' }
    ]
  },
  {
    id: 'control_command',
    titleZh: '控制命令：监督入口不等于最终执行',
    titleEn: 'Control command: Supervisory entry is not final execution',
    summaryZh: '命令链要明确生产意图、监督授权、机器校验和安全动作各自的责任。',
    summaryEn: 'The command chain must distinguish production intent, supervisory authorization, machine validation, and safety action.',
    steps: [
      { roleId: 'MES', titleZh: '提出生产意图', titleEn: 'Issue production intent', descriptionZh: 'MES 发出生产意图，但不直接拥有线圈级控制。', descriptionEn: 'MES issues production intent but does not directly own coil-level control.', evidenceClass: 'illustrative_example' },
      { roleId: 'SCADA', titleZh: '发出授权监督命令', titleEn: 'Issue an authorized supervisory command', descriptionZh: 'SCADA/HMI 提供经过授权的监督命令入口。', descriptionEn: 'SCADA/HMI provides an authorized supervisory command entry point.', evidenceClass: 'illustrative_example' },
      { roleId: 'PLC', titleZh: '校验机器状态并执行', titleEn: 'Validate machine state and execute', descriptionZh: 'PLC 校验联锁、状态和限值，再执行确定性动作。', descriptionEn: 'The PLC validates interlocks, state, and limits before deterministic execution.', evidenceClass: 'illustrative_example' },
      { roleId: 'Edge', titleZh: '提供局部协同支持', titleEn: 'Provide local coordination support', descriptionZh: '边缘可承担协议、缓存或局部诊断支持，但不越过最终控制边界。', descriptionEn: 'Edge may support protocols, buffering, or local diagnostics without crossing the final control boundary.', evidenceClass: 'illustrative_example' },
      { roleId: 'PLC', titleZh: '安全动作保留独立路径', titleEn: 'Keep safety action on an independent path', descriptionZh: '认证安全系统保留安全动作责任，普通 AI 推理只能提供诊断、报警或停机请求。', descriptionEn: 'Certified safety systems retain safety responsibility; ordinary AI inference may provide diagnostics, alarms, or stop requests only.', evidenceClass: 'engineering_practice' }
    ],
    safetyNote: statement('普通 Edge、SCADA、MES、ERP 和 Cloud 不自动拥有急停或安全完整性功能；安全动作需要合适的安全 PLC、SIS、安全继电器或独立保护系统。', 'Ordinary Edge, SCADA, MES, ERP, and Cloud do not automatically own emergency-stop or safety-integrity functions; safety action requires an appropriate safety PLC, SIS, safety relay, or independent protection system.', 'engineering_practice')
  }
];

export const STACK_AUTHOR_VIEW: StackAuthorView = {
  titleZh: '我的观察：AI 时代的混合工业架构',
  titleEn: 'My observation: Hybrid industrial architecture in the AI era',
  statementZh: '这不是 ISA-95 标准结论，而是我的观察：AI 时代的工业架构越来越呈混合形态：确定性控制仍靠近过程，边缘系统承接对时延和带宽敏感的工作负载，云或集中式基础设施承接跨站点协同与计算密集型工作负载。实际放置取决于时延、可用性、数据主权、安全与成本。',
  statementEn: 'This is not an ISA-95 standard conclusion; it is my observation: industrial architecture in the AI era is increasingly hybrid. Deterministic control remains close to the process, edge systems handle latency- and bandwidth-sensitive workloads, and cloud or centralized infrastructure handles cross-site coordination and compute-intensive workloads. Actual placement depends on latency, availability, data sovereignty, safety, and cost.',
  evidenceClass: 'author_view'
};

export const STACK_VENDOR_CONTEXT: StackEvidenceNote = {
  id: 'industrial_ai_vendor_context',
  titleZh: '一手厂商事实：工业 AI 方向正在横跨工作流',
  titleEn: 'First-party vendor context: Industrial AI spans workflows',
  statement: statement(
    'Siemens 与 NVIDIA 的一手公告将工业 AI、数字孪生、加速计算、制造运营和供应链工作流放在同一发展方向中；这说明 AI 负载正在跨越多个工程边界，但不构成 ISA-95 新层级，也不证明云端应拥有现场硬实时或安全控制。',
    'First-party Siemens and NVIDIA announcements place industrial AI, digital twins, accelerated computing, manufacturing operations, and supply-chain workflows in one direction of travel; this shows AI workloads crossing engineering boundaries, but it does not create a new ISA-95 level or prove that cloud should own shop-floor hard-real-time or safety control.',
    'vendor_fact',
    ['siemens_nvidia_2025', 'siemens_nvidia_2026']
  )
};

const BASE_STACK_NODES: Omit<StackArchitectureNode, 'relatedArticleIds'>[] = [
  {
    id: 'physical_process',
    kind: 'standard',
    standardLevel: 0,
    nameZh: '物理生产过程',
    nameEn: 'Physical Production Process',
    purpose: statement('描述工厂现场正在发生的物理过程、设备动作、物料变化和环境条件。', 'Describes the physical processes, equipment actions, material changes, and environmental conditions occurring on the plant floor.', 'standard', ['isa95_official']),
    scope: statement('机器、工装、材料、能源和现场资产本身。', 'Machines, tooling, materials, energy, and field assets themselves.', 'standard', ['isa95_official']),
    typicalTimeHorizon: statement('物理变化可在瞬时发生；关注过程本体和状态变化。', 'Physical changes can occur instantaneously; the focus is the process and its state changes.', 'standard', ['isa95_official']),
    authorityBoundary: statement('物理世界产生结果；系统控制权必须通过下层感知、执行与控制接口进入。', 'The physical world produces the outcome; system authority enters through sensing, actuation, and control interfaces.', 'engineering_practice'),
    failureConsequence: statement('物理过程偏离可能造成质量、设备、环境或人员风险，必须由适当保护和工程设计约束。', 'Process deviation can affect quality, equipment, environment, or people and must be constrained by appropriate protection and engineering design.', 'engineering_practice')
  },
  {
    id: 'sensing_actuation',
    kind: 'standard',
    standardLevel: 1,
    nameZh: '感知与执行',
    nameEn: 'Sensing and Manipulation',
    purpose: statement('采集生产过程数据，并通过传感器、智能设备、阀门等装置影响物理过程。', 'Collects production-process data and affects the physical process through sensors, smart devices, valves, and other devices.', 'standard', ['isa95_official']),
    scope: statement('传感器、执行器、智能现场设备及其直接 I/O 或设备接口。', 'Sensors, actuators, smart field devices, and their direct I/O or device interfaces.', 'standard', ['isa95_official']),
    typicalTimeHorizon: statement('微秒、毫秒和采样/执行周期。', 'Microseconds, milliseconds, and sampling or actuation cycles.', 'engineering_practice'),
    authorityBoundary: statement('负责真实信号和动作接口，但不等同于上层监督或生产运营权威。', 'Owns the real signal and actuation interface but is not the same as supervisory or production-operations authority.', 'engineering_practice'),
    failureConsequence: statement('信号失真、执行失败或断线会直接影响过程可观测性和动作结果。', 'Signal distortion, actuation failure, or disconnection directly affects process observability and action outcomes.', 'engineering_practice')
  },
  {
    id: 'control_supervision',
    kind: 'standard',
    standardLevel: 2,
    nameZh: '监控与监督控制',
    nameEn: 'Monitoring and Supervising Control',
    purpose: statement('监控和监督制造环境中的物理过程，并通过控制设备执行确定性逻辑。', 'Monitors and supervises physical processes in the manufacturing environment and executes deterministic logic through control devices.', 'standard', ['isa95_official']),
    scope: statement('PLC、DCS、监督控制、操作入口以及机器/单元级控制上下文。', 'PLCs, DCSs, supervisory control, operator entry points, and machine or cell control context.', 'standard', ['isa95_official']),
    typicalTimeHorizon: statement('微秒、毫秒到秒级；由设备扫描、控制回路和监督操作共同决定。', 'Microseconds, milliseconds, to seconds, determined by device scans, control loops, and supervisory operation.', 'engineering_practice'),
    authorityBoundary: statement('PLC 等控制设备验证机器状态并执行确定性动作；SCADA 功能可位于 Level 2 或 L2/L3 边界，取决于实际功能。', 'Control devices such as PLCs validate machine state and execute deterministic actions; SCADA functions may sit at Level 2 or the L2/L3 boundary depending on the function performed.', 'standard', ['isa95_official']),
    failureConsequence: statement('控制或监督失效可能导致过程不可控、操作失去可见性或设备进入降级状态；安全保护不能依赖普通上位软件。', 'Control or supervision failure can make a process uncontrollable, remove visibility, or cause degraded operation; safety protection must not depend on ordinary supervisory software.', 'engineering_practice')
  },
  {
    id: 'manufacturing_operations',
    kind: 'standard',
    standardLevel: 3,
    nameZh: '制造运营管理',
    nameEn: 'Manufacturing Operations Management',
    purpose: statement('管理制造运营活动，包括 MES 以及可参与制造运营的 SCADA 等系统。', 'Manages manufacturing-operations activities, including MES and systems such as SCADA that can participate in manufacturing operations.', 'standard', ['isa95_official']),
    scope: statement('工单执行、排产、质量、追溯、资源、维护、操作上下文和车间协调。', 'Order execution, scheduling, quality, traceability, resources, maintenance, operator context, and workshop coordination.', 'standard', ['isa95_official']),
    typicalTimeHorizon: statement('秒、分钟、工序、班次和生产日。', 'Seconds, minutes, operations, shifts, and production days.', 'engineering_practice'),
    authorityBoundary: statement('承接企业计划并组织制造执行；不应直接越过接口拥有线圈级控制或安全功能。', 'Receives enterprise plans and organizes manufacturing execution; it should not bypass interfaces to own coil-level control or safety functions.', 'engineering_practice'),
    failureConsequence: statement('工单、质量履历或制造节拍可能失真；现场控制应保持独立的可控和安全边界。', 'Orders, genealogy, or manufacturing cadence may become inaccurate; field control should retain independent controllable and safe boundaries.', 'engineering_practice')
  },
  {
    id: 'business_planning',
    kind: 'standard',
    standardLevel: 4,
    nameZh: '企业计划与物流',
    nameEn: 'Business Planning and Logistics',
    purpose: statement('管理企业运行相关的计划、物流、订单、采购、库存、交付和财务活动。', 'Manages planning, logistics, orders, procurement, inventory, delivery, and financial activities related to running a business.', 'standard', ['isa95_official']),
    scope: statement('企业、工厂群和供应链的业务计划与资源协调。', 'Business planning and resource coordination across the enterprise, plant group, and supply chain.', 'standard', ['isa95_official']),
    typicalTimeHorizon: statement('小时、班次、天、月和更长的计划周期。', 'Hours, shifts, days, months, and longer planning cycles.', 'engineering_practice'),
    authorityBoundary: statement('提供生产和物流意图，通过 MES 等接口进入制造运营，不直接拥有现场动作。', 'Provides production and logistics intent through interfaces such as MES and does not directly own field actions.', 'engineering_practice'),
    failureConsequence: statement('计划、库存、交付或结算可能延迟；现场安全和硬实时控制必须可脱离企业系统运行。', 'Planning, inventory, delivery, or settlement may be delayed; field safety and hard-real-time control must operate independently of enterprise systems.', 'engineering_practice')
  },
  {
    id: 'edge_intelligence',
    kind: 'extension',
    nameZh: '边缘智能',
    nameEn: 'Edge Intelligence',
    purpose: statement('边缘智能不是固定的 ISA-95 层级，而是把协议适配、缓冲、预处理和低延迟 AI 推理放到靠近数据源的位置。', 'Edge Intelligence is not a fixed ISA-95 level; it places protocol adaptation, buffering, preprocessing, and low-latency AI inference close to data sources.', 'engineering_practice'),
    scope: statement('它可根据设备功能、数据路径、部署方式和权威边界跨越 L1–L3；同一个“边缘”标签不自动决定 ISA-95 层级。', 'It can span L1–L3 depending on device function, data path, deployment, and authority boundary; an “edge” label does not automatically determine an ISA-95 level.', 'engineering_practice'),
    typicalTimeHorizon: statement('毫秒、秒和短时断网缓冲窗口。', 'Milliseconds, seconds, and short disconnected-buffer windows.', 'engineering_practice'),
    authorityBoundary: statement('普通边缘设备不得默认拥有认证安全功能或确定性机器控制的最终权威；需要由合适的控制和安全系统承担。', 'Ordinary edge devices must not be treated as default final owners of certified safety functions or deterministic machine control; appropriate control and safety systems must own those duties.', 'engineering_practice'),
    failureConsequence: statement('边缘失效可能造成数据延迟、丢失或局部分析不可用；控制与安全路径应有独立回退。', 'Edge failure can delay or lose data or remove local analytics; control and safety paths need independent fallback.', 'engineering_practice')
  },
  {
    id: 'industrial_cloud_ai',
    kind: 'extension',
    nameZh: '工业云与企业级 AI',
    nameEn: 'Industrial Cloud & Enterprise AI',
    purpose: statement('工业云与企业级 AI 不是 ISA-95 Level 5，而是面向跨站点数据、弹性计算、模型训练、长期分析和企业协同的非编号扩展平面。', 'Industrial Cloud & Enterprise AI is not ISA-95 Level 5; it is a non-numbered extension plane for cross-site data, elastic computing, model training, long-horizon analytics, and enterprise coordination.', 'engineering_practice', ['siemens_nvidia_2025', 'siemens_nvidia_2026']),
    scope: statement('跨工厂、跨业务域和集中式基础设施；实际部署可以是公有云、私有云、数据中心或混合形态。', 'Cross-plant, cross-business-domain, and centralized infrastructure; deployment may be public cloud, private cloud, data center, or hybrid.', 'engineering_practice'),
    typicalTimeHorizon: statement('小时、天、月和跨站点长期趋势。', 'Hours, days, months, and long-term cross-site trends.', 'engineering_practice'),
    authorityBoundary: statement('不拥有车间硬实时、安全控制或现场离线自治的默认权威；它通过受控接口提供企业级协同和计算。', 'It is not the default authority for shop-floor hard-real-time control, safety control, or offline local autonomy; it provides enterprise coordination and compute through controlled interfaces.', 'engineering_practice'),
    failureConsequence: statement('云端不可用通常影响集中分析、训练或跨站点协调；现场系统应继续本地运行或进入定义好的降级状态。', 'Cloud unavailability usually affects centralized analytics, training, or cross-site coordination; local systems should continue or enter a defined degraded state.', 'engineering_practice')
  },
  {
    id: 'cross_domain_practice',
    kind: 'cross_domain',
    nameZh: '跨域工程实践',
    nameEn: 'Cross-domain Engineering Practice',
    purpose: statement('用于标记数字孪生、软件工程、AI 方法等横跨多个标准节点和扩展平面的文章，避免强行塞入单一 ISA-95 层级。', 'Marks articles about digital twins, software engineering, and AI methods that cross several standard nodes and extension planes instead of forcing them into one ISA-95 level.', 'engineering_practice'),
    scope: statement('方法、数据流和系统边界，而不是一个额外的标准层级。', 'Methods, data flows, and system boundaries rather than an additional standards level.', 'engineering_practice'),
    typicalTimeHorizon: statement('由具体方法和被解决的问题决定。', 'Depends on the method and problem being addressed.', 'engineering_practice'),
    authorityBoundary: statement('帮助解释跨域关系，不替代实际系统的控制、运营或安全权威。', 'Explains cross-domain relationships without replacing the actual control, operations, or safety authority of a system.', 'engineering_practice'),
    failureConsequence: statement('若把跨域方法误称为固定层级，会造成错误的责任映射和部署决策。', 'Mislabeling a cross-domain method as a fixed level can create incorrect responsibility mappings and deployment decisions.', 'engineering_practice')
  }
];

export const ARTICLE_STACK_BINDINGS: ArticleStackBinding[] = [
  { articleId: 'prod-ai-1', primaryNodeId: 'cross_domain_practice', relatedNodeIds: ['business_planning'], capabilityIds: ['cross_site_analytics'], relationSummaryZh: '办公数据报告属于跨域的信息表达与分析方法。', relationSummaryEn: 'Office reporting is a cross-domain information and analytics method.' },
  { articleId: 'prod-ai-2', primaryNodeId: 'cross_domain_practice', relatedNodeIds: ['industrial_cloud_ai'], capabilityIds: ['cross_site_analytics', 'historian_storage'], relationSummaryZh: '交互式看板连接业务数据、历史数据和分析表达。', relationSummaryEn: 'Interactive dashboards connect business data, history, and analytical presentation.' },
  { articleId: 'edge-st-1', primaryNodeId: 'edge_intelligence', relatedNodeIds: ['sensing_actuation', 'control_supervision'], capabilityIds: ['sense_collect', 'buffer_preprocess', 'ai_inference'], relationSummaryZh: 'MCU 小模型部署体现边缘推理与现场数据采集的结合。', relationSummaryEn: 'MCU model deployment combines edge inference with field data acquisition.' },
  { articleId: 'edge-st-2', primaryNodeId: 'edge_intelligence', relatedNodeIds: ['sensing_actuation', 'control_supervision'], capabilityIds: ['sense_collect', 'buffer_preprocess', 'ai_inference'], relationSummaryZh: '端侧异常检测属于边缘智能的局部诊断实践。', relationSummaryEn: 'On-device anomaly detection is a local diagnostic practice of edge intelligence.' },
  { articleId: 'it-llm-1', primaryNodeId: 'cross_domain_practice', relatedNodeIds: ['industrial_cloud_ai'], capabilityIds: ['ai_inference', 'cross_site_analytics'], relationSummaryZh: '本地模型部署跨越软件工程、算力和企业数据边界。', relationSummaryEn: 'Local model deployment crosses software, compute, and enterprise-data boundaries.' },
  { articleId: 'it-llm-2', primaryNodeId: 'cross_domain_practice', relatedNodeIds: ['edge_intelligence', 'industrial_cloud_ai'], capabilityIds: ['ai_inference', 'cross_site_analytics'], relationSummaryZh: 'AI/IT 术语解释用于澄清多个工业角色的边界。', relationSummaryEn: 'The AI/IT primer clarifies boundaries across several industrial roles.' },
  { articleId: 'plc-1', primaryNodeId: 'control_supervision', relatedNodeIds: ['manufacturing_operations', 'cross_domain_practice'], capabilityIds: ['deterministic_control', 'protocol_connectivity'], relationSummaryZh: 'PLC Openness 工程自动化服务于控制程序和制造工程流程。', relationSummaryEn: 'PLC Openness automation serves control programs and manufacturing engineering workflows.' },
  { articleId: 'plc-2', primaryNodeId: 'control_supervision', relatedNodeIds: ['cross_domain_practice'], capabilityIds: ['deterministic_control', 'historian_storage'], relationSummaryZh: 'PLC Git-Ops 连接确定性控制代码和跨域软件协作。', relationSummaryEn: 'PLC Git-Ops connects deterministic control code with cross-domain software collaboration.' },
  { articleId: 'scada-1', primaryNodeId: 'manufacturing_operations', relatedNodeIds: ['control_supervision', 'edge_intelligence'], capabilityIds: ['sense_collect', 'protocol_connectivity', 'alarm_event_management', 'historian_storage'], relationSummaryZh: 'SCADA 数据链路按实际功能连接 Level 2 监督与 Level 3 制造运营。', relationSummaryEn: 'The SCADA data path connects Level 2 supervision and Level 3 operations by function.' },
  { articleId: 'dt-1', primaryNodeId: 'cross_domain_practice', relatedNodeIds: ['control_supervision', 'manufacturing_operations', 'industrial_cloud_ai'], capabilityIds: ['deterministic_control', 'ai_inference', 'cross_site_analytics'], relationSummaryZh: '数字孪生横跨控制、制造运营、仿真和 AI。', relationSummaryEn: 'Digital twins span control, manufacturing operations, simulation, and AI.' },
  { articleId: 'dt-2', primaryNodeId: 'cross_domain_practice', relatedNodeIds: ['control_supervision', 'edge_intelligence'], capabilityIds: ['deterministic_control', 'protocol_connectivity', 'ai_inference'], relationSummaryZh: '虚拟调试连接控制器、仿真模型和数据接口。', relationSummaryEn: 'Virtual commissioning connects controllers, simulation models, and data interfaces.' },
  { articleId: 'erp-1', primaryNodeId: 'business_planning', relatedNodeIds: ['manufacturing_operations'], capabilityIds: ['planning_logistics', 'production_orchestration', 'quality_traceability'], relationSummaryZh: 'ERP-MES 集成以 Level 4 计划和 Level 3 制造运营接口为主线。', relationSummaryEn: 'ERP-MES integration follows the Level 4 planning and Level 3 operations interface.' },
  { articleId: 'erp-2', primaryNodeId: 'industrial_cloud_ai', relatedNodeIds: ['business_planning', 'edge_intelligence', 'manufacturing_operations'], capabilityIds: ['protocol_connectivity', 'historian_storage', 'planning_logistics', 'cross_site_analytics'], relationSummaryZh: '混合云文章展示非编号云扩展、边缘和企业计划的协同。', relationSummaryEn: 'The hybrid-cloud article shows coordination among the non-numbered cloud plane, edge, and enterprise planning.' },
  { articleId: 'mes-1', primaryNodeId: 'manufacturing_operations', relatedNodeIds: ['business_planning', 'control_supervision'], capabilityIds: ['production_orchestration', 'quality_traceability', 'historian_storage'], relationSummaryZh: 'MES 文章聚焦 Level 3 制造运营和上下游接口。', relationSummaryEn: 'The MES article focuses on Level 3 operations and its upstream/downstream interfaces.' },
  { articleId: 'hw-art-1', primaryNodeId: 'sensing_actuation', relatedNodeIds: ['physical_process', 'control_supervision'], capabilityIds: ['sense_collect', 'protocol_connectivity'], relationSummaryZh: '采集板卡属于 Level 1 感知与执行接口，并服务于控制系统。', relationSummaryEn: 'The acquisition board belongs to Level 1 sensing/actuation interfaces and serves control systems.' },
  {
    articleId: 'hw-art-2',
    primaryNodeId: 'control_supervision',
    relatedNodeIds: ['sensing_actuation', 'edge_intelligence', 'cross_domain_practice'],
    capabilityIds: ['sense_collect', 'deterministic_control', 'protocol_connectivity', 'buffer_preprocess'],
    relationSummaryZh: '电机驱动样机连接现场执行、控制逻辑、运行数据采集与 BLE 本地交互。',
    relationSummaryEn: 'The motor-driver prototype connects field actuation, control logic, operating-data acquisition, and local BLE interaction.'
  },
  {
    articleId: 'it-digital-assets-1',
    primaryNodeId: 'cross_domain_practice',
    relatedNodeIds: ['industrial_cloud_ai', 'business_planning'],
    capabilityIds: ['ai_inference', 'historian_storage', 'cross_site_analytics'],
    relationSummaryZh: '数字资产与开发者平民化跨越软件、数据、组织能力、治理和企业投资边界。',
    relationSummaryEn: 'Digital assets and developer democratization span software, data, organizational capability, governance, and enterprise investment boundaries.'
  }
];

export const STACK_NODES: StackArchitectureNode[] = BASE_STACK_NODES.map((node) => ({
  ...node,
  relatedArticleIds: ARTICLE_STACK_BINDINGS
    .filter((binding) => binding.primaryNodeId === node.id || binding.relatedNodeIds.includes(node.id))
    .map((binding) => binding.articleId)
}));

export const getArticlesForStackNode = (articles: Article[], nodeId: StackNodeId) => {
  const boundIds = new Set(
    ARTICLE_STACK_BINDINGS
      .filter((binding) => binding.primaryNodeId === nodeId || binding.relatedNodeIds.includes(nodeId))
      .map((binding) => binding.articleId)
  );
  return articles.filter((article) => boundIds.has(article.id));
};

export const getArticleStackBinding = (articleId: string) => ARTICLE_STACK_BINDINGS.find((binding) => binding.articleId === articleId);

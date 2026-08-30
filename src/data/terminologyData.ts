import { TerminologyItem, StandardLevel, StackNodeId } from '../types';

interface TerminologyDefinition {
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
  category: TerminologyItem['category'];
  categoryLabelZh: string;
  categoryLabelEn: string;
  evidenceClass: TerminologyItem['evidenceClass'];
  metaphor: string;
  metaphorEn: string;
  whatIsIt: string;
  whatIsItEn: string;
  exampleScenario: string;
  exampleScenarioEn: string;
  purposeAndFunction?: string;
  purposeAndFunctionEn?: string;
  relatedModule?: TerminologyItem['relatedModule'];
}

const createTerminologyItem = (definition: TerminologyDefinition): TerminologyItem => definition;

export const INITIAL_TERMINOLOGY_ITEMS: TerminologyItem[] = [
  createTerminologyItem({
    id: 'term-level-0-physical-process',
    term: 'Level 0 · 物理生产过程',
    termEn: 'Level 0 · Physical Production Process',
    shortTag: '物理过程 // 设备、材料与环境',
    stackLevel: 'physical_process',
    stackLevelNumber: 0,
    stackLayerNameZh: 'Level 0 · 物理生产过程',
    stackLayerNameEn: 'Level 0 · Physical Production Process',
    depthScopeZh: '工厂现场的物理过程、设备动作、物料变化和环境条件。',
    depthScopeEn: 'Physical processes, equipment actions, material changes, and environmental conditions on the plant floor.',
    timeResolution: '瞬时物理变化',
    category: 'foundation',
    categoryLabelZh: '物理基础',
    categoryLabelEn: 'Physical foundation',
    evidenceClass: 'standard',
    metaphor: '像厨房里真正发生的切菜、加热和装盘：软件可以安排步骤，但材料和设备的真实变化仍然发生在现场。',
    metaphorEn: 'Like chopping, heating, and plating in a real kitchen: software can organize the steps, but the physical changes still happen in the kitchen.',
    whatIsIt: 'ISA-95 Level 0 描述工厂运行中的物理生产过程，以及现场机械和其他资产。它是所有感知、执行、控制和运营信息的现实对象。',
    whatIsItEn: 'ISA-95 Level 0 describes the physical production processes and field assets involved in running a plant. It is the real-world object behind sensing, actuation, control, and operations data.',
    purposeAndFunction: '明确系统最终影响的是哪一个物理过程，避免把业务数据或屏幕状态误认为现场结果。',
    purposeAndFunctionEn: 'Clarifies which physical process the system ultimately affects, preventing business data or screen state from being mistaken for the field outcome.',
    exampleScenario: '装配工位的工件、夹具、扭矩和材料状态共同构成物理生产过程；上层系统只能通过受控接口影响它。',
    exampleScenarioEn: 'A workpiece, fixture, torque, and material state together form the physical production process; upper systems can affect it only through controlled interfaces.',
    relatedModule: 'embedded'
  }),
  createTerminologyItem({
    id: 'term-level-1-sensing-actuation',
    term: 'Level 1 · 感知与执行',
    termEn: 'Level 1 · Sensing and Manipulation',
    shortTag: '现场接口 // 传感器、智能设备与阀门',
    stackLevel: 'sensing_actuation',
    stackLevelNumber: 1,
    stackLayerNameZh: 'Level 1 · 感知与执行',
    stackLayerNameEn: 'Level 1 · Sensing and Manipulation',
    depthScopeZh: '传感器、智能现场设备、阀门、驱动器和直接 I/O 接口。',
    depthScopeEn: 'Sensors, smart field devices, valves, drives, and direct I/O interfaces.',
    timeResolution: '微秒 / 毫秒采样与执行',
    category: 'foundation',
    categoryLabelZh: '感知与执行',
    categoryLabelEn: 'Sensing & actuation',
    evidenceClass: 'standard',
    metaphor: '像眼睛、耳朵和手：把温度、压力或位置变成控制器能读懂的信号，也把控制意图变成阀门和电机的动作。',
    metaphorEn: 'Like eyes, ears, and hands: it turns temperature, pressure, and position into readable signals and turns control intent into valve and motor action.',
    whatIsIt: 'ISA-95 Level 1 负责生产过程数据的采集，以及通过传感器、智能设备、阀门等装置对物理过程施加影响。',
    whatIsItEn: 'ISA-95 Level 1 covers collecting production-process data and affecting the physical process through sensors, smart devices, valves, and similar devices.',
    purposeAndFunction: '建立真实物理量与控制系统之间可验证的信号和动作接口。',
    purposeAndFunctionEn: 'Establishes verifiable signal and actuation interfaces between physical quantities and control systems.',
    exampleScenario: '温度传感器读取模具温度，接近开关确认工件到位，执行器完成夹紧或开阀。',
    exampleScenarioEn: 'A temperature sensor reads mold temperature, a proximity switch confirms position, and an actuator clamps a part or opens a valve.',
    relatedModule: 'embedded'
  }),
  createTerminologyItem({
    id: 'term-level-2-control-supervision',
    term: 'Level 2 · 监控与监督控制',
    termEn: 'Level 2 · Monitoring and Supervising Control',
    shortTag: '控制边界 // PLC、DCS 与监督操作',
    stackLevel: 'control_supervision',
    stackLevelNumber: 2,
    stackLayerNameZh: 'Level 2 · 监控与监督控制',
    stackLayerNameEn: 'Level 2 · Monitoring and Supervising Control',
    depthScopeZh: 'PLC、DCS、机器/单元控制、监督操作和确定性控制逻辑。',
    depthScopeEn: 'PLCs, DCSs, machine/cell control, supervisory operation, and deterministic control logic.',
    timeResolution: '微秒 / 毫秒到秒级',
    category: 'ot_control',
    categoryLabelZh: '监控与监督控制',
    categoryLabelEn: 'Control & supervision',
    evidenceClass: 'standard',
    metaphor: '像反射弧和现场指挥员的结合：对必须快速而有界的动作直接做出反应，同时把当前状态交给操作员观察。',
    metaphorEn: 'Like a reflex arc combined with a field supervisor: it reacts quickly within bounds while exposing current state to the operator.',
    whatIsIt: 'ISA-95 Level 2 描述制造环境中的物理过程监控和监督控制，常见系统包括 PLC、DCS 和其他控制设备。',
    whatIsItEn: 'ISA-95 Level 2 describes monitoring and supervising physical processes in manufacturing; common systems include PLCs, DCSs, and other control devices.',
    purposeAndFunction: '将现场信号组织为确定性控制、联锁、模式和经授权的监督操作。',
    purposeAndFunctionEn: 'Organizes field signals into deterministic control, interlocks, modes, and authorized supervisory operation.',
    exampleScenario: 'PLC 校验机器状态和联锁后执行电机启停；SCADA 的具体功能可能靠近 Level 2，也可能参与 Level 3 制造运营。',
    exampleScenarioEn: 'A PLC validates machine state and interlocks before starting a motor; a SCADA function may sit near Level 2 or participate in Level 3 operations depending on what it does.',
    relatedModule: 'plc'
  }),
  createTerminologyItem({
    id: 'term-level-3-manufacturing-operations',
    term: 'Level 3 · 制造运营管理',
    termEn: 'Level 3 · Manufacturing Operations Management',
    shortTag: '制造运营 // MES、质量、追溯与车间协调',
    stackLevel: 'manufacturing_operations',
    stackLevelNumber: 3,
    stackLayerNameZh: 'Level 3 · 制造运营管理',
    stackLayerNameEn: 'Level 3 · Manufacturing Operations Management',
    depthScopeZh: 'MES、工单执行、排产、质量、追溯、资源和车间上下文。',
    depthScopeEn: 'MES, order execution, scheduling, quality, traceability, resources, and workshop context.',
    timeResolution: '秒 / 分钟 / 班次',
    category: 'enterprise_ai',
    categoryLabelZh: '制造运营管理',
    categoryLabelEn: 'Manufacturing operations',
    evidenceClass: 'standard',
    metaphor: '像医院的电子病历和手术排班：它安排谁做哪项工作，记录结果和质量，但不会代替手术器械本身完成每个动作。',
    metaphorEn: 'Like hospital records and operating-room scheduling: it coordinates work and records outcomes without replacing the instruments that perform each action.',
    whatIsIt: 'ISA-95 Level 3 负责制造运营管理，包含 MES 以及可参与制造运营的 SCADA 等系统，重点是把企业计划转化为可追踪的车间执行。',
    whatIsItEn: 'ISA-95 Level 3 covers manufacturing operations management, including MES and systems such as SCADA that participate in operations, turning enterprise intent into traceable shop-floor execution.',
    purposeAndFunction: '组织工单、工艺、质量、资源和产品履历，并把运营结果反馈给企业计划。',
    purposeAndFunctionEn: 'Organizes orders, processes, quality, resources, and genealogy, then feeds operational results back to enterprise planning.',
    exampleScenario: 'MES 按工单选择配方版本，绑定物料和工件履历，判定质量后决定放行、返工或报废。',
    exampleScenarioEn: 'MES selects a recipe version for an order, binds material and part genealogy, and routes release, rework, or scrap after quality evaluation.',
    relatedModule: 'mes'
  }),
  createTerminologyItem({
    id: 'term-level-4-business-planning',
    term: 'Level 4 · 企业计划与物流',
    termEn: 'Level 4 · Business Planning and Logistics',
    shortTag: '企业计划 // 订单、物料、交付与财务',
    stackLevel: 'business_planning',
    stackLevelNumber: 4,
    stackLayerNameZh: 'Level 4 · 企业计划与物流',
    stackLayerNameEn: 'Level 4 · Business Planning and Logistics',
    depthScopeZh: 'ERP、采购、库存、客户交付、成本和企业/供应链计划。',
    depthScopeEn: 'ERP, procurement, inventory, customer delivery, cost, and enterprise or supply-chain planning.',
    timeResolution: '小时 / 天 / 月',
    category: 'enterprise_ai',
    categoryLabelZh: '企业计划与物流',
    categoryLabelEn: 'Business planning & logistics',
    evidenceClass: 'standard',
    metaphor: '像企业的总账和供应链指挥部：决定接什么订单、准备多少物料和何时交付，但不直接操作现场线圈。',
    metaphorEn: 'Like the enterprise ledger and supply-chain headquarters: it decides what to order, what to procure, and when to deliver without operating field coils directly.',
    whatIsIt: 'ISA-95 Level 4 描述运行企业相关的业务计划与物流活动，常见系统包括 ERP。',
    whatIsItEn: 'ISA-95 Level 4 describes business planning and logistics activities related to running an enterprise; common systems include ERP.',
    purposeAndFunction: '提供订单、物料、交付和成本意图，并通过受控接口交给制造运营。',
    purposeAndFunctionEn: 'Provides order, material, delivery, and cost intent through controlled interfaces to manufacturing operations.',
    exampleScenario: 'ERP 根据客户订单和物料需求形成计划，MES 再把它分解为工序和工位级任务。',
    exampleScenarioEn: 'ERP turns customer demand and material requirements into a plan, which MES decomposes into operation- and station-level tasks.',
    relatedModule: 'erp_cloud'
  }),
  createTerminologyItem({
    id: 'term-edge-intelligence',
    term: '边缘智能 · 非编号扩展平面',
    termEn: 'Edge Intelligence · Non-numbered extension plane',
    shortTag: '就近计算 // 协议、缓冲、预处理与推理',
    stackLevel: 'edge_intelligence',
    stackLayerNameZh: '边缘智能 · 非编号扩展平面',
    stackLayerNameEn: 'Edge Intelligence · Non-numbered extension plane',
    depthScopeZh: '可按设备功能、数据路径、部署方式和权威边界跨越 Level 1–3；不是固定 ISA-95 层级。',
    depthScopeEn: 'May span Levels 1–3 depending on device function, data path, deployment, and authority boundary; it is not a fixed ISA-95 level.',
    timeResolution: '毫秒 / 秒 / 断网缓冲窗口',
    category: 'data_pipeline',
    categoryLabelZh: 'AI 时代扩展平面',
    categoryLabelEn: 'AI-era extension plane',
    evidenceClass: 'engineering_practice',
    metaphor: '像工厂旁的分诊台：先在现场过滤、缓存和判断紧急程度，再把有价值的结果交给更远的系统。',
    metaphorEn: 'Like a triage desk next to the factory: it filters, buffers, and assesses urgency locally before sending useful results upstream.',
    whatIsIt: '边缘智能是部署方式和责任组合，不是 ISA-95 的新编号层级。它常承接协议适配、缓冲、预处理和低延迟 AI 推理。',
    whatIsItEn: 'Edge Intelligence is a deployment and responsibility pattern, not a new numbered ISA-95 level. It commonly handles protocol adaptation, buffering, preprocessing, and low-latency AI inference.',
    purposeAndFunction: '减少不必要的数据传输，并在断网或高带宽场景下保持局部数据处理能力。',
    purposeAndFunctionEn: 'Reduces unnecessary transfer and preserves local data processing during disconnects or high-bandwidth workloads.',
    exampleScenario: '边缘网关将多品牌 PLC 数据转成统一协议，缓冲断网期间的测点，并为振动诊断提取特征；确定性控制和安全动作仍需明确归属。',
    exampleScenarioEn: 'An edge gateway translates multi-vendor PLC data, buffers tags during disconnects, and extracts vibration features; deterministic control and safety action still need explicit ownership.',
    relatedModule: 'edge_ai'
  }),
  createTerminologyItem({
    id: 'term-industrial-cloud-ai',
    term: '工业云与企业级 AI · 非编号扩展平面',
    termEn: 'Industrial Cloud & Enterprise AI · Non-numbered extension plane',
    shortTag: '跨站点协同 // 长周期分析与集中计算',
    stackLevel: 'industrial_cloud_ai',
    stackLayerNameZh: '工业云与企业级 AI · 非编号扩展平面',
    stackLayerNameEn: 'Industrial Cloud & Enterprise AI · Non-numbered extension plane',
    depthScopeZh: '跨工厂数据、弹性计算、模型训练、长期分析和企业协同；不是 ISA-95 Level 5。',
    depthScopeEn: 'Cross-plant data, elastic compute, model training, long-horizon analytics, and enterprise coordination; it is not ISA-95 Level 5.',
    timeResolution: '小时 / 天 / 月 / 跨站点趋势',
    category: 'enterprise_ai',
    categoryLabelZh: 'AI 时代扩展平面',
    categoryLabelEn: 'AI-era extension plane',
    evidenceClass: 'engineering_practice',
    metaphor: '像集团的分析与协同中心：汇总多个工厂的长期信息，训练模型并支持跨站点决策，但不替代现场控制回路。',
    metaphorEn: 'Like a group analytics and coordination center: it aggregates long-term information from plants and trains models without replacing field control loops.',
    whatIsIt: '工业云与企业级 AI 是非编号扩展平面，不是 ISA-95 Level 5。它可以承接跨站点数据、模型训练和企业级分析，但必须通过受控接口与现场系统协同。',
    whatIsItEn: 'Industrial Cloud & Enterprise AI is a non-numbered extension plane, not ISA-95 Level 5. It can handle cross-site data, model training, and enterprise analytics through controlled interfaces with local systems.',
    purposeAndFunction: '把可接受延迟和可重试的跨站点任务集中处理，并沉淀长期企业数据。',
    purposeAndFunctionEn: 'Centralizes delay- and retry-tolerant cross-site work and preserves long-term enterprise data.',
    exampleScenario: '云平台对多个工厂的设备历史做趋势和模型训练；现场的硬实时控制、安全保护和断网自治仍保留在适当的本地系统。',
    exampleScenarioEn: 'A cloud platform analyzes equipment history across plants and trains models; hard-real-time control, safety protection, and offline autonomy remain in appropriate local systems.',
    relatedModule: 'erp_cloud'
  })
];

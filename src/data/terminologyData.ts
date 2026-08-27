import { TerminologyItem } from '../types';

export const INITIAL_TERMINOLOGY_ITEMS: TerminologyItem[] = [
  // ==========================================
  // L0: 现场感知 (Top Layer in reading flow)
  // ==========================================
  {
    id: 'term-l0-sensor',
    term: 'L0 现场感知',
    termEn: 'L0 Field Sensing & Signals',
    shortTag: 'L0 物理底层 // 信号采集与环境感知',
    stackLevel: 'L0_SENSOR',
    stackLevelNumber: 0,
    stackLayerNameZh: 'L0 现场感知',
    stackLayerNameEn: 'L0 Field Sensing',
    depthScopeZh: '【微观物理信号感知】温度、压力、扭矩、接近开关与高频电磁隔离',
    depthScopeEn: 'Microscopic physical signals: torque, angle, temperature, proximity, and 2500V galvanic isolation.',
    timeResolution: '纳秒 / 微秒级连续感知 (Microseconds/Continuous)',
    category: 'foundation',
    categoryLabelZh: '🔌 L0 现场感知',
    categoryLabelEn: '🔌 L0 Field Sensing',
    
    // 大白话生活比喻（人话）
    metaphor: '就像智能家居里的“人来灯亮”——人走进房间，红外传感器或微波雷达感应到人体的温度与移动，立刻把这个物理变化转换成电信号传递给主控开关（L1），控制电灯点亮；人走了，信号消失灯就熄灭。传感器就是把纷繁复杂的现实物理世界，简化成控制器能听懂的电平信号。',
    metaphorEn: 'Like smart home motion-activated lighting: when someone enters a room, PIR infrared or radar sensors detect temperature and movement, instantly converting physical changes into electrical pulses for the controller to turn on lights. Sensors translate physical reality into readable electrical signals.',
    
    // 严谨专业描述
    whatIsIt: '现场感知（L0）是工业自动化与物理世界直接交互的最前沿。负责将现实中的温度（热电偶/RTD）、压力、位移、电机转速、振动及螺丝拧紧力矩等物理量，调理并线性转换为标准的 0-10V 电压、4-20mA 恒流环或数字总线信号。在工业强干扰环境下，L0 硬件层还集成了磁隔离与浪涌保护电路，阻断车间大功率电机启停产生的千伏级电磁脉冲。',
    whatIsItEn: 'Level 0 is the interface between the physical world and industrial control. It transduces temperature, pressure, torque, angle, and vibration into standard 0-10V, 4-20mA, or fieldbus digital signals, protected by 2500V galvanic isolation against factory motor surges.',
    
    // 用来干什么
    purposeAndFunction: '充当整个工业大脑的“眼睛、触觉与神经末梢”。没有 L0 对物理世界的精准采样与硬件级抗干扰调理，上层的 PLC、SCADA 监控以及 AI 模型都将变成盲人摸象。',
    purposeAndFunctionEn: 'Acts as the eyes and sensory nerve endings of industrial automation. Without accurate L0 sampling and electrical isolation, upper PLCs and AI algorithms would have no physical ground truth.',
    
    // 实际工业落地场景案例：装配工艺-螺丝拧紧
    exampleScenario: '【装配工艺 · 螺丝拧紧】：在汽车发动机或精密电子装配工位，高精度动态扭矩传感器以毫秒级频率采集拧紧扭力（如 5.0 N·m ±0.2），高分辨率角度编码器实时记录螺丝旋转的角度（如 720°），到位接近开关感应螺丝是否已吹送到位并完全落座。当扭矩达到预设值且旋转角度在公差区间内，L0 输出拧紧完成信号给上层。',
    exampleScenarioEn: 'Assembly Tightening Case: In an engine assembly station, high-precision torque transducers sample instantaneous torque (e.g. 5.0 N·m ±0.2), angle encoders measure rotation curves (720°), and proximity sensors verify screw seating before signaling the controller.',

    whyNeedItTitleZh: '它用来干什么 & 核心抗扰机制',
    whyNeedItTitleEn: 'What It Does & Noise Immunity Mechanism',
    whyNeedItPoints: [
      {
        titleZh: '微观物理量高精度电信号转换',
        titleEn: 'Physical to Electrical Transduction',
        descZh: '将毫伏级微弱热电势、应变片阻抗微变转化为高信噪比模拟量或数字流。',
        descEn: 'Converts microvolt thermocouples and strain gauge signals into clean electrical streams.'
      },
      {
        titleZh: '2500V 物理级硬件抗干扰防护',
        titleEn: '2500V Hardware Galvanic Isolation',
        descZh: '在变频器与大功率伺服启停的强电磁风暴中，通过数字磁隔离芯片保护控制核心不受冲击。',
        descEn: 'Magnetic digital isolators shield sensitive logic from high-voltage motor switching transients.'
      },
      {
        titleZh: '工位动作的物理位置与到位闭环判定',
        titleEn: 'Mechanical Position & Interlock Feedback',
        descZh: '光电开关、气缸磁性开关精准提供“原点”、“到位”、“夹紧”等物理极限信号。',
        descEn: 'Proximity and magnetic switches confirm physical clamping, home position, and stroke limits.'
      }
    ],

    relatedModule: 'embedded'
  },

  // ==========================================
  // L1: PLC (可编程逻辑控制器)
  // ==========================================
  {
    id: 'term-l1-plc',
    term: 'L1 可编程逻辑控制器 (PLC)',
    termEn: 'L1 Programmable Logic Controller (PLC)',
    shortTag: 'L1 确定控制 // 毫秒硬实时与物理急停防线',
    stackLevel: 'L1_PLC',
    stackLevelNumber: 1,
    stackLayerNameZh: 'L1 可编程逻辑控制器 (PLC)',
    stackLayerNameEn: 'L1 Programmable Logic Controller',
    depthScopeZh: '【确定性硬实时控制】循环扫描周期 (1-10ms)、状态机安全联锁、运动控制与 IEC 61131-3 标准',
    depthScopeEn: 'Deterministic microsecond execution cycles, safety interlocks, motion control kinematics, and automated code generation.',
    timeResolution: '100μs - 1ms 级 (Hard Realtime)',
    category: 'ot_control',
    categoryLabelZh: '⚙️ L1 PLC 控制器',
    categoryLabelEn: '⚙️ L1 Control & PLC',
    
    // 大白话生活比喻
    metaphor: '就像人体的“反射小脑与脊髓神经”——手不小心碰到滚烫的开水壶，根本不需要大脑思考几秒钟，毫秒内肌肉就瞬间自动弹开。PLC 在工业现场就是这样一台风雨无阻、绝不走神、绝不卡死、永不蓝屏的硬实时反射中枢。',
    metaphorEn: 'Like the human reflex nervous system: when your hand touches a boiling kettle, your muscles pull away instantly within milliseconds without waiting for slow brain deliberations. A PLC is a dedicated deterministic reflex brain that never crashes or lags.',
    
    // 严谨专业描述
    whatIsIt: 'PLC（可编程逻辑控制器）是专为工业恶劣环境设计的硬实时数字运算控制器。它采用周期性循环扫描机制（读取输入 ➔ 执行用户逻辑 ➔ 刷新输出），严格保证每一个逻辑分支在确定的微秒/毫秒时隙内执行完毕，直接驱动气缸电磁阀、伺服电机、变频器与安全光幕。',
    whatIsItEn: 'A PLC is a ruggedized industrial computing device built for deterministic, hard real-time control. Operating on cyclic scan routines (Input Read -> Program Execution -> Output Update), it commands actuators and servo drives with microsecond reliability.',

    // 为什么工业场景都喜欢PLC，而不是用电脑？
    whyNeedItTitleZh: '为什么工业场景都喜欢 PLC，而不是用一台电脑 (PC)？',
    whyNeedItTitleEn: 'Why Industry Prefers PLCs Over Standard Computers (PCs)',
    whyNeedItPoints: [
      {
        titleZh: '⚡ 硬实时与确定性扫描（绝不允许卡顿）',
        titleEn: 'Hard Real-Time Determinism',
        descZh: '普通电脑操作系统（Windows等）可能因为后台更新或进程调度卡顿 100 毫秒；在高速冲压或切刀场景下，卡顿 10 毫秒就会导致模具撞毁或人身伤亡。PLC 循环周期严格锁定在 1ms 内，超时直接触发看门狗硬件保护。',
        descEn: 'Windows PCs may freeze for 100ms on background tasks. In stamping machines, a 10ms lag crushes dies. PLCs guarantee 1ms cycle execution locked by hardware watchdogs.'
      },
      {
        titleZh: '🛡️ 工业恶劣环境抗造与 7×24 绝不蓝屏',
        titleEn: 'Extreme Environment Ruggedness & Uptime',
        descZh: '工业级宽温（-40°C ~ +70°C）、耐粉尘油污、抗强电磁干扰与震动。没有复杂的用户态文件系统与内存泄漏风险，一次烧录可连续无故障运行 10 年无需重启。',
        descEn: 'Industrial wide operating temperatures (-40°C to +70°C), dust/oil immunity, and no BSOD crashes, running continuously for 10+ years without reboot.'
      },
      {
        titleZh: '🔒 硬件级故障安全与急停切断 (Fail-Safe)',
        titleEn: 'Hardware Fail-Safe & Safety Relays',
        descZh: '支持双通道硬件冗余安全切断。当现场急停按钮拍下或安全光幕被遮挡时，安全继电器与安全 PLC 强制物理切断接触器动力源，无需等待软件指令。',
        descEn: 'Dual-channel hardware safety loops physically drop contactor power immediately upon E-stop triggers without relying on OS software.'
      }
    ],

    // 必备技能树
    prerequisites: [
      {
        field: '控制编程标准',
        fieldEn: 'PLC Programming Standards',
        skills: ['IEC 61131-3 标准', '结构化文本 (SCL/ST)', '梯形图 (LAD)', '功能块图 (FBD)']
      },
      {
        field: '电气与工业总线',
        fieldEn: 'Electrical & Fieldbus',
        skills: ['PROFINET / EtherCAT / Modbus-TCP', 'EPLAN 电气原理图识读', '伺服运动控制与电子凸轮', '安全回路与安全 PLC 组态']
      }
    ],

    // 智能化展望（管理层与前沿喜欢看的）
    intelligentOutlook: [
      {
        titleZh: '🤖 AI Agent 辅助编程与代码批量生成',
        titleEn: 'AI Agent Assisted Code Generation',
        descZh: '利用大语言模型自动解析 Excel 点表与电气图纸，批量生成符合全厂命名规范的 SCL 控制代码与状态机逻辑，工程交付周期缩短 80%。',
        descEn: 'LLM agents parse signal matrices and automatically generate structured SCL blocks, reducing engineering lead times by 80%.',
        tagZh: '提效 80%',
        tagEn: '80% Faster'
      },
      {
        titleZh: '⚡ TIA Portal Openness 自动化无头编译与工程注入',
        titleEn: 'TIA Openness Headless Auto-Injection',
        descZh: '通过 C# / Python 调用西门子或倍福官方 Openness API，无需手动打开庞大软件，在后台一键创建工程、注入硬件配置并完成语法编译。',
        descEn: 'Calls Openness API to script project creation, block imports, and compilation headlessly.',
        tagZh: '自动化运维',
        tagEn: 'Headless CI'
      },
      {
        titleZh: '📦 工业代码 Git-Ops 文本化版本管理与行级 Diff',
        titleEn: 'Industrial Git-Ops & Text-based Version Control',
        descZh: '将原本不透明的二进制工程转为纯文本 SCL/XML 源码，纳入 Git 仓库管理，告别“项目_最终版_真的不要改_v3”的混乱，实现行级代码审查与团队协作。',
        descEn: 'Replaces messy binary backups with pure text SCL files tracked in Git for branch merging and PR reviews.',
        tagZh: '团队协同',
        tagEn: 'Git-Ops'
      },
      {
        titleZh: '🧱 功能块 (FB) 标准化库封装与模块化复用',
        titleEn: 'Modular FB Standard Library Packaging',
        descZh: '将气缸、变频器、伺服轴封装为全厂通用的标准功能块 (FB)，新人工程师只需配置参数即可快速搭积木式开发，消除重复造轮子引发的 Bug。',
        descEn: 'Encapsulates actuators and drives into standard FB libraries for drag-and-drop reusable commissioning.',
        tagZh: '质量防错',
        tagEn: 'Modular'
      }
    ],

    exampleScenario: '汽车焊装生产线：120 台机器人与 4000 个气缸夹具在 S7-1500 PLC 的 2ms 确定性时钟下同步调度，通过标准化 FB 库实现零误碰协同。',
    exampleScenarioEn: 'Automotive welding shop: 120 robots and 4000 clamps synchronized by S7-1500 PLC under 2ms deterministic scan loops.',
    relatedModule: 'plc'
  },

  // ==========================================
  // L2: 边缘计算 (Edge Computing)
  // ==========================================
  {
    id: 'term-l2-edge',
    term: 'L2 边缘计算与端侧智能',
    termEn: 'L2 Edge Computing & Embedded TinyML',
    shortTag: 'L2 端侧就近 // 毫秒级异常推理与带宽降本',
    stackLevel: 'L2_EDGE',
    stackLevelNumber: 2,
    stackLayerNameZh: 'L2 边缘计算 (Edge Computing)',
    stackLayerNameEn: 'L2 Edge Computing & TinyML',
    depthScopeZh: '【端侧就近计算与轻量推理】STM32/NXP/ESP32 微控制器、边缘网关流计算、4ms 异常自学习',
    depthScopeEn: 'Edge gateways, low-power microcontroller TinyML (ST/NXP/ESP32), 4ms anomaly inference, and 90% cloud bandwidth savings.',
    timeResolution: '1ms - 10ms 级 (Milliseconds)',
    category: 'ot_control',
    categoryLabelZh: '⚡ L2 边缘计算',
    categoryLabelEn: '⚡ L2 Edge Computing',
    
    // 大白话生活比喻
    metaphor: '就像在每个运动健将身边安排一位“随身急救军医”——剧烈运动时心脏稍有心律不齐或早搏，军医在现场 4 毫秒内就能立刻叫停休息，而不是等把几百张心电图扫描件上传到数千公里外的云端总医院慢慢排队挂号。',
    metaphorEn: 'Like having an on-site field medic right next to every athlete: the moment a heart arrhythmia occurs, the medic halts the activity in 4 milliseconds locally, rather than uploading gigabytes of telemetry to a remote cloud hospital to wait for doctor shifts.',
    
    // 严谨专业描述
    whatIsIt: '边缘计算（Edge Computing）将算力、轻量机器学习模型 (TinyML) 与流式数据过滤直接下沉部署在产线本地（微控制器 MCU 或工业边缘网关）。直接在端侧就近对 26.7kHz 宽频振动、电机相电流畸变进行毫秒级特征变换与推理，实现 100% 本地隐私、零网络依赖与超低时延预警。',
    whatIsItEn: 'Edge Computing moves computation, stream filtering, and lightweight TinyML inference directly to the machine edge (ARM Cortex-M / Edge IPCs). It processes high-frequency vibration and current harmonics on-device with zero network latency.',

    // 为什么需要边缘计算？
    whyNeedItTitleZh: '为什么需要边缘计算？（为什么不能把数据全部传给云端？）',
    whyNeedItTitleEn: 'Why Edge Computing? (Why Not Stream Everything to the Cloud?)',
    whyNeedItPoints: [
      {
        titleZh: '💰 云端带宽与存储成本降低 90%',
        titleEn: 'Slashes Cloud Bandwidth Costs by 90%',
        descZh: '一台高频振动传感器每秒产生数十兆原始数据，全厂上千台设备若全部直传云端，网络带宽和存储费用将呈天文数字。边缘计算在本地消化 99.9% 的平稳正常数据，仅将异常特征切片上传。',
        descEn: 'Streaming continuous 26kHz vibration from 1000 machines overwhelms bandwidth. The edge filters 99.9% of routine data, uploading only anomaly slices.'
      },
      {
        titleZh: '⚡ 毫秒级极低时延与应急急停保护',
        titleEn: 'Sub-10ms Reflex Emergency Trip',
        descZh: '公网传输到云端往返通常需要数十甚至数百毫秒，且易受网络抖动影响；端侧 MCU 仅需 4ms 即可在芯片内部完成傅里叶变换与模型推理，在主轴破裂前瞬间断电保护。',
        descEn: 'Cloud latency (50-200ms) is too slow for mechanical protection. On-chip TinyML diagnoses bearing micro-cracks in 4ms, triggering hardware trips.'
      },
      {
        titleZh: '🔒 100% 工业数据隐私与断网容灾',
        titleEn: '100% Local Privacy & Offline Autonomy',
        descZh: '企业的核心工艺参数、配方比例与设备运行状态绝不离开物理车间内网；外网中断甚至遭遇网络攻击时，边缘系统依然平稳运行。',
        descEn: 'Proprietary formulas and secret telemetry stay within the plant firewall, maintaining autonomous protection even during Internet outages.'
      }
    ],

    // 落地实施流程
    applicationFlow: [
      {
        step: 1,
        title: '端侧高频数据宽频采集',
        titleEn: 'High-Frequency Ingestion',
        desc: '通过 SPI / ADC 直连高频加速度计或电流互感器采集原始时域连续波形。',
        descEn: 'Samples raw 26.7kHz vibration and current waveforms via SPI/I2C.'
      },
      {
        step: 2,
        title: '端侧频域变换 (FFT / MFCC)',
        titleEn: 'On-Chip DSP Transform',
        desc: '利用 CMSIS-DSP 硬件加速在单片机内部 1ms 内完成 128/256 点快速傅里叶变换。',
        descEn: 'Executes 128-point FFT spectral feature extraction via CMSIS-DSP in microseconds.'
      },
      {
        step: 3,
        title: '轻量模型推理 (TinyML / 1D-CNN)',
        titleEn: 'Quantized Model Inference',
        desc: '运行 INT8 量化神经网络或马氏距离自学习算法，实时计算设备健康度打分。',
        descEn: 'Runs INT8 quantized neural network to compute health similarity indices.'
      },
      {
        step: 4,
        title: '本地硬件急停与网关异步上报',
        titleEn: 'Hardware Interlock & Alert',
        desc: '当健康度跌破安全阈值，直接拉低 GPIO 硬件中断锁机，并通过 MQTT 异步向云端推送异常诊断报告。',
        descEn: 'Pulls down GPIO fault line directly and sends lightweight MQTT alerts to SCADA.'
      }
    ],

    // 必备技能树
    prerequisites: [
      {
        field: '嵌入式与边缘计算',
        fieldEn: 'Embedded & Edge Engineering',
        skills: ['ARM Cortex-M / CMSIS-DSP', 'C / C++ 嵌入式开发', 'STM32Cube.AI / NXP eIQ', 'FreeRTOS / 嵌入式 Linux']
      },
      {
        field: '端侧 AI 与边缘通信',
        fieldEn: 'Edge AI & Protocols',
        skills: ['TensorFlow Lite Micro / ONNX', '数字信号处理 (FFT/小波变换)', 'MQTT / Modbus-TCP', 'Docker 边缘容器化']
      }
    ],

    // 智能化展望
    intelligentOutlook: [
      {
        titleZh: '🔄 端云协同与自适应小模型自演进',
        titleEn: 'Cloud-Edge Collaborative Model Evolution',
        descZh: '云端大模型沉淀海量历史样本训练权重，自动裁剪压缩下发给端侧；端侧捕获未知新异常后自动回传特征切片，实现模型的持续进化。',
        descEn: 'Cloud trains heavy models, quantizes weights for edge MCU deployment, and edge uploads edge-cases to continuously improve accuracy.',
        tagZh: '自进化',
        tagEn: 'Adaptive'
      },
      {
        titleZh: '🎧 多模态端侧感知 (声音 + 振动 + 热成像)',
        titleEn: 'Multimodal Edge Perception',
        descZh: '边缘节点同时融合高频声学、机械微振动与红外测温，综合判断设备早期微小劣化，误报率降低 90%。',
        descEn: 'Fuses acoustic, micro-vibration, and thermal imaging at the edge, reducing false alarms by 90%.',
        tagZh: '多维感知',
        tagEn: 'Multimodal'
      }
    ],

    exampleScenario: '高速数控机床主轴：STM32 边缘 MCU 在 4ms 内捕捉到高频谐波突变，在轴承发生灾难性碎裂前 2 周发出预测性维护告警。',
    exampleScenarioEn: 'Ultra-fast CNC spindle where STM32 TinyML detects micron-level bearing pitting 2 weeks before failure.',
    relatedModule: 'edge_ai'
  },

  // ==========================================
  // L2.5: SCADA & 工业数据链路
  // ==========================================
  {
    id: 'term-l25-scada',
    term: 'L2.5 SCADA & 工业数据链路',
    termEn: 'L2.5 SCADA & Industrial Data Pipeline',
    shortTag: 'L2.5 数据中枢 // 全景战术雷达与跨品牌互通',
    stackLevel: 'L2_SCADA',
    stackLevelNumber: 2.5,
    stackLayerNameZh: 'L2.5 数据采集与监视控制 (SCADA)',
    stackLayerNameEn: 'L2.5 SCADA & Industrial Data Pipeline',
    depthScopeZh: '【车间数据中枢视角】OPC UA 跨品牌开放互通、高频时序数据流 (TSDB)、ISA-18.2 智能报警降噪',
    depthScopeEn: 'Open protocol conversion, high-throughput time-series streaming, and ISA-18.2 rationalized alarm visualization.',
    timeResolution: '秒 / 100ms 级 (Seconds to 100ms)',
    category: 'data_pipeline',
    categoryLabelZh: '🔄 L2.5 SCADA 中枢',
    categoryLabelEn: '🔄 L2.5 Data Pipeline',
    
    // 大白话生活比喻
    metaphor: '就像机场的“空中交通管制塔台与多国语言同传翻译官”——底下跑着波音、空客等各家飞机，塔台大屏幕实时俯瞰所有飞机的航线、航速与油量；同时把各个国家不同的私有无线电口音，统一翻译成标准的普通话展示给调度长。',
    metaphorEn: 'Like an airport air traffic control tower and universal translator: overlooking aircraft positions and telemetry on central radar screens while translating proprietary pilot dialects into standardized traffic streams.',
    
    // 严谨专业描述
    whatIsIt: 'SCADA（数据采集与监视控制）与 OPC UA 开放标准构成了车间的数据中枢。向下兼容直连西门子、倍福、欧姆龙、三菱等多品牌 PLC 寄存器；向上提供高保真流程监控画面、历史时序数据存储 (TSDB) 与符合 ISA-18.2 标准的动态报警管理。',
    whatIsItEn: 'SCADA and OPC UA bridge heterogeneous field controllers with IT networks. It collects high-frequency telemetry, provides interactive HMI screens, and logs millions of points into time-series databases with ISA-18.2 alarm suppression.',

    whyNeedItTitleZh: '为什么需要 SCADA 数据中枢？',
    whyNeedItTitleEn: 'Why Need a Central SCADA Data Pipeline?',
    whyNeedItPoints: [
      {
        titleZh: '👁️ 消除“黑盒车间”，全景态势一屏感知',
        titleEn: 'Eliminates "Black Box" Operations',
        descZh: '全厂设备综合效率 (OEE)、生产节拍、实时良品率与瓶颈工位秒级穿透展示，管理人员无需跑到现场抄表。',
        descEn: 'Real-time visibility into overall equipment effectiveness (OEE), cycle times, and bottleneck stations.'
      },
      {
        titleZh: '🌐 打破多品牌设备“巴别塔”协议壁垒',
        titleEn: 'Unifies Multi-Vendor Protocol Silos',
        descZh: '采用 OPC UA 统一不同厂商的私有通信协议，告别为每种设备单独定制编写私有驱动的痛苦。',
        descEn: 'Single standardized open protocol across Siemens, Beckhoff, Omron, Mitsubishi, and FANUC.'
      },
      {
        titleZh: '🚨 毫秒级时序沉淀与突发异常联动预警',
        titleEn: 'Time-Series Archiving & Instant Trip Alerts',
        descZh: '将关键压力、温度与电流波形毫秒级压缩存入时序数据库，突发异常时第一时间联动声光报警并触发应急工单。',
        descEn: 'Streams millions of data points into time-series DBs for instant disaster tripping and historical audits.'
      }
    ],

    // 落地实施流程
    applicationFlow: [
      {
        step: 1,
        title: '现场协议接入与 OPC UA 配置',
        titleEn: 'Protocol Ingestion',
        desc: '通过 OPC UA、Modbus-TCP 或原生 S7 驱动直连控制器寄存器并开启证书加密。',
        descEn: 'Connects directly to PLC memory registers via OPC UA with certificate encryption.'
      },
      {
        step: 2,
        title: '高频时序数据写入 (TSDB)',
        titleEn: 'Time-Series Streaming',
        desc: '利用 TDengine / InfluxDB 进行高吞吐时序压缩存储与死区变化过滤。',
        descEn: 'Streams high-frequency metrics into dedicated time-series databases with deadband filtering.'
      },
      {
        step: 3,
        title: 'Web 组态绑定与 ISA-18.2 告警抑制',
        titleEn: 'HMI & Alarm Suppression',
        desc: '在现代 Web 界面中绑定动态管道流向与阀门状态，并抑制雪崩式无效误报。',
        descEn: 'Binds dynamic valves, motor animations, and rationalized alarm suppressions.'
      },
      {
        step: 4,
        title: '跨系统反向联动与 MES 派工',
        titleEn: 'Bi-directional Dispatch',
        desc: '关键参数越限时自动下发联锁保护，并联动 MES 系统触发抢修工单。',
        descEn: 'Auto-triggers maintenance work orders and interlocks upon critical alarms.'
      }
    ],

    prerequisites: [
      {
        field: '工控通信协议',
        fieldEn: 'Industrial Communications',
        skills: ['OPC UA 协议规范', 'Modbus TCP / RTU', 'MQTT / Sparkplug B', '工业以太网网络规划']
      },
      {
        field: '上位机与数据技术',
        fieldEn: 'SCADA & Database Stack',
        skills: ['时序数据库 (TDengine/InfluxDB)', 'Web 组态与前端数据流', 'WebSocket 实时推送', 'ISA-18.2 国际报警管理标准']
      }
    ],

    intelligentOutlook: [
      {
        titleZh: '🎨 纯浏览器 WebGPU 3D 数字组态漫游',
        titleEn: 'Browser-based WebGPU 3D Digital Commissioning',
        descZh: '告别老旧沉重的 C/S 客户端软件，直接在现代浏览器中实现 60FPS 流畅 3D 产线态势漫游与实时数据挂接。',
        descEn: 'Zero-install browser WebGPU rendering 60FPS 3D production line telemetry natively.',
        tagZh: '轻量化',
        tagEn: 'WebGPU'
      },
      {
        titleZh: '🚨 基于 AI 的报警根因聚类与降噪',
        titleEn: 'AI-driven Alarm Root Cause Clustering',
        descZh: '自动分析连带故障因果链，从数十条连环报警中精准定位第一起初因报警，压降 85% 无效报警噪音。',
        descEn: 'Filters alarm storms using causal graph AI, pinpointing the single root culprit in seconds.',
        tagZh: '降噪 85%',
        tagEn: 'De-noise'
      }
    ],

    exampleScenario: '半导体洁净室供气系统：SCADA 毫秒级监控特气压力与泄漏传感器，微小泄漏 0.5 秒内自动切断阀门并向中控室报警。',
    exampleScenarioEn: 'Semiconductor gas monitoring: SCADA detects micro-leaks within 0.5s, isolating valves automatically.',
    relatedModule: 'scada'
  },

  // ==========================================
  // L3: 制造执行系统 (MES/MOM)
  // ==========================================
  {
    id: 'term-l3-mes',
    term: 'L3 制造执行系统 (MES/MOM)',
    termEn: 'L3 Manufacturing Execution (MES/MOM)',
    shortTag: 'L3 车间指挥 // 防呆防错与单件数字履历',
    stackLevel: 'L3_MES',
    stackLevelNumber: 3,
    stackLayerNameZh: 'L3 制造执行系统 (MES/MOM)',
    stackLayerNameEn: 'L3 Manufacturing Operations Management',
    depthScopeZh: '【车间执行与质量防错】工单派产调度、UID 单件质量追溯、工序防呆防错 (Poka-Yoke)、电子批记录',
    depthScopeEn: 'Shopfloor dispatching, digital product passports, piece-level UID genealogy, and PLC interlocking.',
    timeResolution: '分钟 / 秒级响应 (Minutes/Seconds)',
    category: 'enterprise_ai',
    categoryLabelZh: '🏭 L3 MES 车间协同',
    categoryLabelEn: '🏭 L3 MES & Quality',
    
    // 大白话生活比喻
    metaphor: '就像医院里的“电子病历系统与手术室严格核对制度”——病人从进手术室开始，用的每一种药、动的手术部位都有条码扫描核对；如果护士拿错了药或顺序颠倒，系统立刻报警拒发放行，每一位主治医生的操作终身留痕。',
    metaphorEn: 'Like hospital electronic medical records and strict surgical check systems: every medicine and surgical step is barcode-verified; if the sequence is wrong, the system immediately alarms and refuses release.',
    
    // 严谨专业描述
    whatIsIt: '制造执行系统（MES/MOM）负责车间生产现场的运营管理：工位派工、物料防错、工艺参数硬锁校验与质检归档。通过为每个工件激光打标唯一二维码（UID），实现全流程质量追溯与防呆防错（Poka-Yoke）——前道工序扭矩不合格，下道 PLC 治具物理锁死拒绝放行。',
    whatIsItEn: 'MES orchestrates shopfloor execution: workstation SOP dispatch, raw material verification, and piece-level traceability. Binding a unique UID ensures strict quality interlocking (Poka-Yoke) across all steps.',

    whyNeedItTitleZh: '为什么制造车间必须建设 MES 系统？',
    whyNeedItTitleEn: 'Why Manufacturing Plants Must Deploy MES',
    whyNeedItPoints: [
      {
        titleZh: '🎯 单件级精准追溯，杜绝全量召回巨额损失',
        titleEn: 'Piece-Level Precision Recall',
        descZh: '遇到客诉时可在 10 秒内锁定具体批次甚至单件工件，查询当时拧紧曲线与物料供应商，避免整批数万件产品无辜召回。',
        descEn: 'Pinpoints defect batches in 10 seconds, retrieving exact torque curves and preventing multimillion-dollar recalls.'
      },
      {
        titleZh: '🔒 硬核工艺防错与防漏装 (Poka-Yoke)',
        titleEn: 'Foolproof Interlocking (Poka-Yoke)',
        descZh: '前道工序未扫码或质检不合格，下一道工序的 PLC 治具物理阻挡销锁定，坚决不放行，杜绝不良品流出。',
        descEn: 'Downstream PLC physical pins lock pallets if upstream operations were bypassed or failed inspection.'
      },
      {
        titleZh: '🏆 满足严苛行业监管（汽车 IATF 16949 / 医药 FDA）',
        titleEn: 'Strict Regulatory Compliance',
        descZh: '一键生成无纸化电子出生证明 (eDHR)，完整记录物料批次、操作工号与设备测试数据，轻松通过审核。',
        descEn: 'Generates immutable Electronic Device History Records (eDHR) to pass IATF 16949 and FDA audits.'
      }
    ],

    // 落地实施流程
    applicationFlow: [
      {
        step: 1,
        title: 'UID 激光赋码与载具 RFID 绑定',
        titleEn: 'UID Serialization & Binding',
        desc: '激光打标 DPM 二维码，工业读码器扫码绑定工装夹具 RFID 载体。',
        descEn: 'Laser marks 2D DataMatrix UID and binds it to the pallet RFID tag.'
      },
      {
        step: 2,
        title: '工位工艺参数硬锁校验',
        titleEn: 'Process Parameter Verification',
        desc: '智能拧紧枪、伺服压机完成作业后，将实际扭矩/位移曲线与 UID 一起上传校验。',
        descEn: 'Smart nutrunners and servo presses upload torque-angle curves tied to the UID.'
      },
      {
        step: 3,
        title: '防错判定 (Poka-Yoke) 与放行',
        titleEn: 'Quality Gate & Release',
        desc: '系统判定 OK 后 PLC 抬起阻挡销放行；判定 NG 自动分流到返修支线。',
        descEn: 'PLC releases pallet on OK; diverts to manual rework lane automatically on NG.'
      },
      {
        step: 4,
        title: '一键生成电子出生证明 (eDHR)',
        titleEn: 'Electronic Batch Record',
        desc: '产品下线自动聚合所有物料批次、操作工号与测试曲线，归档备查。',
        descEn: 'Aggregates all raw materials, operator IDs, and test curves into a permanent report.'
      }
    ],

    prerequisites: [
      {
        field: '质量工程与识别系统',
        fieldEn: 'Quality & Auto-ID Stack',
        skills: ['DPM 工业二维码识读', 'RFID 射频识别系统', '统计过程控制 (SPC/CPK)', 'IATF 16949 规范']
      },
      {
        field: '企业级数据架构',
        fieldEn: 'Enterprise Data Architecture',
        skills: ['SQL / PostgreSQL 设计', 'RabbitMQ / Kafka 消息队列', '高并发接口开发', 'ISA-95 架构标准']
      }
    ],

    intelligentOutlook: [
      {
        titleZh: '🤖 生成式 AI 动态高级排产 (APS)',
        titleEn: 'Generative AI Dynamic Scheduling',
        descZh: '遭遇紧急插单或突发设备停机时，AI 算法 3 秒内重新计算全厂物料与机台排程，产能利用率提升 15%。',
        descEn: 'AI dynamically recalculates optimal machine schedules in 3 seconds upon emergency rush orders.',
        tagZh: '排产提速',
        tagEn: 'AI-APS'
      },
      {
        titleZh: '📷 传送带高速无感视觉扫码与微观质检',
        titleEn: 'High-Speed Beltless Vision Barcode Capture',
        descZh: '工件高速通过时无需人工对准，工业 AI 视觉相机完成全角度条码识读与外观瑕疵甄别。',
        descEn: 'Vision cameras scan barcodes in motion and inspect surface scratches without halting conveyors.',
        tagZh: '无感扫码',
        tagEn: 'Vision AI'
      }
    ],

    exampleScenario: '航空发动机叶片装配：通过 UID 记录每颗螺栓拧紧的 350 个角度-扭矩采样点，档案永久保存 30 年备查。',
    exampleScenarioEn: 'Turbine blade assembly: records 350 torque sample points per bolt, retained for 30 years.',
    relatedModule: 'mes'
  },

  // ==========================================
  // L4: ERP (企业资源计划)
  // ==========================================
  {
    id: 'term-l4-erp',
    term: 'L4 企业资源计划 (ERP)',
    termEn: 'L4 Enterprise Resource Planning (ERP)',
    shortTag: 'L4 经营协同 // 进销存、生产计划与财务结算',
    stackLevel: 'L4_ERP',
    stackLevelNumber: 4,
    stackLayerNameZh: 'L4 企业资源计划 (ERP)',
    stackLayerNameEn: 'L4 Enterprise Resource Planning',
    depthScopeZh: '【企业经营宏观视角】生产主计划 (MPS)、物料需求 (MRP)、进销存管理与国内外主流 ERP 服务商',
    depthScopeEn: 'Business operations, master production schedules (MPS), material requirement planning (MRP), and ERP vendor landscape.',
    timeResolution: '小时 / 班次级 (Hours/Shifts)',
    category: 'enterprise_ai',
    categoryLabelZh: '🏢 L4 ERP 业务运营',
    categoryLabelEn: '🏢 L4 ERP & Business',
    
    // 大白话生活比喻
    metaphor: '就像现代企业的“财务大总管与商业总司令部”——决定着公司今年要接哪些大单子、提前向供应商订购多少万吨钢材、下周几必须交货，以及这笔订单最终扣除各项成本后到底赚了多少利润。',
    metaphorEn: 'Like the enterprise chief financial officer and central headquarters: deciding which sales orders to accept, when to buy raw steel materials, and calculating the exact profit margin.',
    
    // 基础概念
    whatIsIt: 'ERP（企业资源计划）负责企业宏观维度的进销存、生产主计划 (MPS)、采购物料需求计划 (MRP)、客户交期与财务核算。它决定“我们要生产什么产品、向谁买料、何时交货、成本核算与利润结算”。通过与车间 MES 对接，实现工单下发与物料自动反冲扣库（Backflush）。',
    whatIsItEn: 'ERP manages enterprise-level procurement, master production scheduling (MPS), inventory, customer shipping, and financial accounting. Interfacing with MES enables automated material backflushing upon finished goods scan.',

    // 国内外常用服务提供商
    erpVendors: [
      {
        categoryZh: '🌐 国外老牌行业巨头',
        categoryEn: 'International Market Leaders',
        vendors: [
          {
            name: 'SAP (德国)',
            country: 'Germany',
            highlightZh: '全球超大型制造企业、跨国工业集团的标杆体系（如 S/4HANA），流程严谨完备。',
            highlightEn: 'Global benchmark for Fortune 500 manufacturing corporations (SAP S/4HANA).'
          },
          {
            name: 'Oracle (甲骨文)',
            country: 'USA',
            highlightZh: '全球知名的企业级 ERP 与财务云套件（如 Oracle NetSuite / Cloud ERP）。',
            highlightEn: 'Leading global enterprise cloud suite and robust financial accounting modules.'
          }
        ]
      },
      {
        categoryZh: '🇨🇳 国内主流 ERP 厂商',
        categoryEn: 'Domestic Chinese ERP Vendors',
        vendors: [
          {
            name: '用友 (Yonyou)',
            country: 'China',
            highlightZh: '国内市场占有率极高，涵盖 YonBIP、U9 Cloud（主打大中型制造）、U8 等体系。',
            highlightEn: 'Market leader in China, featuring YonBIP and U9 Cloud for manufacturing.'
          },
          {
            name: '金蝶 (Kingdee)',
            country: 'China',
            highlightZh: '国内知名品牌，金蝶云·星空、苍穹平台广泛应用于制造与成长型企业。',
            highlightEn: 'Widely used Kingdee Cloud Galaxy for agile manufacturing and growth enterprises.'
          },
          {
            name: '鼎捷软件 (Digiwin)',
            country: 'China',
            highlightZh: '深耕制造业数十年的本土专家，在汽车零部件、电子五金制造行业积累深厚。',
            highlightEn: 'Decades of deep focus on discrete manufacturing (auto parts, electronics).'
          },
          {
            name: '浪潮 (Inspur)',
            country: 'China',
            highlightZh: '服务众多大型央国企与工业集团的核心财务与企业管理系统。',
            highlightEn: 'Trusted by state-owned enterprises and large industrial conglomerates.'
          }
        ]
      }
    ],

    exampleScenario: '客户在 4S 店下定定制汽车，ERP 系统 10 秒内将配置拆解为物料需求并向 MES 下发装配工单，完工时自动完成物料反冲扣库。',
    exampleScenarioEn: 'Customer orders custom vehicle; ERP converts specs into MRP orders for MES within 10s and backflushes inventory upon delivery.',
    relatedModule: 'erp_cloud'
  },

  // ==========================================
  // L5: 工业云与全局大模型 (Industrial Cloud)
  // ==========================================
  {
    id: 'term-l5-cloud',
    term: 'L5 工业云与全局大模型',
    termEn: 'L5 Industrial Cloud & Global Intelligence',
    shortTag: 'L5 宏观顶层 // 跨厂调度、工业大脑与前沿愿景',
    stackLevel: 'L5_CLOUD',
    stackLevelNumber: 5,
    stackLayerNameZh: 'L5 工业云与全局协同',
    stackLayerNameEn: 'L5 Industrial Cloud & Global Intelligence',
    depthScopeZh: '【宏观全局愿景】跨工厂协同调度、全球碳足迹追踪、工业大模型图纸智脑与数字主线',
    depthScopeEn: 'Macro-enterprise cross-plant orchestration, LLM blueprint knowledge bases, and multi-tenant cloud lake.',
    timeResolution: '天 / 月级宏观统计 (Days/Months)',
    category: 'enterprise_ai',
    categoryLabelZh: '☁️ L5 工业云与大模型',
    categoryLabelEn: '☁️ L5 Industrial Cloud & AI',
    
    // 大白话生活比喻
    metaphor: '常驻在集团云端的“全知全能超级智囊团与全域图纸智脑”——无论全球哪个分厂发生疑难杂症，AI 都能在 2 秒内翻阅全球上万页 EPLAN 电气图纸与历史维修记录，给出最优排查路径。',
    metaphorEn: 'The 24/7 cloud super-expert consultant and blueprint brain indexing thousands of CAD schematics to pinpoint global plant faults in seconds.',
    
    // 宏伟愿景概念
    whatIsIt: '工业云（Industrial Cloud）是工业 4.0 与未来工业 5.0 的最顶层宏观愿景。它将跨地域、跨国家的数十家分厂汇聚于同一朵“工业云脑”，通过统一数据湖仓实现全球维度的产能调度、产业链协同、全球碳足迹合规与工业大模型智能问答。',
    whatIsItEn: 'Industrial Cloud is the macro vision of Industry 4.0/5.0, aggregating cross-plant telemetry into scalable enterprise lakes to orchestrate global capacities, ESG carbon tracing, and industrial LLM engineering agents.',

    grandVisionPoints: [
      {
        titleZh: '🌐 跨工厂全局产能与能耗协同调度',
        titleEn: 'Cross-Plant Global Capacity & Energy Orchestration',
        descZh: '当 A 分厂遭遇错峰限电或原材料短缺时，云端大脑动态将部分工单分流至几百公里外的 B 分厂平抑生产，实现集团整体利益最大化。',
        descEn: 'Dynamically redistributes work orders across multi-regional plants during local grid brownouts or material delays.'
      },
      {
        titleZh: '🌿 全球碳足迹与绿色能源合规追踪 (ESG)',
        titleEn: 'Global Carbon Footprint & ESG Digital Passports',
        descZh: '精确核算每件产品跨越多个工厂、不同电网的真实碳排放量，生成符合欧美出口要求的数字产品护照 (DPP)。',
        descEn: 'Calculates true carbon emissions per piece across multiple production sites to fulfill EU export compliance.'
      },
      {
        titleZh: '🧠 工业大模型与 RAG 万页图纸秒级智脑',
        titleEn: 'Industrial LLM & RAG Schematic Diagnostic Brain',
        descZh: '将全集团数十年的 EPLAN 原理图、PLC 报警记录、设备说明书向量化，打破传统工厂严重依赖“退休老师傅”的技术断层瓶颈。',
        descEn: 'Embeds decades of CAD schematics and repair logs into vector stores, empowering field techs to resolve trips in seconds.'
      },
      {
        titleZh: '🧵 全生命周期数字主线 (Digital Thread)',
        titleEn: 'End-to-End Digital Thread Integration',
        descZh: '从产品最初的研发 CAD 概念设计、制造工艺、产线装配，到最终出海服役与报废回收，全链条数据完全数字孪生互通。',
        descEn: 'Seamless data continuity spanning initial R&D CAD designs, shopfloor assembly, and field service telemetry.'
      }
    ],

    exampleScenario: '集团云脑监测到海外分厂关键挤出机发生罕见振动告警，AI 在 2 秒内匹配出 3 年前国内总厂相同故障的维修工单与更换备件清单。',
    exampleScenarioEn: 'The cloud brain detects rare extruder vibration in an overseas plant, matching identical repair logs from HQ within 2 seconds.',
    relatedModule: 'erp_cloud'
  }
];

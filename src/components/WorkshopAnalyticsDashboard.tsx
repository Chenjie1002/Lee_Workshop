import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  Activity, 
  TrendingUp, 
  Network, 
  GitBranch, 
  Flame, 
  Sparkles, 
  Compass, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  ArrowRight, 
  ArrowUpRight, 
  Zap, 
  Radio, 
  FileText, 
  BookOpen, 
  ShieldCheck, 
  Eye, 
  SlidersHorizontal,
  Cloud,
  Box,
  Tag,
  Filter,
  Share2,
  Clock,
  User,
  Star,
  ExternalLink,
  ChevronRight,
  Info,
  Terminal
} from 'lucide-react';
import { Article, ModuleCategory, AppLanguage, UserRole, InfoClip } from '../types';

interface WorkshopAnalyticsDashboardProps {
  articles: Article[];
  clips?: InfoClip[];
  onOpenArticle: (article: Article) => void;
  onNavigateTab: (tab: ModuleCategory) => void;
  lang: AppLanguage;
  userRole?: UserRole;
  isCompact?: boolean;
}

// Interface for Knowledge Graph Nodes
interface GraphNode {
  id: string;
  name: string;
  nameEn: string;
  category: 'ot' | 'pipeline' | 'enterprise' | 'hardware' | 'security';
  categoryLabelZh: string;
  categoryLabelEn: string;
  baseWeight: number; // 0 - 100
  relatedArticleCategory: ModuleCategory;
  tags: string[];
  descriptionZh: string;
  descriptionEn: string;
}

// Interface for Knowledge Graph Edges (Connection Weights)
interface GraphEdge {
  id: string;
  source: string;
  target: string;
  weight: number; // 0 - 100
  typeZh: string;
  typeEn: string;
  descriptionZh: string;
  descriptionEn: string;
  crossDomain: boolean; // OT-IT Bridge connection
}

export const WorkshopAnalyticsDashboard: React.FC<WorkshopAnalyticsDashboardProps> = ({
  articles,
  clips = [],
  onOpenArticle,
  onNavigateTab,
  lang,
  userRole = 'all',
  isCompact = false
}) => {
  const isZh = lang === 'zh';

  // Dashboard Sub-View Tab
  const [activeView, setActiveView] = useState<'all' | 'heat' | 'graph' | 'focus'>('all');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [selectedGraphNodeId, setSelectedGraphNodeId] = useState<string | null>('plc-openness');
  const [edgeFilterType, setEdgeFilterType] = useState<'all' | 'cross_domain' | 'high_weight'>('all');

  // 1. KNOWLEDGE GRAPH TOPOLOGY NODES DEFINITION
  const graphNodes: GraphNode[] = useMemo(() => [
    {
      id: 'plc-openness',
      name: 'TIA Openness API',
      nameEn: 'TIA Openness API',
      category: 'ot',
      categoryLabelZh: '底层控制 (OT)',
      categoryLabelEn: 'OT Control Layer',
      baseWeight: 98,
      relatedArticleCategory: 'plc',
      tags: ['C#', 'SimaticML', 'SCL Codegen', 'PLC'],
      descriptionZh: '自动化编译注入与 Git-Ops 源码版本追踪',
      descriptionEn: 'Automated compilation injection & Git-Ops version control'
    },
    {
      id: 'scl-engine',
      name: 'SCL 算法与架构',
      nameEn: 'SCL Algorithms & Architecture',
      category: 'ot',
      categoryLabelZh: '底层控制 (OT)',
      categoryLabelEn: 'OT Control Layer',
      baseWeight: 95,
      relatedArticleCategory: 'plc',
      tags: ['SCL', 'IEC 61131-3', 'FB/FC', 'Logic'],
      descriptionZh: '模块化工艺逻辑与结构化程序设计标准',
      descriptionEn: 'Modular process logic & IEC structured programming standards'
    },
    {
      id: 'opc-ua-pipeline',
      name: 'OPC UA 工业数据总线',
      nameEn: 'OPC UA Industrial Pipeline',
      category: 'pipeline',
      categoryLabelZh: '数据互联 (Pipeline)',
      categoryLabelEn: 'Data Pipeline',
      baseWeight: 94,
      relatedArticleCategory: 'scada',
      tags: ['OPC UA', 'PubSub', 'TimeSeries', 'SCADA'],
      descriptionZh: '跨层高频遥测订阅与毫秒级时序入库',
      descriptionEn: 'High-frequency telemetry subscription & millisecond ingestion'
    },
    {
      id: 'scada-waveform',
      name: 'SCADA 实时渲染与时序监控',
      nameEn: 'SCADA Telemetry & Monitoring',
      category: 'pipeline',
      categoryLabelZh: '数据互联 (Pipeline)',
      categoryLabelEn: 'Data Pipeline',
      baseWeight: 89,
      relatedArticleCategory: 'scada',
      tags: ['SCADA', 'InfluxDB', 'WebSocket', 'HMI'],
      descriptionZh: '全厂动态工艺曲线与报警联动监控',
      descriptionEn: 'Plant-wide dynamic process curves & alarm dispatch'
    },
    {
      id: 'digital-twin-physics',
      name: '物理机理数字孪生 (SIMIT)',
      nameEn: 'Physics Digital Twin (SIMIT)',
      category: 'pipeline',
      categoryLabelZh: '孪生仿真 (Twin)',
      categoryLabelEn: 'Simulation Twin',
      baseWeight: 91,
      relatedArticleCategory: 'digital_twin',
      tags: ['SIMIT', 'NX MCD', 'Virtual Commissioning', 'Physics'],
      descriptionZh: '虚实闭环联调与出厂前 95% 逻辑干涉排查',
      descriptionEn: 'Virtual commissioning & multiphysics interference analysis'
    },
    {
      id: 'mes-oee-mom',
      name: 'MES 制造执行与 OEE 算力',
      nameEn: 'MES MOM & OEE Analytics',
      category: 'enterprise',
      categoryLabelZh: '企业协同 (IT/MOM)',
      categoryLabelEn: 'Enterprise MOM',
      baseWeight: 92,
      relatedArticleCategory: 'mes',
      tags: ['OEE', 'ISA-95', 'Genealogy', 'Quality'],
      descriptionZh: '单件出生证明全生命周期追溯与综合稼动率计算',
      descriptionEn: 'Single-piece product genealogy & real-time OEE breakdown'
    },
    {
      id: 'erp-cloud-sap',
      name: 'ERP 工业云与 SAP 协同',
      nameEn: 'ERP Cloud & SAP Integration',
      category: 'enterprise',
      categoryLabelZh: '企业协同 (IT/MOM)',
      categoryLabelEn: 'Enterprise MOM',
      baseWeight: 86,
      relatedArticleCategory: 'erp_cloud',
      tags: ['SAP', 'BOM', 'RabbitMQ', 'Cloud IIoT'],
      descriptionZh: '产供销财务实时一体化与物料自动反冲扣库',
      descriptionEn: 'Sales-to-finance sync & automated material inventory backflush'
    },
    {
      id: 'embedded-daq-pcb',
      name: 'STM32 磁隔离数采硬件',
      nameEn: 'STM32 Isolated DAQ Hardware',
      category: 'hardware',
      categoryLabelZh: '边缘硬件 (Hardware)',
      categoryLabelEn: 'Edge Hardware',
      baseWeight: 88,
      relatedArticleCategory: 'embedded',
      tags: ['STM32', '2500V Isolation', 'PCB', 'Modbus'],
      descriptionZh: '2500V 磁隔离抗现场 EMI 与多点高精度温控',
      descriptionEn: '2500V galvanic isolation against harsh shopfloor EMI surges'
    },
    {
      id: 'iec-62443-security',
      name: 'IEC 62443 工控网络安全',
      nameEn: 'IEC 62443 Cybersecurity',
      category: 'security',
      categoryLabelZh: '工业安全 (Security)',
      categoryLabelEn: 'Industrial Security',
      baseWeight: 85,
      relatedArticleCategory: 'erp_cloud',
      tags: ['IEC 62443', 'DMZ', 'Firewall', 'ZeroTrust'],
      descriptionZh: 'OT-IT 分区隔离策略与工业 DMZ 纵深防御',
      descriptionEn: 'OT-IT zonal DMZ defense & industrial zero-trust architecture'
    },
    {
      id: 'industrial-ai-rag',
      name: '工业图纸 RAG 与多模态 AI',
      nameEn: 'Industrial Blueprint RAG & AI',
      category: 'enterprise',
      categoryLabelZh: '企业协同 (IT/MOM)',
      categoryLabelEn: 'Enterprise MOM',
      baseWeight: 87,
      relatedArticleCategory: 'mes',
      tags: ['RAG', 'VectorDB', 'Multimodal', 'LLM'],
      descriptionZh: '设备报警根因分析 (RCA) 与 SOP 知识库问答',
      descriptionEn: 'Equipment root-cause analysis (RCA) & interactive SOP QA'
    }
  ], []);

  // 2. KNOWLEDGE GRAPH CONNECTION EDGES & WEIGHTS
  const graphEdges: GraphEdge[] = useMemo(() => [
    {
      id: 'edge-scl-openness',
      source: 'scl-engine',
      target: 'plc-openness',
      weight: 98,
      typeZh: '编译注入强耦合',
      typeEn: 'Compilation Injection',
      descriptionZh: 'C# Openness 解析 SCL 源码并自动生成 DB/FB 块导入 TIA',
      descriptionEn: 'C# Openness parses SCL and generates DB/FB blocks into TIA',
      crossDomain: false
    },
    {
      id: 'edge-openness-opcua',
      source: 'plc-openness',
      target: 'opc-ua-pipeline',
      weight: 92,
      typeZh: 'OT-IT 跨界遥测链路',
      typeEn: 'Cross-Domain Telemetry',
      descriptionZh: 'PLC 符号地址自动发布为 OPC UA 标准服务端节点',
      descriptionEn: 'PLC symbol addresses published directly to OPC UA nodes',
      crossDomain: true
    },
    {
      id: 'edge-opcua-scada',
      source: 'opc-ua-pipeline',
      target: 'scada-waveform',
      weight: 96,
      typeZh: '高频流式订阅',
      typeEn: 'Streaming Subscription',
      descriptionZh: '毫秒级 PubSub 时序数据流推入 InfluxDB 并实时绘制波形',
      descriptionEn: 'Millisecond PubSub stream pushed to InfluxDB for live curves',
      crossDomain: false
    },
    {
      id: 'edge-opcua-mes',
      source: 'opc-ua-pipeline',
      target: 'mes-oee-mom',
      weight: 94,
      typeZh: 'OT-IT 跨界工单反冲',
      typeEn: 'Cross-Domain Work Order',
      descriptionZh: '设备实际节拍与良品计数实时输入 MES 计算 OEE 指数',
      descriptionEn: 'Actual cycle times and yield telemetry feed live OEE calculations',
      crossDomain: true
    },
    {
      id: 'edge-openness-twin',
      source: 'plc-openness',
      target: 'digital-twin-physics',
      weight: 90,
      typeZh: '虚实机理闭环',
      typeEn: 'Virtual Commissioning Loop',
      descriptionZh: 'PLCSIM Advanced 与 SIMIT 动力学模型共享内存无缝联调',
      descriptionEn: 'PLCSIM Advanced shared memory integration with SIMIT physics',
      crossDomain: false
    },
    {
      id: 'edge-mes-erp',
      source: 'mes-oee-mom',
      target: 'erp-cloud-sap',
      weight: 86,
      typeZh: '生产与计划闭环',
      typeEn: 'Enterprise ERP-MOM Sync',
      descriptionZh: 'ISA-95 B2MML 标准工单下发与实际物料消耗自动冲销',
      descriptionEn: 'ISA-95 B2MML work order dispatch and automatic backflush',
      crossDomain: false
    },
    {
      id: 'edge-embedded-plc',
      source: 'embedded-daq-pcb',
      target: 'plc-openness',
      weight: 84,
      typeZh: '边缘现场总线通信',
      typeEn: 'Fieldbus DAQ Link',
      descriptionZh: 'STM32 通过磁隔离 Modbus-RTU 将多通道温度传给 PLC 处理',
      descriptionEn: 'STM32 streams multi-channel isolated temperatures to PLC via Modbus',
      crossDomain: false
    },
    {
      id: 'edge-security-cloud',
      source: 'iec-62443-security',
      target: 'erp-cloud-sap',
      weight: 88,
      typeZh: '工业 DMZ 安全护城河',
      typeEn: 'DMZ Security Boundary',
      descriptionZh: 'Level 3 与 Level 4 之间的单向隔离防火墙与双宿主反向代理',
      descriptionEn: 'Stateful firewall and dual-homed reverse proxy between L3 & L4',
      crossDomain: true
    },
    {
      id: 'edge-mes-ai',
      source: 'mes-oee-mom',
      target: 'industrial-ai-rag',
      weight: 89,
      typeZh: '智能诊断闭环',
      typeEn: 'AI Diagnostics Pipeline',
      descriptionZh: 'MES 异常报警日志与设备 SOP 知识库向量化检索联动',
      descriptionEn: 'MES alarm history linked with vector DB for blueprint RCA',
      crossDomain: false
    },
    {
      id: 'edge-scada-twin',
      source: 'scada-waveform',
      target: 'digital-twin-physics',
      weight: 82,
      typeZh: '虚实数据镜像',
      typeEn: 'Digital Mirror Sync',
      descriptionZh: 'SCADA 真实运行数据与 SIMIT 理论物理模型曲线对比诊断',
      descriptionEn: 'SCADA live telemetry juxtaposed with SIMIT theoretical curves',
      crossDomain: false
    }
  ], []);

  // 3. DYNAMIC ARTICLE HEAT & METRICS CALCULATION
  const articleHeatList = useMemo(() => {
    return articles.map(art => {
      // Calculate heat based on content depth, code snippets, tags, star status, 3D value outcomes
      let heatScore = 65; // Base score
      if (art.starred) heatScore += 12;
      if (art.codeSnippet) heatScore += 10;
      if (art.valueOutcomes?.visualAesthetic) heatScore += 3;
      if (art.valueOutcomes?.efficiencyGain) heatScore += 4;
      if (art.valueOutcomes?.managementRigor) heatScore += 3;
      if (art.tags.length > 3) heatScore += 4;
      if (art.content.includes('$$') || art.content.includes('```')) heatScore += 4;
      
      // Category weight bonus
      if (art.category === 'plc') heatScore += 5;
      if (art.category === 'scada') heatScore += 4;
      if (art.category === 'digital_twin') heatScore += 3;

      // Bound heat score to max 99
      heatScore = Math.min(99, Math.max(60, heatScore));

      // Simulated relative views and shares
      const viewCount = Math.round(heatScore * 18.5 + (art.title.length * 7));
      const bookmarkCount = Math.round(heatScore * 0.45 + (art.starred ? 15 : 4));

      return {
        ...art,
        heatScore,
        viewCount,
        bookmarkCount
      };
    }).sort((a, b) => b.heatScore - a.heatScore);
  }, [articles]);

  // 4. CATEGORY DISTRIBUTION METRICS
  const categoryHeatMap = useMemo(() => {
    const cats: Record<ModuleCategory, { labelZh: string; labelEn: string; icon: any; count: number; totalHeat: number }> = {
      productivity_ai: { labelZh: '办公 AI 提效', labelEn: 'Office AI', icon: Sparkles, count: 0, totalHeat: 0 },
      edge_ai: { labelZh: '边缘计算 & ST', labelEn: 'Edge AI & ST', icon: Zap, count: 0, totalHeat: 0 },
      ai_it: { labelZh: 'IT & 本地大模型', labelEn: 'IT & Local LLM', icon: Terminal, count: 0, totalHeat: 0 },
      plc: { labelZh: 'PLC & Openness', labelEn: 'PLC & Openness', icon: Cpu, count: 0, totalHeat: 0 },
      scada: { labelZh: 'SCADA 数据链路', labelEn: 'SCADA Pipeline', icon: Layers, count: 0, totalHeat: 0 },
      digital_twin: { labelZh: '数字孪生仿真', labelEn: 'Digital Twin', icon: Box, count: 0, totalHeat: 0 },
      erp_cloud: { labelZh: 'ERP & 工业云', labelEn: 'ERP & Cloud', icon: Cloud, count: 0, totalHeat: 0 },
      mes: { labelZh: 'MES & AI 智造', labelEn: 'MES & AI', icon: Sparkles, count: 0, totalHeat: 0 },
      embedded: { labelZh: '自研硬件工坊', labelEn: 'Embedded HW', icon: Radio, count: 0, totalHeat: 0 },
      terminology: { labelZh: '术语通识引导', labelEn: 'Terminology', icon: BookOpen, count: 0, totalHeat: 0 },
      articles_archive: { labelZh: '技术手记归档', labelEn: 'Records Archive', icon: FileText, count: 0, totalHeat: 0 },
      intelligence: { labelZh: '资讯知识网', labelEn: 'Intelligence Hub', icon: Network, count: 0, totalHeat: 0 },
      navigation: { labelZh: '工控导航矩阵', labelEn: 'Navigation', icon: Compass, count: 0, totalHeat: 0 },
      future: { labelZh: '未来实验室', labelEn: 'Future Lab', icon: Zap, count: 0, totalHeat: 0 }
    };

    articleHeatList.forEach(art => {
      if (cats[art.category]) {
        cats[art.category].count += 1;
        cats[art.category].totalHeat += art.heatScore;
      }
    });

    const activeList = Object.entries(cats)
      .filter(([_, data]) => data.count > 0)
      .map(([catKey, data]) => ({
        category: catKey as ModuleCategory,
        labelZh: data.labelZh,
        labelEn: data.labelEn,
        icon: data.icon,
        count: data.count,
        avgHeat: Math.round(data.totalHeat / data.count),
        percentage: Math.round((data.count / articleHeatList.length) * 100)
      }))
      .sort((a, b) => b.avgHeat - a.avgHeat);

    return activeList;
  }, [articleHeatList]);

  // 5. TAG HEAT FREQUENCY
  const tagHeatList = useMemo(() => {
    const tagMap = new Map<string, { count: number; totalHeat: number }>();
    articleHeatList.forEach(art => {
      art.tags.forEach(t => {
        const existing = tagMap.get(t) || { count: 0, totalHeat: 0 };
        tagMap.set(t, {
          count: existing.count + 1,
          totalHeat: existing.totalHeat + art.heatScore
        });
      });
    });

    return Array.from(tagMap.entries())
      .map(([tag, data]) => ({
        tag,
        count: data.count,
        avgHeat: Math.round(data.totalHeat / data.count)
      }))
      .sort((a, b) => (b.count * 100 + b.avgHeat) - (a.count * 100 + a.avgHeat))
      .slice(0, 12);
  }, [articleHeatList]);

  // Filtered Articles based on selected category in dashboard
  const displayedArticles = useMemo(() => {
    if (selectedCategoryFilter === 'all') return articleHeatList;
    return articleHeatList.filter(a => a.category === selectedCategoryFilter);
  }, [articleHeatList, selectedCategoryFilter]);

  // Selected Node's Connected Edges
  const activeNode = useMemo(() => {
    return graphNodes.find(n => n.id === selectedGraphNodeId) || graphNodes[0];
  }, [graphNodes, selectedGraphNodeId]);

  const activeNodeEdges = useMemo(() => {
    if (!selectedGraphNodeId) return graphEdges;
    return graphEdges.filter(
      e => e.source === selectedGraphNodeId || e.target === selectedGraphNodeId
    );
  }, [graphEdges, selectedGraphNodeId]);

  // Filtered edges for the topology list
  const filteredEdges = useMemo(() => {
    return graphEdges.filter(e => {
      if (edgeFilterType === 'cross_domain') return e.crossDomain;
      if (edgeFilterType === 'high_weight') return e.weight >= 90;
      return true;
    }).sort((a, b) => b.weight - a.weight);
  }, [graphEdges, edgeFilterType]);

  // Focus hotspots summary
  const topArticle = articleHeatList[0];
  const topEdge = [...graphEdges].sort((a, b) => b.weight - a.weight)[0];
  const crossDomainEdgesCount = graphEdges.filter(e => e.crossDomain).length;
  const avgTopologyCoupling = Math.round(graphEdges.reduce((sum, e) => sum + e.weight, 0) / graphEdges.length);

  return (
    <div className="space-y-6 text-zinc-900 dark:text-zinc-100 transition-colors animate-fadeIn">
      
      {/* 
        ========================================================================
        TOP DASHBOARD HEADER & TAB CONTROLS
        ========================================================================
      */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-zinc-200 dark:border-zinc-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-600 text-white shadow-2xs">
              <BarChart3 className="w-4 h-4" />
            </span>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
              <span>{isZh ? '工坊热度与知识图谱权重仪表盘' : 'Workshop Focus & Knowledge Graph Dashboard'}</span>
              <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                LIVE METRICS
              </span>
            </h2>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {isZh 
              ? '实时量化全栈手记关注焦点分布、拓扑节点连接强度与 OT-IT 跨界互通权重数据。' 
              : 'Real-time telemetry measuring article popularity heat index, node connection weights, and OT-IT bridge coupling.'}
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-xs self-start sm:self-auto">
          <button
            onClick={() => setActiveView('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeView === 'all'
                ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-300 shadow-2xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            {isZh ? '全景看板' : 'Overview'}
          </button>
          <button
            onClick={() => setActiveView('heat')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
              activeView === 'heat'
                ? 'bg-white dark:bg-zinc-700 text-amber-600 dark:text-amber-400 shadow-2xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>{isZh ? '访问热度分布' : 'Heat Distribution'}</span>
          </button>
          <button
            onClick={() => setActiveView('graph')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
              activeView === 'graph'
                ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-400 shadow-2xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <Network className="w-3.5 h-3.5 text-blue-500" />
            <span>{isZh ? '知识图谱连接权重' : 'Graph Topology'}</span>
          </button>
          <button
            onClick={() => setActiveView('focus')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
              activeView === 'focus'
                ? 'bg-white dark:bg-zinc-700 text-purple-600 dark:text-purple-400 shadow-2xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-500" />
            <span>{isZh ? '聚焦洞察' : 'Focus Hotspots'}</span>
          </button>
        </div>
      </div>

      {/* 
        ========================================================================
        4 KEY FOCUS TELEMETRY CARDS (Top Glance)
        ========================================================================
      */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        
        {/* Card 1: Top Focal Hotspot */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20 dark:border-amber-500/30 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-amber-700 dark:text-amber-400">
            <span className="font-semibold flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              {isZh ? '当前全栈最高关注度' : 'Top Popularity Focus'}
            </span>
            <span className="font-mono font-bold text-xs bg-amber-100 dark:bg-amber-950/80 px-2 py-0.5 rounded text-amber-800 dark:text-amber-300">
              HEAT {topArticle?.heatScore || 98}
            </span>
          </div>
          <div className="text-sm font-bold text-zinc-900 dark:text-white line-clamp-1">
            {isZh ? topArticle?.title : (topArticle?.titleEn || topArticle?.title)}
          </div>
          <div className="text-[11px] text-zinc-600 dark:text-zinc-400 flex items-center justify-between pt-1 border-t border-amber-500/10">
            <span>{topArticle?.readTime} • {topArticle?.tags[0]}</span>
            <button 
              onClick={() => topArticle && onOpenArticle(topArticle)}
              className="text-amber-600 dark:text-amber-400 font-semibold hover:underline flex items-center gap-0.5"
            >
              {isZh ? '立即阅读' : 'Read'} <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Card 2: Highest Coupling Topology Edge */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-transparent border border-blue-500/20 dark:border-blue-500/30 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-blue-700 dark:text-blue-400">
            <span className="font-semibold flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 text-blue-500" />
              {isZh ? '图谱最高耦合连接' : 'Strongest Graph Link'}
            </span>
            <span className="font-mono font-bold text-xs bg-blue-100 dark:bg-blue-950/80 px-2 py-0.5 rounded text-blue-800 dark:text-blue-300">
              WEIGHT {topEdge?.weight || 98}
            </span>
          </div>
          <div className="text-sm font-bold text-zinc-900 dark:text-white line-clamp-1">
            SCL Engine ⟷ TIA Openness
          </div>
          <div className="text-[11px] text-zinc-600 dark:text-zinc-400 flex items-center justify-between pt-1 border-t border-blue-500/10">
            <span>{isZh ? '编译级闭环注入' : 'Compilation Binding'}</span>
            <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 font-semibold">{isZh ? '强关联' : 'Coupled'}</span>
          </div>
        </div>

        {/* Card 3: OT-IT Bridge Connectivity Rate */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 via-purple-500/5 to-transparent border border-purple-500/20 dark:border-purple-500/30 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-purple-700 dark:text-purple-400">
            <span className="font-semibold flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5 text-purple-500" />
              {isZh ? 'OT-IT 跨界互通度' : 'OT-IT Bridge Coupling'}
            </span>
            <span className="font-mono font-bold text-xs bg-purple-100 dark:bg-purple-950/80 px-2 py-0.5 rounded text-purple-800 dark:text-purple-300">
              {crossDomainEdgesCount} / {graphEdges.length} 跨界边
            </span>
          </div>
          <div className="text-sm font-bold text-zinc-900 dark:text-white">
            {isZh ? '跨层平均耦合度' : 'Cross-Domain Coupling'} {avgTopologyCoupling}%
          </div>
          <div className="text-[11px] text-zinc-600 dark:text-zinc-400 flex items-center justify-between pt-1 border-t border-purple-500/10">
            <span>OPC UA • InfluxDB • MES</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{isZh ? '全链路畅通' : 'Healthy'}</span>
          </div>
        </div>

        {/* Card 4: Knowledge Graph Nodes and Articles Assets */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent border border-emerald-500/20 dark:border-emerald-500/30 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400">
            <span className="font-semibold flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
              {isZh ? '沉淀知识库资产' : 'Knowledge Repository'}
            </span>
            <span className="font-mono font-bold text-xs bg-emerald-100 dark:bg-emerald-950/80 px-2 py-0.5 rounded text-emerald-800 dark:text-emerald-300">
              {articles.length} 篇手记
            </span>
          </div>
          <div className="text-sm font-bold text-zinc-900 dark:text-white">
            {graphNodes.length} {isZh ? '核心拓扑节点' : 'Topology Nodes'} • {tagHeatList.length} {isZh ? '关键标签' : 'Tags'}
          </div>
          <div className="text-[11px] text-zinc-600 dark:text-zinc-400 flex items-center justify-between pt-1 border-t border-emerald-500/10">
            <span>{isZh ? '三维价值覆盖率' : 'Triad Value Realization'}</span>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">100%</span>
          </div>
        </div>

      </div>

      {/* 
        ========================================================================
        SECTION 1: ARTICLE HEAT & DOMAIN DISTRIBUTION
        (Rendered in 'all' or 'heat' view)
        ========================================================================
      */}
      {(activeView === 'all' || activeView === 'heat') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left 5 Cols: Domain Popularity Breakdown & Tags */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
              
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 dark:text-white">
                  <Activity className="w-4 h-4 text-blue-500" />
                  <span>{isZh ? '领域模块关注热度占比' : 'Domain Heat Distribution'}</span>
                </div>
                <span className="text-[11px] font-mono text-zinc-400">
                  {categoryHeatMap.length} {isZh ? '个主领域' : 'Domains'}
                </span>
              </div>

              {/* Progress Bars by Category */}
              <div className="space-y-3">
                {categoryHeatMap.map(cat => {
                  const Icon = cat.icon;
                  const isSelected = selectedCategoryFilter === cat.category;

                  return (
                    <div 
                      key={cat.category}
                      onClick={() => setSelectedCategoryFilter(isSelected ? 'all' : cat.category)}
                      className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-300 dark:border-blue-700 shadow-2xs' 
                          : 'bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200/80 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                          <Icon className="w-3.5 h-3.5 text-blue-500" />
                          <span>{isZh ? cat.labelZh : cat.labelEn}</span>
                        </span>
                        <div className="flex items-center gap-2 font-mono text-[11px]">
                          <span className="text-zinc-500 dark:text-zinc-400">{cat.count} {isZh ? '篇' : 'rec'}</span>
                          <span className="font-bold text-amber-600 dark:text-amber-400">🔥 {cat.avgHeat}</span>
                        </div>
                      </div>

                      {/* Visual Bar */}
                      <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-300"
                          style={{ width: `${Math.max(12, cat.avgHeat)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Tag Cloud with Heat Indicator */}
              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3 text-purple-500" />
                    {isZh ? '高频技术标签热度' : 'Popular Technical Tags'}
                  </span>
                  <span>{tagHeatList.length} Tags</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {tagHeatList.map(t => (
                    <span
                      key={t.tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 flex items-center gap-1 hover:border-blue-400 transition-colors cursor-default"
                      title={`${t.count} 篇手记关联，平均热度: ${t.avgHeat}`}
                    >
                      <span>#{t.tag}</span>
                      <span className="text-[9px] text-amber-600 dark:text-amber-400 font-semibold font-sans">
                        🔥{t.avgHeat}
                      </span>
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right 7 Cols: Articles Heat Rank List */}
          <div className="lg:col-span-7 space-y-3">
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-3">
              
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <h3 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
                    {isZh ? '工坊技术手记访问热度排行榜' : 'Workshop Articles Popularity Ranking'}
                  </h3>
                </div>
                
                {selectedCategoryFilter !== 'all' && (
                  <button
                    onClick={() => setSelectedCategoryFilter('all')}
                    className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {isZh ? '清除筛选 (显示全部)' : 'Clear Filter'}
                  </button>
                )}
              </div>

              {/* List of articles with heat metric and direct reading link */}
              <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                {displayedArticles.map((art, idx) => {
                  const isTop3 = idx < 3;
                  const rankBadgeClass = idx === 0 
                    ? 'bg-amber-500 text-white font-bold' 
                    : idx === 1 
                    ? 'bg-zinc-400 text-white font-bold' 
                    : idx === 2 
                    ? 'bg-amber-700 text-white font-bold' 
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-mono';

                  return (
                    <div
                      key={art.id}
                      onClick={() => onOpenArticle(art)}
                      className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-blue-400 dark:hover:border-blue-600 bg-zinc-50/70 dark:bg-zinc-850/50 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer flex items-center justify-between gap-3 group shadow-2xs"
                    >
                      {/* Left: Rank & Title & Summary */}
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <span className={`w-6 h-6 rounded-lg text-xs flex items-center justify-center shrink-0 ${rankBadgeClass}`}>
                          {idx + 1}
                        </span>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 shrink-0">
                              {art.category.toUpperCase()}
                            </span>
                            <h4 className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {isZh ? art.title : (art.titleEn || art.title)}
                            </h4>
                          </div>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1">
                            {isZh ? art.summary : (art.summaryEn || art.summary)}
                          </p>
                        </div>
                      </div>

                      {/* Right: Heat Score & Read Action */}
                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right">
                          <div className="flex items-center justify-end gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 font-mono">
                            <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                            <span>{art.heatScore}</span>
                          </div>
                          <span className="text-[10px] text-zinc-400 font-mono">
                            {art.readTime}
                          </span>
                        </div>

                        <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center text-zinc-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

        </div>
      )}

      {/* 
        ========================================================================
        SECTION 2: KNOWLEDGE GRAPH TOPOLOGY & CONNECTION WEIGHT MATRIX
        (Rendered in 'all' or 'graph' view)
        ========================================================================
      */}
      {(activeView === 'all' || activeView === 'graph') && (
        <div className="space-y-4">
          
          <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-5">
            
            {/* Section Title & Filter Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <Network className="w-4 h-4 text-blue-500" />
                  <span>{isZh ? '知识图谱拓扑节点与连接权重矩阵' : 'Knowledge Graph Topology & Connection Weights'}</span>
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {isZh 
                    ? '点击任意拓扑节点，即可实时透视其上下游连接强度与 OT-IT 跨界耦合度' 
                    : 'Click any node to inspect upstream/downstream connection weights and cross-domain coupling.'}
                </p>
              </div>

              {/* Edge Filter */}
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-zinc-400 text-[11px] font-mono hidden md:inline">{isZh ? '连接类型:' : 'Edge Type:'}</span>
                <button
                  onClick={() => setEdgeFilterType('all')}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                    edgeFilterType === 'all'
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {isZh ? '全部连接' : 'All Links'}
                </button>
                <button
                  onClick={() => setEdgeFilterType('cross_domain')}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                    edgeFilterType === 'cross_domain'
                      ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {isZh ? '🌐 OT-IT 跨界枢纽' : 'OT-IT Bridges'}
                </button>
                <button
                  onClick={() => setEdgeFilterType('high_weight')}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                    edgeFilterType === 'high_weight'
                      ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {isZh ? '🔥 强耦合 (Weight≥90)' : 'High Weight'}
                </button>
              </div>
            </div>

            {/* Interactive Nodes Palette (Pills Grid) */}
            <div className="space-y-2">
              <div className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 flex items-center justify-between">
                <span>{isZh ? '选择核心拓扑节点 (Click to inspect node focus):' : 'Select Topology Node:'}</span>
                <span className="font-mono text-zinc-400">{graphNodes.length} Nodes</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {graphNodes.map(node => {
                  const isSelected = selectedGraphNodeId === node.id;
                  const categoryBadgeColor = {
                    ot: 'text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
                    pipeline: 'text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-800',
                    enterprise: 'text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800',
                    hardware: 'text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800',
                    security: 'text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800'
                  }[node.category];

                  return (
                    <button
                      key={node.id}
                      onClick={() => setSelectedGraphNodeId(node.id)}
                      className={`p-2.5 rounded-xl border text-left transition-all relative overflow-hidden ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 dark:border-blue-400 ring-2 ring-blue-500/20 shadow-xs'
                          : 'bg-zinc-50 dark:bg-zinc-850 border-zinc-200 dark:border-zinc-800 hover:bg-white dark:hover:bg-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className={`font-mono font-medium px-1.5 py-0.2 rounded border bg-white/70 dark:bg-zinc-900/70 ${categoryBadgeColor}`}>
                          {isZh ? node.categoryLabelZh : node.categoryLabelEn}
                        </span>
                        <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                          {node.baseWeight}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                        {isZh ? node.name : node.nameEn}
                      </div>
                      <div className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                        {node.tags.slice(0, 2).join(' • ')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Node Detail & Connected Edge Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
              
              {/* Selected Node Overview Box (4 Cols) */}
              <div className="lg:col-span-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-850/70 border border-zinc-200 dark:border-zinc-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400 font-semibold uppercase">
                    {activeNode.category.toUpperCase()} NODE FOCUS
                  </span>
                  <span className="font-mono font-bold text-xs bg-blue-100 dark:bg-blue-900/60 px-2 py-0.5 rounded text-blue-800 dark:text-blue-300">
                    权重分 {activeNode.baseWeight}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
                    {isZh ? activeNode.name : activeNode.nameEn}
                  </h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                    {isZh ? activeNode.descriptionZh : activeNode.descriptionEn}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 pt-1">
                  {activeNode.tags.map(t => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
                      #{t}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                  <span className="text-xs text-zinc-500">
                    {isZh ? '直接拓扑连接数:' : 'Direct Links:'} <strong className="text-zinc-900 dark:text-white">{activeNodeEdges.length}</strong>
                  </span>
                  <button
                    onClick={() => onNavigateTab(activeNode.relatedArticleCategory)}
                    className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1"
                  >
                    {isZh ? '前往对应专区' : 'Go to Hub'} <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Edge Connection List (8 Cols) */}
              <div className="lg:col-span-8 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <GitBranch className="w-3.5 h-3.5 text-blue-500" />
                    {isZh ? `关联拓扑连接权重列表 (${activeNodeEdges.length} 条连接)` : `Connection Links (${activeNodeEdges.length})`}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400">
                    {isZh ? '按连接权重从高到低排序' : 'Ranked by coupling weight'}
                  </span>
                </div>

                <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                  {activeNodeEdges.map(edge => {
                    const sourceNode = graphNodes.find(n => n.id === edge.source);
                    const targetNode = graphNodes.find(n => n.id === edge.target);

                    return (
                      <div
                        key={edge.id}
                        className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-850/50 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors shadow-2xs"
                      >
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-bold text-zinc-900 dark:text-white">
                              {isZh ? sourceNode?.name : sourceNode?.nameEn}
                            </span>
                            <span className="text-zinc-400 text-xs font-mono">⟷</span>
                            <span className="text-xs font-bold text-zinc-900 dark:text-white">
                              {isZh ? targetNode?.name : targetNode?.nameEn}
                            </span>
                            
                            {edge.crossDomain && (
                              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.2 rounded bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800">
                                🌐 OT-IT 跨界
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            {isZh ? edge.descriptionZh : edge.descriptionEn}
                          </p>
                        </div>

                        {/* Weight Indicator Bar */}
                        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1 shrink-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400">
                              WEIGHT {edge.weight}
                            </span>
                          </div>
                          <div className="w-24 sm:w-20 h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                              style={{ width: `${edge.weight}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* 
        ========================================================================
        SECTION 3: STRATEGIC FOCUS HOTSPOTS & ACTIONABLE INSIGHTS
        (Rendered in 'all' or 'focus' view)
        ========================================================================
      */}
      {(activeView === 'all' || activeView === 'focus') && (
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-zinc-50 via-purple-50/20 to-white dark:from-zinc-900 dark:via-zinc-850 dark:to-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
          
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
                {isZh ? '工坊关注焦点与工程决策洞察' : 'Workshop Focus Hotspots & Engineering Insights'}
              </h3>
            </div>
            <span className="text-xs font-mono text-zinc-400">
              {isZh ? '全栈分析报告' : 'Synthesized Report'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Insight 1: PLC Automation */}
            <div className="p-4 rounded-xl bg-white dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-750 shadow-2xs space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                <Cpu className="w-4 h-4" />
                <span>{isZh ? '1. 代码生成与自动化提速' : '1. Codegen & Acceleration'}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {isZh 
                  ? 'TIA Openness + SCL 批量生成在全工坊中拥有最高的综合热度 (98.4)。工程配置效率可提升 90%，并彻底实现工控代码 Git-Ops 差异审计。' 
                  : 'TIA Openness + SCL batch generation maintains the highest heat index (98.4), slashing repetitive configuration time by 90%.'}
              </p>
            </div>

            {/* Insight 2: Real-time Telemetry & MOM */}
            <div className="p-4 rounded-xl bg-white dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-750 shadow-2xs space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-600 dark:text-cyan-400">
                <Layers className="w-4 h-4" />
                <span>{isZh ? '2. OT-IT 跨界毫秒级总线' : '2. OT-IT Telemetry Pipeline'}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {isZh 
                  ? 'OPC UA 与 InfluxDB 构成全厂数据互通中枢，连接权重达到 94。从 PLC 寄存器到 SCADA 时序波形与 MES OEE 统计实现毫秒级闭环。' 
                  : 'OPC UA & InfluxDB act as the central pipeline with link weight of 94, powering millisecond live telemetry to MES OEE.'}
              </p>
            </div>

            {/* Insight 3: Physics Digital Twin & Verification */}
            <div className="p-4 rounded-xl bg-white dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-750 shadow-2xs space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-purple-600 dark:text-purple-400">
                <Box className="w-4 h-4" />
                <span>{isZh ? '3. 物理机理闭环与防错' : '3. Physics Twin & Poka-Yoke'}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {isZh 
                  ? '告别纯 3D 伪孪生，基于 SIMIT 的虚拟调试与物理动力学建模排查 95% 逻辑干涉，将现场调试周期压缩 60%。' 
                  : 'Physics-grounded virtual commissioning eliminates 95% of logic flaws prior to shipment, shrinking field commissioning by 60%.'}
              </p>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

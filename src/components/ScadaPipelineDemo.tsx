import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, 
  Play, 
  Square, 
  AlertTriangle, 
  Flame, 
  Gauge, 
  Database, 
  Bell, 
  CheckCircle2, 
  Sliders, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Server, 
  FileText, 
  TrendingUp, 
  Layers, 
  ShieldAlert, 
  Cpu, 
  Zap,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import { Article, AlarmItem, ProductionOrder } from '../types';

interface ScadaPipelineDemoProps {
  articles: Article[];
  onOpenArticle: (article: Article) => void;
  onOpenNewArticle: () => void;
}

export const ScadaPipelineDemo: React.FC<ScadaPipelineDemoProps> = ({
  articles,
  onOpenArticle,
  onOpenNewArticle
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'demo' | 'articles' | 'architecture'>('demo');
  
  // Layer 1: PLC Simulation State
  const [motorRunning, setMotorRunning] = useState<boolean>(true);
  const [motorSetpointRPM, setMotorSetpointRPM] = useState<number>(1800);
  const [motorActualRPM, setMotorActualRPM] = useState<number>(1800);
  
  const [tankTempSetpoint, setTankTempSetpoint] = useState<number>(65.0);
  const [tankTempActual, setTankTempActual] = useState<number>(64.8);
  const [heaterEnabled, setHeaterEnabled] = useState<boolean>(true);

  const [tankLevel, setTankLevel] = useState<number>(72.0);
  const [pumpActive, setPumpActive] = useState<boolean>(true);

  const [cylinderCycles, setCylinderCycles] = useState<number>(2450);
  const [isEmergencyStop, setIsEmergencyStop] = useState<boolean>(false);
  const [isOverloadFault, setIsOverloadFault] = useState<boolean>(false);

  // Layer 2: SCADA Alarms & Telemetry
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [alarms, setAlarms] = useState<AlarmItem[]>([
    {
      id: 'alm-1',
      timestamp: '14:28:10',
      level: 'INFO',
      source: 'OPC_UA_GW_01',
      message: 'OPC UA Server connected: opc.tcp://192.168.1.10:4840',
      value: 'Online',
      threshold: 'Normal',
      acknowledged: true
    }
  ]);
  const [dataPoints, setDataPoints] = useState<{ time: string; rpm: number; temp: number }[]>([]);
  const [dbIngestRate, setDbIngestRate] = useState<number>(120);

  // Layer 3: MES Order & Metrics
  const [activeOrder, setActiveOrder] = useState<ProductionOrder>({
    id: 'ord-01',
    orderNumber: 'WO-2026-AUTO-088',
    productName: '新能源电驱动总成壳体',
    targetQuantity: 3000,
    completedQuantity: 2180,
    scrapQuantity: 18,
    status: 'In Production',
    startTime: '08:00',
    plannedEndTime: '18:00'
  });

  const [shiftEnergyKwh, setShiftEnergyKwh] = useState<number>(432.6);

  // Sound beep simulation using Web Audio API
  const playBeep = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {
      // ignore
    }
  };

  // High frequency simulation loop
  useEffect(() => {
    const timer = setInterval(() => {
      // 1. Motor RPM physics
      if (isEmergencyStop || isOverloadFault || !motorRunning) {
        setMotorActualRPM((prev) => Math.max(0, prev - 80));
      } else {
        setMotorActualRPM((prev) => {
          const noise = (Math.random() - 0.5) * 12;
          const diff = motorSetpointRPM - prev;
          return Number((prev + diff * 0.2 + noise).toFixed(1));
        });
      }

      // 2. Tank Temp physics
      setTankTempActual((prev) => {
        let delta = 0;
        if (heaterEnabled && !isEmergencyStop) {
          delta = (tankTempSetpoint - prev) * 0.08 + (Math.random() - 0.5) * 0.4;
        } else {
          delta = (25.0 - prev) * 0.02; // natural cooling
        }
        const val = Number((prev + delta).toFixed(1));
        
        // High temp alarm trigger
        if (val > 90 && !alarms.some(a => a.source === 'TANK_HEATER' && !a.acknowledged)) {
          triggerAlarm('CRITICAL', 'TANK_HEATER', '反应釜温度超过极限阈值 (>90℃)', val, 90);
        }
        return val;
      });

      // 3. Tank Level
      setTankLevel((prev) => {
        let next = prev + (pumpActive ? 0.3 : -0.3) + (Math.random() - 0.5) * 0.1;
        if (next > 95) next = 95;
        if (next < 15) next = 15;
        return Number(next.toFixed(1));
      });

      // 4. Cylinder & MES counter
      if (motorRunning && !isEmergencyStop && !isOverloadFault) {
        setCylinderCycles((c) => c + 1);
        if (Math.random() > 0.6) {
          setActiveOrder((ord) => {
            const isDefect = Math.random() < 0.015;
            return {
              ...ord,
              completedQuantity: ord.completedQuantity + 1,
              scrapQuantity: ord.scrapQuantity + (isDefect ? 1 : 0)
            };
          });
          setShiftEnergyKwh((e) => Number((e + 0.02).toFixed(2)));
        }
      }

      // 5. Append trend data points
      const nowStr = new Date().toTimeString().substring(3, 8);
      setDataPoints((pts) => {
        const nextPts = [...pts, { time: nowStr, rpm: motorActualRPM, temp: tankTempActual }];
        return nextPts.slice(-25); // keep latest 25 points
      });

      setDbIngestRate(115 + Math.floor(Math.random() * 20));

    }, 800);

    return () => clearInterval(timer);
  }, [motorRunning, motorSetpointRPM, heaterEnabled, tankTempSetpoint, isEmergencyStop, isOverloadFault, pumpActive, motorActualRPM, tankTempActual, soundEnabled]);

  const triggerAlarm = (level: 'CRITICAL' | 'WARNING' | 'INFO', source: string, message: string, value: any, threshold: any) => {
    const newAlarm: AlarmItem = {
      id: 'alm-' + Date.now(),
      timestamp: new Date().toTimeString().substring(0, 8),
      level,
      source,
      message,
      value,
      threshold,
      acknowledged: false
    };
    setAlarms((prev) => [newAlarm, ...prev].slice(0, 15));
    playBeep();
  };

  const handleAcknowledgeAllAlarms = () => {
    setAlarms((prev) => prev.map(a => ({ ...a, acknowledged: true })));
  };

  const handleEmergencyStopToggle = () => {
    if (!isEmergencyStop) {
      setIsEmergencyStop(true);
      triggerAlarm('CRITICAL', 'SAFETY_RELAY', '急停回路断开！主接触器强行分断 (E-STOP)', 'OPEN', 'CLOSED');
    } else {
      setIsEmergencyStop(false);
      triggerAlarm('INFO', 'SAFETY_RELAY', '急停已复位，系统允许重新启动', 'CLOSED', 'CLOSED');
    }
  };

  const handleOverloadFaultToggle = () => {
    if (!isOverloadFault) {
      setIsOverloadFault(true);
      triggerAlarm('WARNING', 'DRIVE_VFD_01', '变频器热继电器过载保护动作 (Overload)', '125%', '100%');
    } else {
      setIsOverloadFault(false);
      triggerAlarm('INFO', 'DRIVE_VFD_01', '变频器过载保护已清除', '100%', '100%');
    }
  };

  // OEE Calculations
  const availability = isEmergencyStop || isOverloadFault ? 45 : motorRunning ? 96.5 : 80.0;
  const performance = Number(Math.min(100, (motorActualRPM / 2000) * 100).toFixed(1));
  const totalProduced = activeOrder.completedQuantity;
  const scrap = activeOrder.scrapQuantity;
  const quality = Number((((totalProduced - scrap) / (totalProduced || 1)) * 100).toFixed(1));
  const overallOee = Number(((availability * performance * quality) / 10000).toFixed(1));

  const scadaArticles = articles.filter(a => a.category === 'scada');

  return (
    <div className="space-y-6">
      
      {/* Header Banner (Apple Style) */}
      <div className="rounded-3xl bg-gradient-to-b from-[#1c1c1e] to-[#121214] border border-white/10 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#30d158]/10 text-[#30d158] border border-[#30d158]/20">
              <Activity className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              SCADA 数据采集与三级联动工控 Demo
            </h1>
          </div>
          <p className="text-xs text-[#86868b] max-w-2xl leading-relaxed">
            从 PLC 逻辑控制仿真，到 SCADA 实时监控报警与时序数据库集成，最终透传至 MES 生产执行运营大屏
          </p>
        </div>

        {/* Sub-tab Navigation (Apple Segmented Bar) */}
        <div className="flex items-center gap-1 bg-[#161617] p-1 rounded-full border border-white/10 shrink-0">
          <button
            id="subtab-demo"
            onClick={() => setActiveSubTab('demo')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSubTab === 'demo'
                ? 'bg-[#2c2c2e] text-white shadow-sm border border-white/15'
                : 'text-[#86868b] hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-[#30d158]" />
            <span>三级联动实时 Demo</span>
          </button>

          <button
            id="subtab-scada-articles"
            onClick={() => setActiveSubTab('articles')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSubTab === 'articles'
                ? 'bg-[#2c2c2e] text-white shadow-sm border border-white/15'
                : 'text-[#86868b] hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>采集与库集成笔记 ({scadaArticles.length})</span>
          </button>

          <button
            id="subtab-scada-arch"
            onClick={() => setActiveSubTab('architecture')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSubTab === 'architecture'
                ? 'bg-[#2c2c2e] text-white shadow-sm border border-white/15'
                : 'text-[#86868b] hover:text-white'
            }`}
          >
            <Database className="w-3.5 h-3.5 text-[#2997ff]" />
            <span>时序与关系库方案设计</span>
          </button>
        </div>
      </div>

      {/* Subtab 1: Interactive 3-Tier Pipeline Demo */}
      {activeSubTab === 'demo' && (
        <div className="space-y-6">
          
          {/* Top Status Bar: Sound Toggle & Quick Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-[#161617] rounded-2xl border border-white/10 text-xs shadow-md">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#30d158] animate-pulse" />
                <span className="font-medium text-white font-mono">OPC-UA Engine: RUNNING</span>
              </div>
              <span className="text-[#86868b] hidden sm:inline font-mono">
                时序入库速率: <strong className="text-[#64d2ff]">{dbIngestRate} pts/sec</strong>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors ${
                  soundEnabled
                    ? 'bg-[#ff9f0a]/15 text-[#ff9f0a] border-[#ff9f0a]/30'
                    : 'bg-[#1c1c1e] text-[#86868b] border-white/10 hover:text-white'
                }`}
                title="开启/关闭报警蜂鸣提示音"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#ff9f0a]" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>报警声音 {soundEnabled ? '已开启' : '已静音'}</span>
              </button>

              <button
                onClick={handleAcknowledgeAllAlarms}
                className="px-3.5 py-1.5 rounded-full bg-[#1c1c1e] hover:bg-[#2c2c2e] text-[#d2d2d7] border border-white/10 transition-colors"
              >
                一键应答所有报警 (ACK)
              </button>
            </div>
          </div>

          {/* 3-Tier Architecture Dashboard Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* TIER 1: PLC Hardware Simulation */}
            <div className="rounded-2xl bg-[#161617] border border-white/10 p-6 space-y-4 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#1c1c1e] text-[#2997ff] border border-white/10 font-medium">
                      LEVEL 1
                    </span>
                    <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-[#2997ff]" />
                      PLC 仿真控制 (S7-1500)
                    </h3>
                  </div>
                  <span className={`text-[10px] font-mono font-medium px-2.5 py-0.5 rounded-full ${
                    isEmergencyStop ? 'bg-[#ff453a]/20 text-[#ff453a] border border-[#ff453a]/30' : 'bg-[#30d158]/20 text-[#30d158]'
                  }`}>
                    {isEmergencyStop ? 'E-STOP' : 'RUN'}
                  </span>
                </div>

                {/* Motor Controls */}
                <div className="space-y-3 pt-3">
                  <div className="p-4 rounded-xl bg-[#1c1c1e] border border-white/5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#f5f5f7]">1. 变频主驱动电机 (Motor)</span>
                      <span className="font-mono text-[#64d2ff] font-semibold">{motorActualRPM} RPM</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setMotorRunning(true)}
                        disabled={motorRunning || isEmergencyStop}
                        className="flex-1 py-1.5 rounded-full bg-[#30d158] hover:bg-[#34c759] disabled:opacity-30 text-black text-xs font-semibold flex items-center justify-center gap-1 transition-all"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>启动</span>
                      </button>
                      <button
                        onClick={() => setMotorRunning(false)}
                        disabled={!motorRunning}
                        className="flex-1 py-1.5 rounded-full bg-[#2c2c2e] hover:bg-[#3a3a3c] disabled:opacity-30 text-[#d2d2d7] text-xs font-medium flex items-center justify-center gap-1 transition-all"
                      >
                        <Square className="w-3 h-3 fill-current" />
                        <span>停机</span>
                      </button>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-[#86868b]">
                        <span>转速设定值 (Setpoint):</span>
                        <span className="font-mono text-[#d2d2d7]">{motorSetpointRPM} RPM</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="3000"
                        step="50"
                        value={motorSetpointRPM}
                        onChange={(e) => setMotorSetpointRPM(Number(e.target.value))}
                        className="w-full accent-[#2997ff]"
                      />
                    </div>
                  </div>

                  {/* Temperature PID Heater */}
                  <div className="p-4 rounded-xl bg-[#1c1c1e] border border-white/5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#f5f5f7]">2. 反应釜温控 PID (Heater)</span>
                      <span className="font-mono text-[#ff9f0a] font-semibold">{tankTempActual} ℃</span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[11px] text-[#86868b]">加热输出使能:</span>
                      <button
                        onClick={() => setHeaterEnabled(!heaterEnabled)}
                        className={`px-3 py-0.5 rounded-full text-[11px] font-medium transition-all ${
                          heaterEnabled ? 'bg-[#ff9f0a] text-black font-semibold' : 'bg-[#2c2c2e] text-[#86868b]'
                        }`}
                      >
                        {heaterEnabled ? 'ON (加热中)' : 'OFF (待机)'}
                      </button>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-[#86868b]">
                        <span>目标温度设定:</span>
                        <span className="font-mono text-[#d2d2d7]">{tankTempSetpoint} ℃</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="100"
                        step="1"
                        value={tankTempSetpoint}
                        onChange={(e) => setTankTempSetpoint(Number(e.target.value))}
                        className="w-full accent-[#ff9f0a]"
                      />
                    </div>
                  </div>

                  {/* Fault Injection Buttons */}
                  <div className="space-y-2 pt-1">
                    <div className="text-[11px] font-semibold text-[#86868b] uppercase tracking-wider">
                      现场工况 / 故障注入测试:
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        id="fault-estop-btn"
                        onClick={handleEmergencyStopToggle}
                        className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition-all ${
                          isEmergencyStop
                            ? 'bg-[#ff453a] text-white animate-pulse'
                            : 'bg-[#ff453a]/15 text-[#ff453a] hover:bg-[#ff453a]/25 border border-[#ff453a]/30'
                        }`}
                      >
                        {isEmergencyStop ? '🚨 急停已触发 (复位)' : '模拟急停 (E-Stop)'}
                      </button>

                      <button
                        id="fault-overload-btn"
                        onClick={handleOverloadFaultToggle}
                        className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition-all ${
                          isOverloadFault
                            ? 'bg-[#ff9f0a] text-black'
                            : 'bg-[#ff9f0a]/15 text-[#ff9f0a] hover:bg-[#ff9f0a]/25 border border-[#ff9f0a]/30'
                        }`}
                      >
                        {isOverloadFault ? '⚡ 过载故障中 (清除)' : '模拟变频器过载'}
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#121214] border border-white/10 text-[11px] text-[#86868b] flex items-center justify-between">
                <span>气缸往复周期计数:</span>
                <span className="font-mono text-[#2997ff] font-semibold">{cylinderCycles} 次</span>
              </div>
            </div>

            {/* TIER 2: SCADA Monitoring & Live Telemetry */}
            <div className="rounded-2xl bg-[#161617] border border-white/10 p-6 space-y-4 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#1c1c1e] text-[#30d158] border border-white/10 font-medium">
                      LEVEL 2
                    </span>
                    <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-[#30d158]" />
                      SCADA 采集与监控中心
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-[#86868b]">
                    OPC-UA / MQTT
                  </span>
                </div>

                {/* Real-time Oscilloscope Curve (SVG) */}
                <div className="space-y-2 pt-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#f5f5f7]">实时过程动态曲线 (Trend)</span>
                    <div className="flex items-center gap-3 text-[10px] font-mono">
                      <span className="text-[#64d2ff] flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#64d2ff] inline-block" /> 电机转速
                      </span>
                      <span className="text-[#ff9f0a] flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#ff9f0a] inline-block" /> 反应釜温度
                      </span>
                    </div>
                  </div>

                  {/* SVG Chart Box */}
                  <div className="h-32 bg-[#0e0e10] rounded-xl border border-white/10 relative overflow-hidden p-2">
                    <svg className="w-full h-full" viewBox="0 0 250 100" preserveAspectRatio="none">
                      {/* Grid lines */}
                      <line x1="0" y1="25" x2="250" y2="25" stroke="#2c2c2e" strokeDasharray="2" />
                      <line x1="0" y1="50" x2="250" y2="50" stroke="#2c2c2e" strokeDasharray="2" />
                      <line x1="0" y1="75" x2="250" y2="75" stroke="#2c2c2e" strokeDasharray="2" />

                      {/* Motor RPM Curve (cyan) */}
                      {dataPoints.length > 1 && (
                        <polyline
                          fill="none"
                          stroke="#64d2ff"
                          strokeWidth="2"
                          points={dataPoints
                            .map((d, i) => {
                              const x = (i / (dataPoints.length - 1)) * 250;
                              const y = 100 - (d.rpm / 3000) * 90 - 5;
                              return `${x},${y}`;
                            })
                            .join(' ')}
                        />
                      )}

                      {/* Temp Curve (amber) */}
                      {dataPoints.length > 1 && (
                        <polyline
                          fill="none"
                          stroke="#ff9f0a"
                          strokeWidth="2"
                          points={dataPoints
                            .map((d, i) => {
                              const x = (i / (dataPoints.length - 1)) * 250;
                              const y = 100 - (d.temp / 100) * 90 - 5;
                              return `${x},${y}`;
                            })
                            .join(' ')}
                        />
                      )}
                    </svg>
                  </div>
                </div>

                {/* Live Alarm Matrix Feed */}
                <div className="space-y-2 pt-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#f5f5f7] flex items-center gap-1">
                      <Bell className="w-3.5 h-3.5 text-[#ff9f0a]" />
                      实时四级报警监控流
                    </span>
                    <span className="text-[10px] text-[#86868b] font-mono">
                      {alarms.filter(a => !a.acknowledged).length} 待确认
                    </span>
                  </div>

                  <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                    {alarms.map((alm) => (
                      <div
                        key={alm.id}
                        className={`p-2.5 rounded-xl text-xs border flex items-start justify-between gap-2 ${
                          alm.level === 'CRITICAL'
                            ? 'bg-[#ff453a]/15 border-[#ff453a]/30 text-[#ffb4ad]'
                            : alm.level === 'WARNING'
                            ? 'bg-[#ff9f0a]/15 border-[#ff9f0a]/30 text-[#ffd188]'
                            : 'bg-[#1c1c1e] border-white/5 text-[#d2d2d7]'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5 text-[10px] font-mono">
                            <span className="font-bold">{alm.level}</span>
                            <span>•</span>
                            <span className="text-[#86868b]">{alm.timestamp}</span>
                            <span>•</span>
                            <span className="text-[#86868b]">{alm.source}</span>
                          </div>
                          <p className="text-[11px] leading-tight font-medium">
                            {alm.message}
                          </p>
                        </div>

                        {!alm.acknowledged && (
                          <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#ff453a] text-white font-bold shrink-0 animate-pulse">
                            UNACK
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* OPC UA Node Quick Explorer */}
              <div className="p-3 rounded-xl bg-[#121214] border border-white/10 text-[10px] font-mono text-[#86868b] space-y-1">
                <div className="flex justify-between">
                  <span>ns=2;s=Line1.Motor.SpeedRPM</span>
                  <span className="text-[#64d2ff] font-semibold">{motorActualRPM} (Good)</span>
                </div>
                <div className="flex justify-between">
                  <span>ns=2;s=Line1.Tank.Temperature</span>
                  <span className="text-[#ff9f0a] font-semibold">{tankTempActual} ℃ (Good)</span>
                </div>
              </div>
            </div>

            {/* TIER 3: MES Operations & OEE Dashboard */}
            <div className="rounded-2xl bg-[#161617] border border-white/10 p-6 space-y-4 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#1c1c1e] text-[#bf5af2] border border-white/10 font-medium">
                      LEVEL 3
                    </span>
                    <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
                      <Server className="w-4 h-4 text-[#bf5af2]" />
                      MES 运营大屏
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-[#86868b]">
                    OEE 实时计算
                  </span>
                </div>

                {/* OEE Score Big Widget */}
                <div className="pt-3 space-y-3">
                  <div className="p-4 rounded-2xl bg-gradient-to-b from-[#241a2e] to-[#161617] border border-[#bf5af2]/30 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] text-[#86868b] font-medium uppercase tracking-wider">
                        产线综合设备效率 (OEE)
                      </div>
                      <div className="text-3xl font-bold text-white font-mono mt-0.5">
                        {overallOee}%
                      </div>
                    </div>
                    <div className="text-right text-[10px] text-[#86868b] space-y-0.5 font-mono">
                      <div>可用率 (A): <strong className="text-[#f5f5f7]">{availability}%</strong></div>
                      <div>表现指数 (P): <strong className="text-[#f5f5f7]">{performance}%</strong></div>
                      <div>质量指数 (Q): <strong className="text-[#f5f5f7]">{quality}%</strong></div>
                    </div>
                  </div>

                  {/* Production Order Card */}
                  <div className="p-4 rounded-xl bg-[#1c1c1e] border border-white/5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#f5f5f7]">当前执行工单 (Active Order)</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#bf5af2]/20 text-[#da8fff] font-mono font-medium">
                        {activeOrder.orderNumber}
                      </span>
                    </div>

                    <div className="text-xs text-[#d2d2d7] font-medium">
                      {activeOrder.productName}
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-[#86868b] font-mono">
                        <span>完成进度 ({activeOrder.completedQuantity}/{activeOrder.targetQuantity})</span>
                        <span>{((activeOrder.completedQuantity / activeOrder.targetQuantity) * 100).toFixed(1)}%</span>
                      </div>
                      <div className="w-full h-2 bg-[#121214] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#bf5af2] to-[#2997ff] transition-all duration-300"
                          style={{ width: `${Math.min(100, (activeOrder.completedQuantity / activeOrder.targetQuantity) * 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-mono text-[#86868b]">
                      <div>报废数: <strong className="text-[#ff453a]">{activeOrder.scrapQuantity} pcs</strong></div>
                      <div>良品率: <strong className="text-[#30d158]">{quality}%</strong></div>
                    </div>
                  </div>

                  {/* Shift Stats */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-3 rounded-xl bg-[#1c1c1e] border border-white/5">
                      <div className="text-[10px] text-[#86868b]">当班能耗</div>
                      <div className="font-mono text-sm font-semibold text-white">{shiftEnergyKwh} kWh</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#1c1c1e] border border-white/5">
                      <div className="text-[10px] text-[#86868b]">平均生产节拍</div>
                      <div className="font-mono text-sm font-semibold text-white">4.8 s/件</div>
                    </div>
                  </div>

                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#bf5af2]/10 border border-[#bf5af2]/20 text-[11px] text-[#da8fff] flex items-center justify-between">
                <span>MES 数据透传状态:</span>
                <span className="font-mono text-[#30d158] font-medium">100% 同步中</span>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Subtab 2: Articles & Documentation */}
      {activeSubTab === 'articles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {scadaArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => onOpenArticle(art)}
              className="group p-6 rounded-2xl bg-[#161617] border border-white/10 hover:border-[#30d158]/50 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#2c2c2e] text-[#30d158] border border-white/10 font-medium">
                    SCADA & 数据采集
                  </span>
                  <span className="text-xs text-[#86868b]">{art.date} • {art.readTime}</span>
                </div>

                <h3 className="text-base font-semibold text-white group-hover:text-[#30d158] transition-colors">
                  {art.title}
                </h3>

                <p className="text-xs text-[#a1a1a6] leading-relaxed line-clamp-3">
                  {art.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {art.tags.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#1c1c1e] text-[#86868b]">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/10 text-xs">
                <span className="text-[#86868b] font-mono">作者: {art.author}</span>
                <span className="text-[#30d158] font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>阅读全文</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Subtab 3: Architecture & DB Integration Design */}
      {activeSubTab === 'architecture' && (
        <div className="space-y-6">
          
          <div className="p-6 rounded-3xl bg-[#161617] border border-white/10 space-y-5 shadow-2xl">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#2997ff]/10 text-[#2997ff]">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white tracking-tight">
                工业时序数据库 (InfluxDB / TDengine) 与业务关系库 (PostgreSQL) 双轨集成架构
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* InfluxDB Time-series Schema */}
              <div className="p-5 rounded-2xl bg-[#0e0e10] border border-white/10 space-y-3 shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#64d2ff] font-mono">
                    时序引擎: InfluxDB / TDengine
                  </span>
                  <span className="text-[10px] text-[#86868b]">高频毫秒级过程量</span>
                </div>

                <p className="text-xs text-[#a1a1a6] leading-relaxed">
                  用于存储采样频率在 10ms~1000ms 的传感器过程数据（电流、转速、温度、振动），利用列式压缩降低 90% 存储成本。
                </p>

                <pre className="p-4 rounded-xl bg-[#161617] text-[#64d2ff] font-mono text-[11px] overflow-x-auto leading-relaxed border border-white/10">
{`// InfluxDB Line Protocol 格式示例
telemetry_line1,plant=SZ01,line=LineA,device=Motor01 \\
  rpm=1800.5,temp=64.8,vibration_x=0.042 \\
  1716024800000000000`}
                </pre>
              </div>

              {/* PostgreSQL Relational Schema */}
              <div className="p-5 rounded-2xl bg-[#0e0e10] border border-white/10 space-y-3 shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#da8fff] font-mono">
                    业务引擎: PostgreSQL / MySQL
                  </span>
                  <span className="text-[10px] text-[#86868b]">结构化订单与报警</span>
                </div>

                <p className="text-xs text-[#a1a1a6] leading-relaxed">
                  用于存储生产工单、物料 BOM、设备台账信息、四级报警事件记录与人工处理记录（ACK）。
                </p>

                <pre className="p-4 rounded-xl bg-[#161617] text-[#da8fff] font-mono text-[11px] overflow-x-auto leading-relaxed border border-white/10">
{`CREATE TABLE mes_alarms (
  id UUID PRIMARY KEY,
  level VARCHAR(16) NOT NULL,
  source_tag VARCHAR(64) NOT NULL,
  alarm_message TEXT,
  trigger_time TIMESTAMPTZ,
  ack_user VARCHAR(32),
  ack_time TIMESTAMPTZ
);`}
                </pre>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

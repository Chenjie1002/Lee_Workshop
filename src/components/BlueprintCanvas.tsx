import React, { useRef, useEffect, useState } from 'react';
import { Sparkles, Layers, Cpu, Cloud, Radio, RefreshCw, Zap, Eye } from 'lucide-react';
import { AppLanguage } from '../types';

interface BlueprintCanvasProps {
  lang: AppLanguage;
  onExploreTopic?: (topic: string) => void;
}

interface NodePoint {
  id: string;
  x: number;
  y: number;
  radius: number;
  labelZh: string;
  labelEn: string;
  category: 'physical' | 'edge' | 'bus' | 'cloud' | 'ai';
  color: string;
  subTextZh: string;
  subTextEn: string;
  iconName: string;
}

export const BlueprintCanvas: React.FC<BlueprintCanvasProps> = ({ lang, onExploreTopic }) => {
  const isZh = lang === 'zh';
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [hoveredNode, setHoveredNode] = useState<NodePoint | null>(null);
  const [activePreset, setActivePreset] = useState<'flow' | 'topology'>('flow');

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight || 360);

    const handleResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight || 360;
    };

    window.addEventListener('resize', handleResize);

    // Nodes defining the Industrial Cyber-Physical AI continuum
    const nodes: NodePoint[] = [
      {
        id: 'n_sensor',
        x: 0.14,
        y: 0.72,
        radius: 18,
        labelZh: '物理传感器 / 机构',
        labelEn: 'Sensors & Actuators',
        category: 'physical',
        color: '#f59e0b',
        subTextZh: '热电偶/振动/光电编码器',
        subTextEn: 'Thermocouple / Encoders',
        iconName: 'Radio'
      },
      {
        id: 'n_edge_mcu',
        x: 0.32,
        y: 0.35,
        radius: 24,
        labelZh: 'STM32 边缘 TinyML',
        labelEn: 'STM32 Edge TinyML',
        category: 'edge',
        color: '#06b6d4',
        subTextZh: 'Cube.AI / 振动异常毫秒级推理',
        subTextEn: 'Cube.AI / Anomaly Detect',
        iconName: 'Cpu'
      },
      {
        id: 'n_plc',
        x: 0.48,
        y: 0.72,
        radius: 22,
        labelZh: '现场控制 (PLC SCL)',
        labelEn: 'PLC Deterministic Control',
        category: 'physical',
        color: '#3b82f6',
        subTextZh: 'PROFINET / 2ms 确定性周期',
        subTextEn: 'PROFINET / 2ms Cycle',
        iconName: 'Layers'
      },
      {
        id: 'n_bus_opcua',
        x: 0.65,
        y: 0.38,
        radius: 20,
        labelZh: '统一数据主干 (OPC UA)',
        labelEn: 'OPC UA Data Bus',
        category: 'bus',
        color: '#8b5cf6',
        subTextZh: '时序数采 / InfluxDB 归档',
        subTextEn: 'High-Throughput Telemetry',
        iconName: 'Zap'
      },
      {
        id: 'n_cloud_ai',
        x: 0.86,
        y: 0.65,
        radius: 26,
        labelZh: '云端 Agent & 大模型',
        labelEn: 'Cloud Agent & LLM',
        category: 'ai',
        color: '#ec4899',
        subTextZh: '图纸问答 / 生产多维智能决策',
        subTextEn: 'RAG / Multimodal Decision',
        iconName: 'Sparkles'
      }
    ];

    const connections = [
      { from: 'n_sensor', to: 'n_edge_mcu', label: '2500V 隔离 / SPI' },
      { from: 'n_edge_mcu', to: 'n_plc', label: 'Modbus / 异常中断' },
      { from: 'n_plc', to: 'n_bus_opcua', label: 'PROFINET / TSN' },
      { from: 'n_edge_mcu', to: 'n_bus_opcua', label: 'MQTT Telemetry' },
      { from: 'n_bus_opcua', to: 'n_cloud_ai', label: 'IEC 62443 DMZ / REST' }
    ];

    // Particle flow animation
    const particles: {
      fromIndex: number;
      toIndex: number;
      progress: number;
      speed: number;
      color: string;
      size: number;
    }[] = [];

    for (let i = 0; i < 18; i++) {
      const connIdx = Math.floor(Math.random() * connections.length);
      const conn = connections[connIdx];
      const fromIdx = nodes.findIndex((n) => n.id === conn.from);
      const toIdx = nodes.findIndex((n) => n.id === conn.to);
      particles.push({
        fromIndex: fromIdx,
        toIndex: toIdx,
        progress: Math.random(),
        speed: 0.003 + Math.random() * 0.005,
        color: nodes[fromIdx].color,
        size: 2.5 + Math.random() * 2
      });
    }

    let tick = 0;

    const render = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      const isDarkMode = document.documentElement.classList.contains('dark');

      // 1. Draw Blueprint Graph Grid Background
      ctx.save();
      ctx.strokeStyle = isDarkMode ? 'rgba(59, 130, 246, 0.07)' : 'rgba(37, 99, 235, 0.08)';
      ctx.lineWidth = 1;
      const gridSize = 24;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Isometric cross markers for anime-blueprint aesthetic
      ctx.fillStyle = isDarkMode ? 'rgba(96, 165, 250, 0.25)' : 'rgba(37, 99, 235, 0.2)';
      for (let x = gridSize * 2; x < width; x += gridSize * 4) {
        for (let y = gridSize * 2; y < height; y += gridSize * 4) {
          ctx.fillRect(x - 2, y, 5, 1);
          ctx.fillRect(x, y - 2, 1, 5);
        }
      }
      ctx.restore();

      // 2. Draw Connection Lines (Blueprint Sketch Style)
      connections.forEach((conn) => {
        const fromNode = nodes.find((n) => n.id === conn.from);
        const toNode = nodes.find((n) => n.id === conn.to);
        if (!fromNode || !toNode) return;

        const x1 = fromNode.x * width;
        const y1 = fromNode.y * height;
        const x2 = toNode.x * width;
        const y2 = toNode.y * height;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x1, y1);

        // Subtle curve
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2 - 15;
        ctx.quadraticCurveTo(midX, midY, x2, y2);

        ctx.strokeStyle = isDarkMode ? 'rgba(148, 163, 184, 0.25)' : 'rgba(100, 116, 139, 0.3)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.restore();

        // Line annotation
        ctx.save();
        ctx.font = '9px monospace';
        ctx.fillStyle = isDarkMode ? 'rgba(148, 163, 184, 0.6)' : 'rgba(71, 85, 105, 0.7)';
        ctx.textAlign = 'center';
        ctx.fillText(conn.label, midX, midY - 6);
        ctx.restore();
      });

      // 3. Draw Flowing Particles (Data Pulses)
      particles.forEach((p) => {
        p.progress += p.speed;
        if (p.progress > 1) {
          p.progress = 0;
        }

        const from = nodes[p.fromIndex];
        const to = nodes[p.toIndex];
        if (!from || !to) return;

        const x1 = from.x * width;
        const y1 = from.y * height;
        const x2 = to.x * width;
        const y2 = to.y * height;
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2 - 15;

        // Quadratic interpolation
        const t = p.progress;
        const curX = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
        const curY = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2;

        ctx.save();
        ctx.beginPath();
        ctx.arc(curX, curY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      });

      // 4. Draw Nodes (Circuit Blueprint Aesthetic)
      nodes.forEach((n) => {
        const nx = n.x * width;
        const ny = n.y * height;
        const isHover = hoveredNode?.id === n.id;
        const pulse = Math.sin(tick * 0.04 + n.x * 10) * 3;

        // Outer glow on hover
        ctx.save();
        if (isHover) {
          ctx.beginPath();
          ctx.arc(nx, ny, n.radius + 10 + pulse, 0, Math.PI * 2);
          ctx.fillStyle = isDarkMode ? 'rgba(59, 130, 246, 0.15)' : 'rgba(59, 130, 246, 0.12)';
          ctx.fill();
        }

        // Radar orbit ring
        ctx.beginPath();
        ctx.arc(nx, ny, n.radius + 4 + pulse * 0.5, 0, Math.PI * 2);
        ctx.strokeStyle = n.color;
        ctx.lineWidth = isHover ? 2 : 1;
        ctx.setLineDash(isHover ? [] : [2, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Main Node Circle
        ctx.beginPath();
        ctx.arc(nx, ny, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDarkMode ? '#18181b' : '#ffffff';
        ctx.fill();
        ctx.strokeStyle = n.color;
        ctx.lineWidth = isHover ? 2.5 : 1.8;
        ctx.stroke();

        // Inner Core
        ctx.beginPath();
        ctx.arc(nx, ny, 6, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();

        // Anime Blueprint Decorative Corner Marks
        const d = n.radius + 7;
        ctx.strokeStyle = n.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        // Top-left
        ctx.moveTo(nx - d, ny - d + 4);
        ctx.lineTo(nx - d, ny - d);
        ctx.lineTo(nx - d + 4, ny - d);
        // Bottom-right
        ctx.moveTo(nx + d, ny + d - 4);
        ctx.lineTo(nx + d, ny + d);
        ctx.lineTo(nx + d - 4, ny + d);
        ctx.stroke();

        // Node Title Text
        ctx.font = isHover ? 'bold 11px sans-serif' : '10px sans-serif';
        ctx.fillStyle = isDarkMode ? '#f4f4f5' : '#09090b';
        ctx.textAlign = 'center';
        ctx.fillText(isZh ? n.labelZh : n.labelEn, nx, ny + n.radius + 14);

        // Subtext description
        ctx.font = '9px monospace';
        ctx.fillStyle = isDarkMode ? '#a1a1aa' : '#71717a';
        ctx.fillText(isZh ? n.subTextZh : n.subTextEn, nx, ny + n.radius + 25);

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Mouse movement hit detection
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const found = nodes.find((n) => {
        const nx = n.x * width;
        const ny = n.y * height;
        const dist = Math.hypot(mouseX - nx, mouseY - ny);
        return dist <= n.radius + 8;
      });

      setHoveredNode(found || null);
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [lang]);

  return (
    <div 
      ref={containerRef}
      id="blueprint-sketch-container"
      className="relative w-full h-[340px] sm:h-[380px] rounded-3xl bg-zinc-900/5 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-blue-900/40 overflow-hidden shadow-inner flex flex-col justify-between"
    >
      {/* Top Overlay Badge & Switcher */}
      <div className="relative z-10 flex items-center justify-between p-3.5 sm:p-4 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-zinc-950/80 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 text-[11px] font-mono text-zinc-800 dark:text-zinc-200 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="font-semibold">{isZh ? '未来工业智能生产构想蓝图' : 'Cyber-Physical AI Blueprint'}</span>
          </div>
          <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 hidden sm:inline">
            // Canvas Interactive Line-art
          </span>
        </div>

        <div className="flex items-center gap-1.5 pointer-events-auto">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50/80 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 border border-blue-200/80 dark:border-blue-800 font-semibold">
            {isZh ? '鼠标悬停探查节点' : 'Hover Node to Inspect'}
          </span>
        </div>
      </div>

      {/* Main Canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full cursor-crosshair"
      />

      {/* Bottom Floating Info / Node Detail Peek */}
      <div className="relative z-10 p-3 sm:p-4 pointer-events-none">
        {hoveredNode ? (
          <div className="pointer-events-auto animate-fadeIn p-2.5 sm:p-3 rounded-2xl bg-white/95 dark:bg-zinc-950/90 backdrop-blur-md border border-zinc-300 dark:border-zinc-700 shadow-xl flex items-center justify-between text-left gap-3 max-w-lg mx-auto">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 dark:text-zinc-100">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: hoveredNode.color }} />
                <span>{isZh ? hoveredNode.labelZh : hoveredNode.labelEn}</span>
                <span className="text-[10px] font-mono font-normal px-1.5 py-0.2 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                  {hoveredNode.category.toUpperCase()}
                </span>
              </div>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                {isZh ? hoveredNode.subTextZh : hoveredNode.subTextEn}
              </p>
            </div>
            {onExploreTopic && (
              <button
                type="button"
                onClick={() => onExploreTopic(hoveredNode.id)}
                className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                {isZh ? '了解方案' : 'Explore'}
              </button>
            )}
          </div>
        ) : (
          <div className="text-center text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
            {isZh ? '✦ 物理层 ➔ STM32 边缘推理 ➔ PLC 确定性控制 ➔ OPC UA 互联 ➔ 云端 AI 闭环' : '✦ Physical Layer ➔ Edge TinyML ➔ PLC Control ➔ OPC UA ➔ Cloud AI'}
          </div>
        )}
      </div>
    </div>
  );
};

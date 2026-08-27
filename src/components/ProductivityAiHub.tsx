import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  BarChart, 
  Sparkles, 
  Copy, 
  Check, 
  Code2, 
  ExternalLink, 
  Eye, 
  ArrowRight, 
  Zap, 
  Layers, 
  TrendingUp, 
  FileText 
} from 'lucide-react';
import { AppLanguage, Article } from '../types';

interface ProductivityAiHubProps {
  lang: AppLanguage;
  articles: Article[];
  onOpenArticle: (article: Article) => void;
}

export const ProductivityAiHub: React.FC<ProductivityAiHubProps> = ({
  lang,
  articles,
  onOpenArticle
}) => {
  const isZh = lang === 'zh';
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);
  const [activeDemoTab, setActiveDemoTab] = useState<'excel_html' | 'echarts'>('excel_html');

  const relevantArticles = articles.filter(a => a.category === 'productivity_ai');

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPrompt(id);
    setTimeout(() => setCopiedPrompt(null), 2000);
  };

  const excelPrompt = `你是一名资深前端与数据可视化专家。请将我提供的以下 Markdown 表格数据，生成一个单文件 HTML 网页。
要求：
1. 采用现代极简扁平化 UI 设计（使用 Tailwind CSS CDN 或内联现代 CSS 变量）。
2. 支持浅色与深色自适应主题，页面顶部提供实时关键词过滤搜索框。
3. 状态列（如“运行正常”、“预警待检”、“停机维护”）使用红/黄/绿不同色彩的优雅圆角 Badge 展现。
4. 在移动端屏幕下自动折叠为卡片瀑布流，排版清晰美观。
5. 包含一键导出与数据摘要（如“总计设备数”、“正常运行率”）。`;

  const echartsPrompt = `请使用 Apache Echarts (通过 CDN 引入) 编写一个独立的响应式 HTML 数据看板。
数据场景：【产线良品率与设备综合效率 (OEE) 监控】
要求：
1. 顶部提供 3 个高亮 KPI 卡片：今日产出总量 (件)、综合良品率 (%)、设备 OEE (%)。
2. 主区域左侧：绘制近 30 天良品率趋势平滑折线图，带渐变面积填充与数据缩放 (dataZoom)。
3. 主区域右侧：绘制设备报警类型分布的南丁格尔环形玫瑰图。
4. 配色风格：深色暗黑科技风（背景 #09090b，图表强调色为电光蓝 #3b82f6 与荧光绿 #10b981）。
5. 保证单文件即可在本地浏览器直接双击打开运行。`;

  return (
    <div id="productivity-ai-hub" className="space-y-8 animate-fadeIn text-zinc-900 dark:text-zinc-100">
      
      {/* Hero Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-linear-to-br from-blue-50/80 via-white to-amber-50/40 dark:from-blue-950/30 dark:via-zinc-900 dark:to-amber-950/20 border border-blue-100 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-mono font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isZh ? '日常办公 & 效率工具 AI 提效指南' : 'Office & Daily Productivity AI Hacks'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          {isZh 
            ? '告别枯燥 Excel：用 AI 一键生成交互式 HTML 网页与 Echarts 动态大屏' 
            : 'Turn Boring Spreadsheets into Interactive Web Reports & Echarts Dashboards'}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
          {isZh
            ? '日常工作与工程管理中，我们经常需要汇报设备台账、缺陷统计或周度进度。通过精心设计的提示词与前端模板，几秒钟内即可将普通数据表格升级为高颜值、自适应、带搜索过滤的现代化 Web 报告。'
            : 'Pragmatic recipes to convert standard Excel/Markdown tables into responsive HTML views and executive-grade Echarts visuals in seconds.'}
        </p>
      </div>

      {/* Interactive Playbook & Prompts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Playbook 1: Excel to Responsive HTML */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    {isZh ? '玩法一：Excel ➔ 交互式响应式 HTML 报表' : 'Recipe 1: Excel to Responsive HTML Reports'}
                  </h3>
                  <span className="text-xs text-zinc-400 font-mono">
                    {isZh ? '自带关键字检索 · 移动端卡片流 · 状态高亮 Badge' : 'Instant Search · Mobile Adaptive · Status Badges'}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {isZh 
                ? '直接复制 Excel 区域，粘贴至 AI 助手并附带下方结构化提示词，几秒钟即可获取一个单文件 HTML。双击即可在浏览器预览，或嵌入企业微信群与内网汇报。' 
                : 'Copy any spreadsheet range into an LLM with this structured prompt to generate a self-contained HTML page with search filtering.'}
            </p>

            <div className="relative p-3.5 rounded-2xl bg-zinc-900 text-zinc-200 font-mono text-xs overflow-hidden border border-zinc-800">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800 text-[11px] text-zinc-400">
                <span>Prompt Template</span>
                <button
                  type="button"
                  onClick={() => handleCopy(excelPrompt, 'excel')}
                  className="flex items-center gap-1 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedPrompt === 'excel' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPrompt === 'excel' ? (isZh ? '已复制！' : 'Copied!') : (isZh ? '复制提示词' : 'Copy')}</span>
                </button>
              </div>
              <pre className="pt-2 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-zinc-300">
                {excelPrompt}
              </pre>
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800">
            {relevantArticles[0] && (
              <button
                type="button"
                onClick={() => onOpenArticle(relevantArticles[0])}
                className="w-full py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>{isZh ? '阅读完整落地指南与代码示例' : 'Read Full Implementation Guide'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Playbook 2: Echarts Visual Dashboard */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                  <BarChart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    {isZh ? '玩法二：业务数据 ➔ Apache Echarts 科技感看板' : 'Recipe 2: Data to Modern Echarts Dashboards'}
                  </h3>
                  <span className="text-xs text-zinc-400 font-mono">
                    {isZh ? '平滑趋势面积图 · 玫瑰故障分布 · 零依赖 CDN 运行' : 'Smooth Area Trends · Donut Distribution · Zero-Build'}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {isZh 
                ? '将日常良品率、温湿度或巡检数据升级为酷炫图表。Echarts 天然支持动画渲染、区域缩放与数据交互，是技术汇报与大屏展示的终极利器。' 
                : 'Elevate weekly yield numbers and inspection metrics with interactive Apache Echarts charts featuring smooth area gradients and live tooltips.'}
            </p>

            <div className="relative p-3.5 rounded-2xl bg-zinc-900 text-zinc-200 font-mono text-xs overflow-hidden border border-zinc-800">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800 text-[11px] text-zinc-400">
                <span>Prompt Template</span>
                <button
                  type="button"
                  onClick={() => handleCopy(echartsPrompt, 'echarts')}
                  className="flex items-center gap-1 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedPrompt === 'echarts' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPrompt === 'echarts' ? (isZh ? '已复制！' : 'Copied!') : (isZh ? '复制提示词' : 'Copy')}</span>
                </button>
              </div>
              <pre className="pt-2 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-zinc-300">
                {echartsPrompt}
              </pre>
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800">
            {relevantArticles[1] && (
              <button
                type="button"
                onClick={() => onOpenArticle(relevantArticles[1])}
                className="w-full py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>{isZh ? '阅读完整落地指南与代码示例' : 'Read Full Implementation Guide'}</span>
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Live Interactive Preview Box: Sample Output Rendering */}
      <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              {isZh ? '效果直观预览：AI 生成的轻量交互看板样本' : 'Live Interactive Sample Generated by AI'}
            </h3>
          </div>
          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs">
            <button
              type="button"
              onClick={() => setActiveDemoTab('excel_html')}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                activeDemoTab === 'excel_html'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {isZh ? 'HTML 响应式表格' : 'HTML Report'}
            </button>
            <button
              type="button"
              onClick={() => setActiveDemoTab('echarts')}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                activeDemoTab === 'echarts'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {isZh ? '动态 KPI 看板' : 'KPI Dashboard'}
            </button>
          </div>
        </div>

        {activeDemoTab === 'excel_html' ? (
          <div className="bg-white dark:bg-zinc-950 p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-800">
              <div className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                {isZh ? '关键生产单元维保清单 (自动生成)' : 'Key Equipment Maintenance Roster (Auto-rendered)'}
              </div>
              <div className="text-[11px] font-mono text-zinc-400">
                Status: 4 Units Monitored · 100% Operational
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { name: 'EQ-ROBOT-01 (焊装六轴机械臂)', status: '运行中', statusColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300', oee: '98.5%', resp: '李工' },
                { name: 'EQ-PRESS-04 (伺服冲压机)', status: '健康预警', statusColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300', oee: '89.2%', resp: '张工' },
                { name: 'EQ-PLC-S7-1500 (主控机架)', status: '运行中', statusColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300', oee: '99.9%', resp: '王工' },
                { name: 'EQ-STM32-NODE (振动监测盒)', status: '边缘推理中', statusColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300', oee: '97.4%', resp: 'Lee' }
              ].map((item, i) => (
                <div key={i} className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 space-y-2">
                  <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">{item.name}</div>
                  <div className="flex items-center justify-between text-xs">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${item.statusColor}`}>
                      {item.status}
                    </span>
                    <span className="font-mono text-zinc-600 dark:text-zinc-400 font-bold">{item.oee}</span>
                  </div>
                  <div className="text-[10px] text-zinc-400 border-t border-zinc-200/50 dark:border-zinc-800/80 pt-1">
                    {isZh ? '责任工程师：' : 'Owner: '}{item.resp}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-800 text-white space-y-4">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="text-[11px] text-zinc-400">{isZh ? '今日总产出' : 'Total Output'}</div>
                <div className="text-xl font-extrabold text-blue-400 font-mono mt-0.5">14,820 <span className="text-xs">pcs</span></div>
              </div>
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="text-[11px] text-zinc-400">{isZh ? '综合一次良品率' : 'Yield Rate'}</div>
                <div className="text-xl font-extrabold text-emerald-400 font-mono mt-0.5">99.42%</div>
              </div>
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="text-[11px] text-zinc-400">{isZh ? '产线综合 OEE' : 'Line OEE'}</div>
                <div className="text-xl font-extrabold text-amber-400 font-mono mt-0.5">94.8%</div>
              </div>
            </div>

            <div className="h-28 rounded-xl bg-zinc-900/80 border border-zinc-800/80 flex items-center justify-center text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-400 animate-pulse" />
                <span>{isZh ? '✦ Echarts 30 天连续生产趋势平滑波形模拟运行中...' : '✦ Echarts 30-Day Production Trend Rendering...'}</span>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

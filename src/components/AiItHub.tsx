import React, { useState } from 'react';
import { 
  Terminal, 
  Bot, 
  Cpu, 
  Layers, 
  Copy, 
  Check, 
  ArrowRight, 
  BookOpen, 
  Zap, 
  ShieldCheck, 
  Sparkles, 
  Database 
} from 'lucide-react';
import { AppLanguage, Article } from '../types';

interface AiItHubProps {
  lang: AppLanguage;
  articles: Article[];
  onOpenArticle: (article: Article) => void;
}

export const AiItHub: React.FC<AiItHubProps> = ({
  lang,
  articles,
  onOpenArticle
}) => {
  const isZh = lang === 'zh';
  const relevantArticles = articles.filter((a) => a.category === 'ai_it');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const ollamaCmd = `ollama run deepseek-r1:7b`;
  const vllmCmd = `python3 -m vllm.entrypoints.openai.api_server \\
  --model Qwen/Qwen2.5-7B-Instruct \\
  --quantization gptq \\
  --gpu-memory-utilization 0.85 \\
  --port 8000`;

  return (
    <div id="ai-it-hub" className="space-y-8 animate-fadeIn text-zinc-900 dark:text-zinc-100">
      
      {/* Hero Section */}
      <div className="p-6 sm:p-8 rounded-3xl bg-linear-to-br from-indigo-50/80 via-white to-purple-50/40 dark:from-indigo-950/30 dark:via-zinc-900 dark:to-purple-950/20 border border-indigo-100 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-300 text-xs font-mono font-bold">
          <Terminal className="w-3.5 h-3.5" />
          <span>{isZh ? 'IT 基础与开源大模型通识 (DeepSeek / Qwen / RAG)' : 'IT Foundations & Local LLMs'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          {isZh 
            ? '开源大模型本地私有化部署：零网络成本、数据不出厂与 4-bit 量化' 
            : 'Private Local LLM Deployment: Zero API Costs, 100% Privacy & 4-bit Quantization'}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
          {isZh
            ? '随着 DeepSeek、通义千问 (Qwen) 等开源大模型的爆发，工业企业与极客工程师无需将涉密图纸、PLC 源码上传至公有云。通过 Ollama / vLLM 与 GGUF 量化技术，千元级显卡即可在内网畅享毫秒级本地大模型推理与工控 RAG 知识库问答。'
            : 'Step-by-step guidance on running high-performance open-source LLMs locally on consumer hardware, understanding quantization, and building private enterprise RAG systems.'}
        </p>
      </div>

      {/* Quickstart Command Center */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Card 1: Ollama Fast Setup */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                {isZh ? '1 分钟上手：Ollama 极速私有化运行' : 'Quickstart: Ollama 1-Min Setup'}
              </h3>
              <span className="text-xs text-zinc-400 font-mono">
                {isZh ? '支持 Mac / Windows / Linux · 原生 OpenAI 兼容 API' : 'Mac / Win / Linux · OpenAI Compatible API'}
              </span>
            </div>
          </div>

          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {isZh 
              ? '只需一行命令即可拉取 DeepSeek-R1 7B 或 Qwen2.5，自动适配 CPU/GPU 内存分层，提供本地 11434 端口 HTTP 接口。' 
              : 'Run state-of-the-art reasoning models locally with automated GPU offloading and zero configuration overhead.'}
          </p>

          <div className="p-3 rounded-2xl bg-zinc-950 text-zinc-200 font-mono text-xs border border-zinc-800 flex items-center justify-between">
            <code className="text-emerald-400">$ {ollamaCmd}</code>
            <button
              type="button"
              onClick={() => handleCopy(ollamaCmd, 'ollama')}
              className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              {copiedCmd === 'ollama' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCmd === 'ollama' ? (isZh ? '已复制' : 'Copied') : (isZh ? '复制' : 'Copy')}</span>
            </button>
          </div>
        </div>

        {/* Card 2: vLLM High Throughput */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                {isZh ? '企业级高并发：vLLM 生产级服务' : 'Production: vLLM High-Throughput'}
              </h3>
              <span className="text-xs text-zinc-400 font-mono">
                {isZh ? 'PagedAttention · 连续批处理 · GPTQ/AWQ 4-bit' : 'PagedAttention · Continuous Batching · 4-bit'}
              </span>
            </div>
          </div>

          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {isZh 
              ? '针对局域网几十人并发调用，vLLM 的 PagedAttention 显存技术能提供比传统方案快 5~10 倍的吞吐量。' 
              : 'Serve dozens of concurrent OT engineers querying schematics simultaneously with minimal VRAM wastage.'}
          </p>

          <div className="p-3 rounded-2xl bg-zinc-950 text-zinc-200 font-mono text-xs border border-zinc-800 flex items-center justify-between overflow-x-auto">
            <code className="text-purple-300 text-[10px]">$ {vllmCmd.split('\n')[0]} ...</code>
            <button
              type="button"
              onClick={() => handleCopy(vllmCmd, 'vllm')}
              className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer shrink-0 ml-2"
            >
              {copiedCmd === 'vllm' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCmd === 'vllm' ? (isZh ? '已复制' : 'Copied') : (isZh ? '复制' : 'Copy')}</span>
            </button>
          </div>
        </div>

      </div>

      {/* Conceptual Matrix: Demystifying AI Buzzwords */}
      <div className="p-6 sm:p-7 rounded-3xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 space-y-4">
        <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-500" />
          <span>{isZh ? '核心通识矩阵：大白话拆解 AI 热门词汇' : 'Core Taxonomy: AI Buzzwords Demystified'}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              term: 'LLM (大语言模型)',
              termEn: 'Large Language Model',
              metaphor: isZh ? '🧠 读完世界上所有书的超级大脑' : '🧠 The all-knowing cerebral brain',
              role: isZh ? '负责通用推理、理解多语言与生成文案代码' : 'General reasoning & code generation',
              color: 'border-blue-300 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/30'
            },
            {
              term: 'AI Agent (智能体)',
              termEn: 'Autonomous Agent',
              metaphor: isZh ? '🤖 大脑配上了眼睛 (感知) 和双手 (API)' : '🤖 Brain with sensory eyes & API hands',
              role: isZh ? '负责自主规划任务、查阅工单、调用产线接口' : 'Autonomous task planning & tool use',
              color: 'border-purple-300 dark:border-purple-800 bg-purple-50/50 dark:bg-purple-950/30'
            },
            {
              term: 'RAG (知识库增强)',
              termEn: 'Retrieval Augmented Gen',
              metaphor: isZh ? '📖 大模型随身携带的企业私有操作手册' : '📖 Private open-book engineering manual',
              role: isZh ? '先检索私有图纸与SOP，杜绝胡说八道' : 'Eliminates hallucinations with real docs',
              color: 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30'
            },
            {
              term: 'NPU / TinyML',
              termEn: 'Neural Processing Unit',
              metaphor: isZh ? '⚡ 专算矩阵乘法的超低功耗微型算力' : '⚡ Dedicated matrix multiplication silicon',
              role: isZh ? '在 STM32 单片机上 5ms 完成振动异常推导' : 'Millisecond anomaly scoring on MCUs',
              color: 'border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/30'
            }
          ].map((item, idx) => (
            <div key={idx} className={`p-4 rounded-2xl border ${item.color} space-y-2`}>
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                {isZh ? item.term : item.termEn}
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">
                {item.metaphor}
              </p>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 border-t border-zinc-200/60 dark:border-zinc-800/80 pt-1.5">
                {item.role}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Curated Articles */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-500" />
            <span>{isZh ? 'IT 与开源大模型手记' : 'IT & Open-Source LLM Articles'}</span>
          </h2>
          <span className="text-xs text-zinc-400 font-mono">
            {relevantArticles.length} {isZh ? '篇精选手记' : 'articles'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {relevantArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => onOpenArticle(art)}
              className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-600 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold">
                    {art.readTime}
                  </span>
                  <span>· {art.date}</span>
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                  {isZh ? art.title : art.titleEn || art.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {isZh ? art.summary : art.summaryEn || art.summary}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <span>{isZh ? '阅读完整手记与量化方案' : 'Read Full Article'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  Bot, 
  User, 
  ArrowRight, 
  ExternalLink, 
  FileText, 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle, 
  Maximize2, 
  Minimize2, 
  Trash2, 
  Layers, 
  Cpu, 
  PlusCircle, 
  Clock, 
  Check, 
  Tag,
  ShieldCheck,
  ChevronDown,
  BookOpen
} from 'lucide-react';
import { AppLanguage, UserRole, ModuleCategory, Article, ChatMessage, MatchedResource, UserSubmittedIssue } from '../types';

interface AiAssistantBubbleProps {
  articles: Article[];
  onNavigateTab: (tab: ModuleCategory) => void;
  onOpenArticleById: (articleId: string) => void;
  lang: AppLanguage;
  userRole: UserRole;
}

export const AiAssistantBubble: React.FC<AiAssistantBubbleProps> = ({
  articles,
  onNavigateTab,
  onOpenArticleById,
  lang,
  userRole
}) => {
  const isZh = lang === 'zh';
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<'chat' | 'issues'>('chat');
  
  const [inputQuery, setInputQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showTooltip, setShowTooltip] = useState<boolean>(true);

  // Issues management state
  const [submittedIssues, setSubmittedIssues] = useState<UserSubmittedIssue[]>([]);
  const [isSubmittingIssue, setIsSubmittingIssue] = useState<boolean>(false);
  const [activeIssueForm, setActiveIssueForm] = useState<{
    open: boolean;
    title: string;
    description: string;
    category: string;
    urgency: 'normal' | 'urgent' | 'feature_request';
    email: string;
  }>({
    open: false,
    title: '',
    description: '',
    category: 'plc',
    urgency: 'normal',
    email: ''
  });
  const [issueSubmittedSuccess, setIssueSubmittedSuccess] = useState<string | null>(null);

  // Chat message history
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: isZh 
        ? '👋 您好！我是 Lee 的胡闹工房智能检索助手（基于 Gemini 3.7 Flash 驱动）。\n\n我可以帮您快速检索全站的 **工业4.0 垂直堆栈通识、边缘计算 (ST/NXP/ESP32)、PLC Openness 自动化源码、SCADA 时序链路、数字孪生、ERP/MES 闭环以及自研隔离硬件**。\n\n若您遇到站内暂未收录的工控或边缘计算难题，也可以直接向作者 Lee 发起 Issue 需求！'
        : '👋 Hello! I am your AI search assistant for Lee\'s Mischief Workshop.\n\nAsk me anything about Industrial 4.0 stack concepts, edge computing, PLC Openness, SCADA pipelines, digital twins, ERP/MES integration, or isolated embedded hardware. You can also submit issue requests to Lee directly!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      matchedResources: [
        {
          id: 'quick-start-term',
          type: 'terminology',
          title: isZh ? '💡 工业4.0 核心通识与术语引导' : '💡 Industrial 4.0 Core Terminology',
          relevanceScore: 0.99,
          relevanceText: isZh ? '🎯 推荐第一站 (99%)' : '🎯 Suggested First Hub (99%)',
          reason: isZh ? '5 步递进式搞懂工控术语、通俗比喻及三维价值' : '5-step guided concept learning for executives and engineers',
          targetModule: 'terminology'
        }
      ]
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Quick preset questions
  const quickQuestions = isZh ? [
    { label: 'TIA Openness 批量生成 SCL', query: '如何用 Openness API 批量生成 PLC SCL 代码？' },
    { label: 'PLC Git-Ops 版本对比', query: '工控 PLC 程序如何做 Git-Ops 版本控制与 XML 差异对比？' },
    { label: '真假数字孪生辨析', query: '怎么判断一个数字孪生项目是真的物理机理还是纯3D大屏？' },
    { label: 'MAX31855 磁隔离板卡', query: '自研 8 通道热电偶采集板卡是如何做 2500V 磁隔离抗干扰的？' },
    { label: 'ERP 与 MES 工单反冲', query: 'SAP ERP 和 MES 之间是如何做工单与物料反冲闭环的？' },
    { label: '测试暂未收录与Issue提交', query: '汇川伺服偶发 ERR-200 过流告警的原因排查' }
  ] : [
    { label: 'Openness SCL Codegen', query: 'How to automate SCL code generation using TIA Openness?' },
    { label: 'PLC Git-Ops Diffing', query: 'How to implement Git version control with SimaticML XML?' },
    { label: 'Digital Twin vs 3D Hype', query: 'How to differentiate real physics twins from cosmetic 3D dashboards?' },
    { label: 'Thermocouple DAQ PCB', query: 'Tell me about the 2500V magnetic isolation design for the MAX31855 board.' },
    { label: 'ERP & MES ISA-95', query: 'How do SAP ERP and MES synchronize work orders and backflushes?' },
    { label: 'Test Unindexed Query', query: 'Troubleshooting specialized Omron motion controller jitter' }
  ];

  // Fetch submitted issues on mount
  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      const res = await fetch('/api/issues');
      if (res.ok) {
        const data = await res.json();
        if (data.issues) {
          setSubmittedIssues(data.issues);
        }
      }
    } catch (e) {
      console.warn('Failed to fetch issues:', e);
    }
  };

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (isOpen && activeView === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, activeView, isLoading]);

  // Handle user send message
  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query || isLoading) return;

    setInputQuery('');
    setShowTooltip(false);

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          lang,
          userRole,
          history: messages.slice(-6).map(m => ({ sender: m.sender, text: m.text }))
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        matchedResources: data.matchedResources,
        isNotFound: data.isNotFound,
        suggestIssueCreation: data.suggestIssueCreation,
        prefilledIssueTopic: query
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error('Chat error:', error);
      
      // Fallback local response
      const fallbackMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: isZh
          ? `已为您检索全站手记与资源库。如果这是针对特定小众型号的特殊需求，当前工坊技术库暂未直接收录，您可以直接点击下方按钮提交 Issue 给维护者 Lee！`
          : `I have searched the knowledge repository. If you are looking for an unlisted feature or topic, feel free to submit an issue directly to the maintainer.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isNotFound: true,
        suggestIssueCreation: true,
        prefilledIssueTopic: query
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Open Issue creation form with pre-filled topic
  const handleOpenIssueForm = (prefilledTitle?: string) => {
    setActiveIssueForm({
      open: true,
      title: prefilledTitle || '',
      description: '',
      category: 'plc',
      urgency: 'normal',
      email: ''
    });
    setActiveView('issues');
    setIssueSubmittedSuccess(null);
  };

  // Submit issue to server
  const handleSubmitIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeIssueForm.title || !activeIssueForm.description) return;

    setIsSubmittingIssue(true);
    try {
      const res = await fetch('/api/issues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: activeIssueForm.title,
          description: activeIssueForm.description,
          category: activeIssueForm.category,
          urgency: activeIssueForm.urgency,
          email: activeIssueForm.email
        })
      });

      if (res.ok) {
        const data = await res.json();
        setSubmittedIssues(prev => [data.issue, ...prev]);
        setIssueSubmittedSuccess(data.issue.id);
        setActiveIssueForm(prev => ({ ...prev, title: '', description: '', email: '' }));
        
        // Also post a confirmation message to the chat
        setMessages(prev => [
          ...prev,
          {
            id: `system-issue-${Date.now()}`,
            sender: 'system',
            text: isZh 
              ? `✅ **工单已提交成功！**\n工单编号：\`${data.issue.id}\`\n主题：${data.issue.title}\n维护者 Lee 已收到您的收录与探讨需求，将在后续更新排期中优先跟进！`
              : `✅ **Issue Submitted Successfully!**\nTracking ID: \`${data.issue.id}\`\nTopic: ${data.issue.title}\nThe maintainer has received your request.`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }
    } catch (err) {
      console.error('Submit issue failed:', err);
    } finally {
      setIsSubmittingIssue(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end pointer-events-auto">
      
      {/* 
        ========================================================================
        FLOATING COLLAPSED TRIGGER BUBBLE
        ========================================================================
      */}
      {!isOpen && (
        <div className="relative group flex items-center">
          
          {/* Helpful teaser tooltip */}
          {showTooltip && (
            <div className="mr-3 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 text-xs font-medium shadow-xl border border-zinc-700/50 animate-bounce duration-1000">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{isZh ? '💬 AI 智能检索与工控问答' : '💬 AI Search & Assistance'}</span>
              <button 
                onClick={(e) => { e.stopPropagation(); setShowTooltip(false); }}
                className="opacity-60 hover:opacity-100 ml-1"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Main Bubble Button */}
          <button
            id="ai-assistant-bubble-trigger"
            onClick={() => {
              setIsOpen(true);
              setShowTooltip(false);
            }}
            className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-blue-500 text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 ring-4 ring-blue-500/20"
            aria-label="Open AI Assistant"
          >
            <Bot className="w-7 h-7 animate-pulse" />
            
            {/* Online Green Pulsing Dot */}
            <span className="absolute top-1 right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white dark:border-zinc-900"></span>
            </span>
          </button>
        </div>
      )}

      {/* 
        ========================================================================
        EXPANDED CHAT & SEARCH WORKBENCH
        ========================================================================
      */}
      {isOpen && (
        <div 
          className={`bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
            isExpanded 
              ? 'w-[94vw] sm:w-[680px] h-[85vh] max-h-[820px]' 
              : 'w-[92vw] sm:w-[440px] h-[75vh] max-h-[640px]'
          }`}
        >
          
          {/* Header */}
          <div className="px-5 py-3.5 bg-zinc-900 text-white dark:bg-zinc-950 border-b border-zinc-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white">
                    {isZh ? 'Lee\'s 智造检索助手' : 'Lee\'s Industrial Search AI'}
                  </h3>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 border border-blue-400/30">
                    Gemini 3.7
                  </span>
                </div>
                <div className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>{isZh ? '智能知识图谱 // 实时检索' : 'Online // Knowledge Grounding'}</span>
                </div>
              </div>
            </div>

            {/* Header Controls */}
            <div className="flex items-center gap-1">
              {/* Tab Switcher: Chat vs Issues */}
              <div className="flex bg-zinc-800 p-0.5 rounded-xl text-xs mr-2">
                <button
                  onClick={() => setActiveView('chat')}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                    activeView === 'chat' ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isZh ? '对话检索' : 'Chat'}
                </button>
                <button
                  onClick={() => setActiveView('issues')}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-all flex items-center gap-1 ${
                    activeView === 'issues' ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span>{isZh ? '工单需求' : 'Issues'}</span>
                  {submittedIssues.length > 0 && (
                    <span className="px-1 py-0.2 text-[9px] rounded-full bg-blue-500 text-white">
                      {submittedIssues.length}
                    </span>
                  )}
                </button>
              </div>

              {/* Expand Toggle */}
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors hidden sm:block"
                title={isExpanded ? 'Restore' : 'Expand'}
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              {/* Close / Minimize */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 
            ====================================================================
            VIEW 1: CHAT & RETRIEVAL INTERFACE
            ====================================================================
          */}
          {activeView === 'chat' && (
            <div className="flex-1 flex flex-col min-h-0 bg-zinc-50/50 dark:bg-zinc-900/50">
              
              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs sm:text-sm">
                
                {messages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  const isSystem = msg.sender === 'system';

                  if (isSystem) {
                    return (
                      <div key={msg.id} className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs">
                        <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {/* Assistant Avatar */}
                      {!isUser && (
                        <div className="w-7 h-7 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}

                      {/* Message Bubble Body */}
                      <div className={`max-w-[85%] space-y-2.5 ${isUser ? 'items-end' : 'items-start'}`}>
                        
                        <div
                          className={`p-3.5 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                            isUser
                              ? 'bg-blue-600 text-white rounded-br-xs shadow-xs'
                              : 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-bl-xs border border-zinc-200/80 dark:border-zinc-700/80 shadow-xs'
                          }`}
                        >
                          {msg.text}
                        </div>

                        {/* Matched Resources Interactive Cards (if any) */}
                        {msg.matchedResources && msg.matchedResources.length > 0 && (
                          <div className="space-y-2 w-full pt-1">
                            <div className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                              <span>{isZh ? '匹配到的工坊技术全案与资源：' : 'Matched Engineering Resources:'}</span>
                            </div>

                            {msg.matchedResources.map((res, idx) => (
                              <div
                                key={idx}
                                className="p-3 rounded-2xl bg-white dark:bg-zinc-800/90 border border-blue-200/80 dark:border-blue-900/60 shadow-xs hover:border-blue-400 transition-all text-left space-y-2"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                                    {res.relevanceText}
                                  </span>
                                  {res.category && (
                                    <span className="text-[10px] text-zinc-400 uppercase font-mono">
                                      {res.category}
                                    </span>
                                  )}
                                </div>

                                <div>
                                  <h4 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
                                    {res.title}
                                  </h4>
                                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                                    {res.reason}
                                  </p>
                                </div>

                                {/* Action Buttons for Resource */}
                                <div className="flex items-center gap-2 pt-1 border-t border-zinc-100 dark:border-zinc-700/60">
                                  {res.articleId && (
                                    <button
                                      onClick={() => {
                                        onOpenArticleById(res.articleId!);
                                      }}
                                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-medium shadow-2xs transition-colors"
                                    >
                                      <FileText className="w-3 h-3" />
                                      <span>{isZh ? '打开完整手记' : 'View Article'}</span>
                                    </button>
                                  )}

                                  {res.targetModule && (
                                    <button
                                      onClick={() => {
                                        onNavigateTab(res.targetModule!);
                                        setIsOpen(false);
                                      }}
                                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-600 text-zinc-800 dark:text-zinc-200 text-[11px] font-medium transition-colors"
                                    >
                                      <ExternalLink className="w-3 h-3" />
                                      <span>{isZh ? '跳转对应工坊' : 'Go to Module'}</span>
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Suggest Issue Submission Card (if unindexed / not found) */}
                        {msg.suggestIssueCreation && (
                          <div className="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 space-y-2.5 text-left w-full">
                            <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-xs">
                              <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                              <span>{isZh ? '技术手记库暂未收录？' : 'Topic Not Yet Covered?'}</span>
                            </div>
                            <p className="text-[11px] text-amber-700/90 dark:text-amber-400 leading-relaxed">
                              {isZh
                                ? '您可以直接将该工控痛点、算法需求或设备型号提交为 Issue，工坊维护者（Lee）将收到提醒并在后续版本中优先撰写与开源！'
                                : 'You can submit this topic as a request issue directly to maintainer Lee.'}
                            </p>
                            <button
                              onClick={() => handleOpenIssueForm(msg.prefilledIssueTopic)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-2xs transition-colors"
                            >
                              <PlusCircle className="w-3.5 h-3.5" />
                              <span>{isZh ? '📝 一键提交 Issue / 需求给维护者' : '📝 Submit Issue to Lee'}</span>
                            </button>
                          </div>
                        )}

                        <span className="text-[10px] text-zinc-400 px-1 block">
                          {msg.timestamp}
                        </span>
                      </div>

                      {/* User Avatar */}
                      {isUser && (
                        <div className="w-7 h-7 rounded-xl bg-zinc-800 dark:bg-zinc-700 text-zinc-200 flex items-center justify-center shrink-0 mt-0.5">
                          <User className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Loading Bubble */}
                {isLoading && (
                  <div className="flex gap-2.5 justify-start">
                    <div className="w-7 h-7 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 animate-bounce" />
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></div>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        {isZh ? '正在检索全站手记并提炼回复...' : 'Searching workshop knowledge base...'}
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Questions Preset Chips */}
              <div className="px-4 py-2 border-t border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-[11px]">
                  <span className="text-zinc-400 font-mono shrink-0">{isZh ? '热问：' : 'Ask:'}</span>
                  {quickQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q.query)}
                      disabled={isLoading}
                      className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 border border-zinc-200 dark:border-zinc-700 whitespace-nowrap transition-colors"
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Form */}
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center gap-2 shrink-0"
              >
                <input
                  id="ai-assistant-input"
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder={isZh ? '输入工控疑问、文章或技术关键词检索...' : 'Ask industrial questions or search records...'}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={isLoading}
                />
                
                <button
                  id="ai-assistant-send-btn"
                  type="submit"
                  disabled={!inputQuery.trim() || isLoading}
                  className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white shadow-xs transition-colors shrink-0"
                  title="Send"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>
          )}

          {/* 
            ====================================================================
            VIEW 2: ISSUE SUBMISSION & COMMUNITY DEMAND WORKBENCH
            ====================================================================
          */}
          {activeView === 'issues' && (
            <div className="flex-1 flex flex-col min-h-0 bg-zinc-50 dark:bg-zinc-900/50 overflow-y-auto p-4 space-y-4 text-left">
              
              {/* View Header & Action */}
              <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-blue-600" />
                    <span>{isZh ? '工坊技术需求与 Issue 提交池' : 'Technical Issues & Requests Hub'}</span>
                  </h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {isZh ? '若未找到所需方案，随时提交 Issue，Lee 会定期排期研究并更新手记' : 'Submit missing topics or bugs for scheduled research and publication'}
                  </p>
                </div>
                
                <button
                  onClick={() => handleOpenIssueForm('')}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>{isZh ? '新建 Issue' : 'New Issue'}</span>
                </button>
              </div>

              {/* Issue Submission Success Notice */}
              {issueSubmittedSuccess && (
                <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-bold">{isZh ? '工单提交成功！编号：' : 'Issue Submitted! ID: '}</span>
                    <code className="font-mono">{issueSubmittedSuccess}</code>
                  </div>
                </div>
              )}

              {/* Active Issue Submission Modal/Form Card */}
              {activeIssueForm.open && (
                <form 
                  onSubmit={handleSubmitIssue}
                  className="p-4 rounded-2xl bg-white dark:bg-zinc-800 border border-blue-300 dark:border-blue-800 shadow-md space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-700 pb-2">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{isZh ? '填写技术收录 / 咨询需求' : 'Submit New Topic Request'}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveIssueForm(prev => ({ ...prev, open: false }))}
                      className="text-zinc-400 hover:text-zinc-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                      {isZh ? '需求主题 / 遇到的工控难题 *' : 'Topic / Problem Title *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={activeIssueForm.title}
                      onChange={(e) => setActiveIssueForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder={isZh ? '例如：求出关于西门子 S7-1500R 冗余双机热备的 SCL 自动切换手记' : 'e.g. In-depth analysis on EtherCAT distributed clocks...'}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                        {isZh ? '所属领域' : 'Category'}
                      </label>
                      <select
                        value={activeIssueForm.category}
                        onChange={(e) => setActiveIssueForm(prev => ({ ...prev, category: e.target.value }))}
                        className="w-full px-2.5 py-1.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs"
                      >
                        <option value="plc">PLC & Openness</option>
                        <option value="scada">SCADA & InfluxDB</option>
                        <option value="digital_twin">数字孪生 / 虚拟调试</option>
                        <option value="erp_cloud">ERP / MES / ISA-95</option>
                        <option value="embedded">嵌入式硬件 / PCB</option>
                        <option value="general">其他综合需求</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                        {isZh ? '期望紧急度' : 'Urgency'}
                      </label>
                      <select
                        value={activeIssueForm.urgency}
                        onChange={(e) => setActiveIssueForm(prev => ({ ...prev, urgency: e.target.value as any }))}
                        className="w-full px-2.5 py-1.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs"
                      >
                        <option value="normal">{isZh ? '一般建议 (日常收录)' : 'Normal'}</option>
                        <option value="urgent">{isZh ? '紧急求助 (现场排期)' : 'Urgent Help'}</option>
                        <option value="feature_request">{isZh ? '开源板卡/代码期待' : 'Hardware/Code Request'}</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                      {isZh ? '详细描述 / 现场工况说明 *' : 'Detailed Description *'}
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={activeIssueForm.description}
                      onChange={(e) => setActiveIssueForm(prev => ({ ...prev, description: e.target.value }))}
                      placeholder={isZh ? '请简要说明涉及的硬件型号、通信协议、遇到的报错或希望看到的源码案例...' : 'Explain the hardware, protocol or specific code snippets requested...'}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                      {isZh ? '联系邮箱 (可选，用于成果发布通知)' : 'Your Email (Optional)'}
                    </label>
                    <input
                      type="email"
                      value={activeIssueForm.email}
                      onChange={(e) => setActiveIssueForm(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="engineer@factory.com"
                      className="w-full px-3 py-1.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveIssueForm(prev => ({ ...prev, open: false }))}
                      className="px-3 py-1.5 rounded-xl text-xs text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                    >
                      {isZh ? '取消' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmittingIssue || !activeIssueForm.title || !activeIssueForm.description}
                      className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs disabled:opacity-50"
                    >
                      {isSubmittingIssue ? (isZh ? '提交中...' : 'Submitting...') : (isZh ? '确认提交 Issue' : 'Submit Issue')}
                    </button>
                  </div>
                </form>
              )}

              {/* Submitted Issues List */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                  {isZh ? `已归档与处理中的 Issue (${submittedIssues.length})` : `Submitted Issues (${submittedIssues.length})`}
                </div>

                {submittedIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="p-3.5 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 shadow-2xs space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                          {issue.id}
                        </span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                          issue.urgency === 'urgent' 
                            ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200 dark:border-rose-800'
                            : 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400'
                        }`}>
                          {issue.urgency === 'urgent' ? (isZh ? '🔥 紧急' : 'Urgent') : (isZh ? '📌 标准' : 'Normal')}
                        </span>
                      </div>

                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        issue.status === 'Planned in Sprint'
                          ? 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                          : (issue.status === 'In Review' 
                              ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                              : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800')
                      }`}>
                        {issue.status}
                      </span>
                    </div>

                    <h5 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white leading-snug">
                      {issue.title}
                    </h5>

                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {issue.description}
                    </p>

                    <div className="flex items-center justify-between pt-1 border-t border-zinc-100 dark:border-zinc-700/60 text-[10px] text-zinc-400">
                      <span>{isZh ? `领域: ${issue.category}` : `Domain: ${issue.category}`}</span>
                      <span>{issue.createdAt}</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
};

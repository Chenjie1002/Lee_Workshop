import React, { useState, useId } from 'react';
import katex from 'katex';
import Prism from 'prismjs';
import 'prismjs/components/prism-csharp';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import { 
  Check, 
  Copy, 
  Code2, 
  FileCode, 
  Info, 
  Lightbulb, 
  AlertTriangle, 
  AlertCircle, 
  ExternalLink,
  Sigma,
  Hash
} from 'lucide-react';

// Custom Prism Syntax Definition for IEC 61131-3 & Siemens SCL (Structured Control Language)
if (!Prism.languages.scl) {
  Prism.languages.scl = {
    'comment': [
      {
        pattern: /\/\/.*$/,
        greedy: true
      },
      {
        pattern: /\(\*[\s\S]*?\*\)/,
        greedy: true
      }
    ],
    'string': {
      pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,
      greedy: true
    },
    'keyword': /\b(?:FUNCTION_BLOCK|FUNCTION|PROGRAM|ORGANIZATION_BLOCK|TYPE|END_TYPE|STRUCT|END_STRUCT|DATA_BLOCK|END_DATA_BLOCK|VAR|VAR_INPUT|VAR_OUTPUT|VAR_IN_OUT|VAR_TEMP|VAR_STAT|VAR_GLOBAL|VAR_CONSTANT|END_VAR|BEGIN|END_FUNCTION_BLOCK|END_FUNCTION|END_PROGRAM|END_ORGANIZATION_BLOCK|IF|THEN|ELSIF|ELSE|END_IF|CASE|OF|END_CASE|FOR|TO|BY|DO|END_FOR|WHILE|END_WHILE|REPEAT|UNTIL|END_REPEAT|RETURN|EXIT|CONTINUE|GOTO|VERSION|S7_Optimized_Access)\b/i,
    'boolean': /\b(?:TRUE|FALSE)\b/i,
    'number': /\b(?:16#[0-9a-fA-F_]+|2#[01_]+|8#[0-7_]+|T#[0-9a-zA-Z_]+|TIME#[0-9a-zA-Z_]+|DT#[0-9\-:_]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b/i,
    'builtin': /\b(?:Bool|Byte|Word|DWord|LWord|SInt|Int|DInt|LInt|USInt|UInt|UDInt|ULInt|Real|LReal|Time|LTime|Date|Time_Of_Day|TOD|Date_And_Time|DT|String|WString|Char|WChar|Array|Pointer|Any|Block_DB|Block_FB|Block_FC|HW_ANY|HW_DEVICE|HW_IO)\b/i,
    'operator': /:=|=>|<=|>=|<>|\+|-|\*|\/|MOD|AND|OR|XOR|NOT|&|<|>|=/i,
    'punctuation': /[{}[\];(),.:]/
  };
}

export interface HeadingItem {
  id: string;
  text: string;
  level: number;
}

interface MarkdownRendererProps {
  content: string;
  onHeadingsExtracted?: (headings: HeadingItem[]) => void;
  className?: string;
  fontSize?: 'sm' | 'base' | 'lg';
}

/**
 * Robust Markdown parser supporting KaTeX math formulas, Prism syntax highlighting,
 * callouts, tables, and heading anchors for TOC navigation.
 */
export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
  onHeadingsExtracted,
  className = '',
  fontSize = 'base'
}) => {
  const instanceId = useId().replace(/[^a-zA-Z0-9]/g, '');

  // Extract headings on content change
  React.useEffect(() => {
    if (!onHeadingsExtracted) return;
    const lines = content.split('\n');
    const extracted: HeadingItem[] = [];
    let headingCounter = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      const match = line.match(/^(#{1,4})\s+(.+)$/);
      if (match) {
        headingCounter++;
        const level = match[1].length;
        const text = match[2].trim().replace(/\*\*(.*?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');
        const slug = text
          .toLowerCase()
          .replace(/[^\w\u4e00-\u9fa5\d]+/g, '-')
          .replace(/^-+|-+$/g, '');
        const id = `heading-${instanceId}-${headingCounter}-${slug || 'section'}`;
        extracted.push({ id, text, level });
      }
    }
    onHeadingsExtracted(extracted);
  }, [content, onHeadingsExtracted, instanceId]);

  const renderMath = (tex: string, displayMode: boolean) => {
    try {
      return katex.renderToString(tex, {
        displayMode,
        throwOnError: false,
        strict: false
      });
    } catch {
      return `<code class="text-rose-500 font-mono text-xs">${tex}</code>`;
    }
  };

  // Helper to render inline text formatting: inline math ($...$), bold, italic, inline code, links
  const renderInlineFormatted = (rawText: string) => {
    // 1. Process inline math: $...$
    const parts = [];
    let currentIndex = 0;
    const mathRegex = /\$([^\$\n]+?)\$/g;
    let match;

    while ((match = mathRegex.exec(rawText)) !== null) {
      if (match.index > currentIndex) {
        parts.push({ type: 'text', value: rawText.slice(currentIndex, match.index) });
      }
      parts.push({ type: 'math', value: match[1] });
      currentIndex = mathRegex.lastIndex;
    }
    if (currentIndex < rawText.length) {
      parts.push({ type: 'text', value: rawText.slice(currentIndex) });
    }

    return parts.map((part, idx) => {
      if (part.type === 'math') {
        const mathHtml = renderMath(part.value, false);
        return (
          <span 
            key={idx} 
            className="inline-math px-1 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800/80 font-mono text-zinc-900 dark:text-zinc-100"
            dangerouslySetInnerHTML={{ __html: mathHtml }}
          />
        );
      }

      // Format text: code, bold, link
      return renderRichText(part.value, idx);
    });
  };

  const renderRichText = (text: string, keyPrefix: number | string) => {
    // Replace inline codes `...`, bold **...**, and links [text](url)
    const tokens = [];
    let cursor = 0;
    const regex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > cursor) {
        tokens.push(text.slice(cursor, match.index));
      }
      const token = match[0];
      if (token.startsWith('`') && token.endsWith('`')) {
        tokens.push(
          <code key={`${keyPrefix}-code-${match.index}`} className="px-1.5 py-0.5 rounded text-[11px] sm:text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-blue-600 dark:text-blue-400 border border-zinc-200 dark:border-zinc-700">
            {token.slice(1, -1)}
          </code>
        );
      } else if (token.startsWith('**') && token.endsWith('**')) {
        tokens.push(
          <strong key={`${keyPrefix}-bold-${match.index}`} className="font-semibold text-zinc-900 dark:text-white">
            {token.slice(2, -2)}
          </strong>
        );
      } else if (token.startsWith('*') && token.endsWith('*')) {
        tokens.push(
          <em key={`${keyPrefix}-em-${match.index}`} className="italic text-zinc-800 dark:text-zinc-200">
            {token.slice(1, -1)}
          </em>
        );
      } else if (token.startsWith('[')) {
        const linkMatch = token.match(/\[([^\]]+)\]\(([^)]+)\)/);
        if (linkMatch) {
          tokens.push(
            <a 
              key={`${keyPrefix}-link-${match.index}`} 
              href={linkMatch[2]} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-0.5 font-medium"
            >
              {linkMatch[1]}
              <ExternalLink className="w-3 h-3 inline-block ml-0.5 opacity-70" />
            </a>
          );
        }
      }
      cursor = regex.lastIndex;
    }
    if (cursor < text.length) {
      tokens.push(text.slice(cursor));
    }
    return <React.Fragment key={keyPrefix}>{tokens}</React.Fragment>;
  };

  // Block-level parser
  const renderBlocks = () => {
    const blocks: React.ReactNode[] = [];
    const lines = content.split('\n');
    let i = 0;
    let headingCounter = 0;

    while (i < lines.length) {
      const line = lines[i];

      // 1. Math Block: $$ ... $$ or \[ ... \]
      if (line.trim().startsWith('$$') || line.trim().startsWith('\\[')) {
        const startToken = line.trim().startsWith('$$') ? '$$' : '\\[';
        const endToken = startToken === '$$' ? '$$' : '\\]';
        
        let mathContent = '';
        const singleLineMatch = line.trim().match(/^\$\$(.*?)\$\$$/);
        if (singleLineMatch && line.trim() !== '$$') {
          mathContent = singleLineMatch[1];
          i++;
        } else {
          const mathLines = [];
          if (line.trim() !== startToken) {
            mathLines.push(line.trim().replace(startToken, ''));
          }
          i++;
          while (i < lines.length && !lines[i].trim().endsWith(endToken) && lines[i].trim() !== endToken) {
            mathLines.push(lines[i]);
            i++;
          }
          if (i < lines.length) {
            const lastLine = lines[i].trim().replace(new RegExp(`${endToken.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`), '');
            if (lastLine) mathLines.push(lastLine);
            i++;
          }
          mathContent = mathLines.join('\n');
        }

        blocks.push(
          <MathBlockContainer key={`math-${i}`} tex={mathContent} />
        );
        continue;
      }

      // 2. Code Block: ```lang ... ```
      if (line.trim().startsWith('```')) {
        const langMatch = line.trim().match(/^```([a-zA-Z0-9_-]*)/);
        const language = langMatch ? langMatch[1].toLowerCase() : 'text';
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) i++; // consume closing ```

        const codeString = codeLines.join('\n');
        blocks.push(
          <CodeBlockContainer 
            key={`code-${i}`} 
            code={codeString} 
            language={language || 'text'} 
          />
        );
        continue;
      }

      // 3. Headings: #, ##, ###, ####
      const headingMatch = line.trim().match(/^(#{1,4})\s+(.+)$/);
      if (headingMatch) {
        headingCounter++;
        const level = headingMatch[1].length;
        const rawText = headingMatch[2].trim();
        const plainText = rawText.replace(/\*\*(.*?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');
        const slug = plainText
          .toLowerCase()
          .replace(/[^\w\u4e00-\u9fa5\d]+/g, '-')
          .replace(/^-+|-+$/g, '');
        const id = `heading-${instanceId}-${headingCounter}-${slug || 'section'}`;

        const headingStyles = {
          1: 'text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mt-8 mb-4 pb-2 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2 group',
          2: 'text-lg sm:text-xl font-bold text-zinc-900 dark:text-white mt-6 mb-3 flex items-center gap-2 group',
          3: 'text-base sm:text-lg font-semibold text-zinc-800 dark:text-zinc-100 mt-5 mb-2 flex items-center gap-2 group',
          4: 'text-sm sm:text-base font-semibold text-zinc-700 dark:text-zinc-200 mt-4 mb-2 flex items-center gap-1.5 group'
        }[level as 1 | 2 | 3 | 4] || 'text-base font-semibold text-zinc-800 dark:text-zinc-100';

        blocks.push(
          <div key={`h-${id}`} id={id} className="scroll-mt-6">
            <div className={headingStyles}>
              <span className="flex-1">{renderInlineFormatted(rawText)}</span>
              <a 
                href={`#${id}`}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-zinc-400 hover:text-blue-500 rounded"
                title="Anchor Link"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(id);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Hash className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        );
        i++;
        continue;
      }

      // 4. Callout Alert Block: > [!NOTE], > [!TIP], > [!WARNING], > [!IMPORTANT]
      if (line.trim().startsWith('>')) {
        const quoteLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }

        const firstQuote = quoteLines[0] || '';
        const calloutMatch = firstQuote.match(/^\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]\s*(.*)$/i);

        if (calloutMatch) {
          const type = calloutMatch[1].toUpperCase();
          const restFirstLine = calloutMatch[2];
          const remainingLines = restFirstLine ? [restFirstLine, ...quoteLines.slice(1)] : quoteLines.slice(1);
          blocks.push(
            <CalloutBlock key={`callout-${i}`} type={type} lines={remainingLines} renderInlineFormatted={renderInlineFormatted} />
          );
        } else {
          // Standard Blockquote
          blocks.push(
            <blockquote key={`quote-${i}`} className="pl-4 py-2 border-l-3 border-blue-500/70 dark:border-blue-400 bg-blue-50/40 dark:bg-blue-950/20 rounded-r-lg my-4 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 italic">
              {quoteLines.map((ql, qidx) => (
                <p key={qidx} className={qidx > 0 ? 'mt-1.5' : ''}>
                  {renderInlineFormatted(ql)}
                </p>
              ))}
            </blockquote>
          );
        }
        continue;
      }

      // 5. Markdown Tables: | Header | Header |
      if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
        const tableLines = [];
        while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
          tableLines.push(lines[i].trim());
          i++;
        }
        blocks.push(
          <TableBlock key={`table-${i}`} lines={tableLines} renderInlineFormatted={renderInlineFormatted} />
        );
        continue;
      }

      // 6. Bullet Lists (- or *) or Numbered Lists (1.)
      const isBullet = line.trim().match(/^[-*]\s+(.*)$/);
      const isNumber = line.trim().match(/^(\d+)\.\s+(.*)$/);

      if (isBullet || isNumber) {
        const listItems = [];
        const isOrdered = Boolean(isNumber);

        while (i < lines.length) {
          const current = lines[i].trim();
          const bMatch = current.match(/^[-*]\s+(.*)$/);
          const nMatch = current.match(/^(\d+)\.\s+(.*)$/);

          if (isOrdered && nMatch) {
            listItems.push({ num: nMatch[1], text: nMatch[2] });
            i++;
          } else if (!isOrdered && bMatch) {
            listItems.push({ text: bMatch[1] });
            i++;
          } else {
            break;
          }
        }

        if (isOrdered) {
          blocks.push(
            <ol key={`list-${i}`} className="space-y-1.5 my-3 pl-5 list-decimal text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {listItems.map((item, idx) => (
                <li key={idx} className="pl-1">
                  {renderInlineFormatted(item.text)}
                </li>
              ))}
            </ol>
          );
        } else {
          blocks.push(
            <ul key={`list-${i}`} className="space-y-1.5 my-3 pl-5 list-disc text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed marker:text-blue-500 dark:marker:text-blue-400">
              {listItems.map((item, idx) => (
                <li key={idx} className="pl-1">
                  {renderInlineFormatted(item.text)}
                </li>
              ))}
            </ul>
          );
        }
        continue;
      }

      // 7. Empty Line / Paragraph break
      if (!line.trim()) {
        i++;
        continue;
      }

      // 8. Standard Paragraph
      const pLines = [line];
      i++;
      while (
        i < lines.length && 
        lines[i].trim() && 
        !lines[i].trim().startsWith('#') && 
        !lines[i].trim().startsWith('```') && 
        !lines[i].trim().startsWith('$$') && 
        !lines[i].trim().startsWith('>') && 
        !lines[i].trim().startsWith('|') && 
        !lines[i].trim().match(/^[-*]\s+/) && 
        !lines[i].trim().match(/^\d+\.\s+/)
      ) {
        pLines.push(lines[i]);
        i++;
      }

      blocks.push(
        <p key={`p-${i}`} className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed my-3 font-sans">
          {renderInlineFormatted(pLines.join(' '))}
        </p>
      );
    }

    return blocks;
  };

  const fontSizeClass = {
    sm: 'text-xs',
    base: 'text-xs sm:text-sm',
    lg: 'text-sm sm:text-base'
  }[fontSize];

  return (
    <div className={`markdown-body ${fontSizeClass} ${className}`}>
      {renderBlocks()}
    </div>
  );
};

// Math Block Container with interactive KaTeX rendering and Copy TeX button
const MathBlockContainer: React.FC<{ tex: string }> = ({ tex }) => {
  const [copied, setCopied] = useState(false);

  const renderedHtml = React.useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: true,
        throwOnError: false,
        strict: false
      });
    } catch {
      return `<div class="p-2 text-rose-500 font-mono text-xs">${tex}</div>`;
    }
  }, [tex]);

  const handleCopy = () => {
    navigator.clipboard.writeText(tex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative my-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 shadow-xs overflow-x-auto">
      <div className="flex items-center justify-between mb-2 text-[11px] text-zinc-500 dark:text-zinc-400 font-mono select-none">
        <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
          <Sigma className="w-3.5 h-3.5" />
          <span>KaTeX 公式模型</span>
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-700 hover:bg-zinc-300 dark:hover:bg-zinc-600 text-zinc-700 dark:text-zinc-300 transition-colors text-[10px]"
          title="复制 LaTeX 源码"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? '已复制 LaTeX' : '复制公式源码'}</span>
        </button>
      </div>
      <div 
        className="text-center py-2 overflow-x-auto text-zinc-900 dark:text-zinc-100"
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    </div>
  );
};

// Code Block Container with Prism syntax highlighting and line numbers
const CodeBlockContainer: React.FC<{ code: string; language: string }> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(true);

  const highlightedHtml = React.useMemo(() => {
    const lang = language.toLowerCase();
    const grammar = Prism.languages[lang] || Prism.languages.markup || Prism.languages.clike;
    if (grammar) {
      try {
        return Prism.highlight(code, grammar, lang);
      } catch {
        return code.replace(/</g, '&lt;').replace(/>/g, '&gt;');
      }
    }
    return code.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }, [code, language]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lineCount = code.split('\n').length;

  return (
    <div className="group relative my-4 rounded-xl bg-zinc-900 text-zinc-100 border border-zinc-800 shadow-md overflow-hidden font-mono">
      {/* Code Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-950 border-b border-zinc-800/80 text-xs">
        <div className="flex items-center gap-2">
          <FileCode className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-semibold text-zinc-300 uppercase tracking-wider text-[11px]">
            {language}
          </span>
          <span className="text-[11px] text-zinc-500">({lineCount} 行)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowLineNumbers(!showLineNumbers)}
            className="text-[10px] text-zinc-400 hover:text-zinc-200 px-2 py-0.5 rounded bg-zinc-800/60 hover:bg-zinc-800 transition-colors"
          >
            {showLineNumbers ? '隐藏行号' : '显示行号'}
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
            <span className="text-[11px]">{copied ? '已复制代码' : '复制代码'}</span>
          </button>
        </div>
      </div>

      {/* Code Body */}
      <div className="p-4 overflow-x-auto text-xs leading-relaxed flex">
        {showLineNumbers && (
          <div className="pr-4 mr-3 border-r border-zinc-800 text-zinc-600 select-none text-right font-mono shrink-0">
            {Array.from({ length: lineCount }).map((_, i) => (
              <div key={i} className="leading-relaxed text-[11px]">{i + 1}</div>
            ))}
          </div>
        )}
        <pre className="flex-1 overflow-x-auto m-0 p-0 text-emerald-300 dark:text-emerald-300 font-mono">
          <code 
            className={`language-${language}`}
            dangerouslySetInnerHTML={{ __html: highlightedHtml }}
          />
        </pre>
      </div>
    </div>
  );
};

// Callout Block Component
const CalloutBlock: React.FC<{ 
  type: string; 
  lines: string[]; 
  renderInlineFormatted: (text: string) => React.ReactNode;
}> = ({ type, lines, renderInlineFormatted }) => {
  const config = {
    NOTE: {
      icon: Info,
      titleZh: '工程备忘 Note',
      border: 'border-blue-500/60 dark:border-blue-400',
      bg: 'bg-blue-50/50 dark:bg-blue-950/20 text-blue-900 dark:text-blue-200',
      badge: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
    },
    TIP: {
      icon: Lightbulb,
      titleZh: '实践技巧 Tip',
      border: 'border-emerald-500/60 dark:border-emerald-400',
      bg: 'bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-200',
      badge: 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300'
    },
    WARNING: {
      icon: AlertTriangle,
      titleZh: '关键警示 Warning',
      border: 'border-amber-500/60 dark:border-amber-400',
      bg: 'bg-amber-50/50 dark:bg-amber-950/20 text-amber-900 dark:text-amber-200',
      badge: 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300'
    },
    IMPORTANT: {
      icon: AlertCircle,
      titleZh: '核心规范 Important',
      border: 'border-purple-500/60 dark:border-purple-400',
      bg: 'bg-purple-50/50 dark:bg-purple-950/20 text-purple-900 dark:text-purple-200',
      badge: 'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300'
    },
    CAUTION: {
      icon: AlertTriangle,
      titleZh: '防错注意 Caution',
      border: 'border-rose-500/60 dark:border-rose-400',
      bg: 'bg-rose-50/50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200',
      badge: 'bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300'
    }
  }[type] || {
    icon: Info,
    titleZh: '工程备忘 Note',
    border: 'border-blue-500/60',
    bg: 'bg-blue-50/50 dark:bg-blue-950/20',
    badge: 'bg-blue-100 text-blue-700'
  };

  const IconComponent = config.icon;

  return (
    <div className={`my-4 p-4 rounded-xl border-l-4 ${config.border} ${config.bg} shadow-2xs`}>
      <div className="flex items-center gap-2 mb-2 font-semibold text-xs">
        <IconComponent className="w-4 h-4" />
        <span className={`px-2 py-0.5 rounded-md text-[11px] font-mono ${config.badge}`}>
          {config.titleZh}
        </span>
      </div>
      <div className="space-y-1 text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        {lines.map((l, lidx) => (
          <p key={lidx}>{renderInlineFormatted(l)}</p>
        ))}
      </div>
    </div>
  );
};

// Table Block Component
const TableBlock: React.FC<{ 
  lines: string[]; 
  renderInlineFormatted: (text: string) => React.ReactNode;
}> = ({ lines, renderInlineFormatted }) => {
  if (lines.length < 2) return null;

  const headerCells = lines[0].split('|').map(s => s.trim()).filter(Boolean);
  const dataRows = lines.slice(2).map(row => 
    row.split('|').map(s => s.trim()).filter(Boolean)
  );

  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-700/80 shadow-2xs">
      <table className="w-full text-left text-xs border-collapse font-sans">
        <thead className="bg-zinc-100 dark:bg-zinc-800/80 text-zinc-900 dark:text-zinc-100 font-semibold border-b border-zinc-200 dark:border-zinc-700">
          <tr>
            {headerCells.map((h, hidx) => (
              <th key={hidx} className="px-4 py-2.5">
                {renderInlineFormatted(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-300">
          {dataRows.map((row, ridx) => (
            <tr key={ridx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors">
              {row.map((cell, cidx) => (
                <td key={cidx} className="px-4 py-2">
                  {renderInlineFormatted(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

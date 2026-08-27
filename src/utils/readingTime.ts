/**
 * Industrial 4.0 Technical Article Reading Time & Complexity Estimation Utility
 * Specifically calibrated for OT-IT cross-domain documentation containing
 * structured markdown, SCL/C# source codes, KaTeX mathematical models, and tables.
 */

export interface ReadingStats {
  minutes: number;
  seconds: number;
  chineseChars: number;
  englishWords: number;
  totalWords: number;
  codeBlocksCount: number;
  codeLinesCount: number;
  mathFormulasCount: number;
  tablesCount: number;
  complexityLevel: 'overview' | 'practical' | 'deep_dive';
  complexityLabelZh: string;
  complexityLabelEn: string;
  formattedZh: string;
  formattedEn: string;
}

/**
 * Calculates estimated reading time and technical content metrics for an article.
 * @param content The main markdown text content
 * @param attachedCode Optional attached code snippet string
 */
export function calculateReadingTime(content: string = '', attachedCode: string = ''): ReadingStats {
  if (!content && !attachedCode) {
    return {
      minutes: 1,
      seconds: 60,
      chineseChars: 0,
      englishWords: 0,
      totalWords: 0,
      codeBlocksCount: 0,
      codeLinesCount: 0,
      mathFormulasCount: 0,
      tablesCount: 0,
      complexityLevel: 'overview',
      complexityLabelZh: '轻量速览',
      complexityLabelEn: 'Quick Overview',
      formattedZh: '1 分钟',
      formattedEn: '1 min read'
    };
  }

  // 1. Extract and count Code Blocks
  const codeBlockRegex = /```[\s\S]*?```/g;
  const codeBlocks = content.match(codeBlockRegex) || [];
  const codeBlocksCount = codeBlocks.length + (attachedCode ? 1 : 0);
  
  let codeLinesCount = 0;
  codeBlocks.forEach(cb => {
    codeLinesCount += cb.split('\n').length;
  });
  if (attachedCode) {
    codeLinesCount += attachedCode.split('\n').length;
  }

  // 2. Extract and count LaTeX Math Models ($$...$$ and $...$)
  const displayMathRegex = /\$\$[\s\S]*?\$\$/g;
  const displayMaths = content.match(displayMathRegex) || [];
  
  const inlineMathRegex = /(?<!\$)\$(?!\$)[\s\S]*?(?<!\$)\$(?!\$)/g;
  // Strip display math before checking inline math to avoid double counting
  const textWithoutDisplayMath = content.replace(displayMathRegex, '');
  const inlineMaths = textWithoutDisplayMath.match(inlineMathRegex) || [];
  
  const mathFormulasCount = displayMaths.length + inlineMaths.length;

  // 3. Count Markdown Tables
  const tableRowRegex = /\|(.+)\|/g;
  const tableRows = content.match(tableRowRegex) || [];
  const tablesCount = tableRows.length > 2 ? Math.round(tableRows.length / 4) || 1 : 0;

  // 4. Strip Code Blocks and Math for Pure Text Word Counting
  const cleanText = content
    .replace(codeBlockRegex, ' ')
    .replace(displayMathRegex, ' ')
    .replace(inlineMathRegex, ' ')
    .replace(/!\[.*?\]\(.*?\)/g, ' ') // images
    .replace(/\[.*?\]\(.*?\)/g, '$1') // links
    .replace(/[#*`_~>\-+=|{}[\]\\]/g, ' '); // markdown symbols

  // Chinese characters count (CJK Unified Ideographs)
  const chineseMatch = cleanText.match(/[\u4e00-\u9fa5]/g);
  const chineseChars = chineseMatch ? chineseMatch.length : 0;

  // English words count
  const englishMatch = cleanText
    .replace(/[\u4e00-\u9fa5]/g, ' ')
    .match(/[a-zA-Z0-9_\-]+/g);
  const englishWords = englishMatch ? englishMatch.length : 0;

  const totalWords = chineseChars + englishWords;

  // 5. Calculate Reading Time in Seconds
  // - Chinese reading speed for dense industrial docs: ~320 chars/min (5.33 chars/sec => 0.1875s per char)
  // - English reading speed: ~200 words/min (3.33 words/sec => 0.3s per word)
  // - Code block reading / cognitive inspection: 12 seconds base + 0.6s per code line
  // - Math equation derivation / comprehension: 15 seconds per formula
  // - Table data inspection: 4 seconds per row

  const textSeconds = (chineseChars * 0.19) + (englishWords * 0.30);
  const codeSeconds = (codeBlocksCount * 12) + (codeLinesCount * 0.6);
  const mathSeconds = mathFormulasCount * 15;
  const tableSeconds = tableRows.length * 3;

  const totalSeconds = Math.max(45, Math.round(textSeconds + codeSeconds + mathSeconds + tableSeconds));
  const minutes = Math.max(1, Math.ceil(totalSeconds / 60));

  // 6. Determine Technical Complexity Level
  let complexityLevel: 'overview' | 'practical' | 'deep_dive' = 'practical';
  let complexityLabelZh = '实战指南';
  let complexityLabelEn = 'Hands-on Guide';

  const isHighDensity = (codeLinesCount > 25) || (mathFormulasCount >= 2) || (minutes >= 7);
  const isLightweight = (minutes <= 3) && (codeBlocksCount <= 1) && (mathFormulasCount === 0);

  if (isLightweight) {
    complexityLevel = 'overview';
    complexityLabelZh = '轻量速览';
    complexityLabelEn = 'Quick Overview';
  } else if (isHighDensity) {
    complexityLevel = 'deep_dive';
    complexityLabelZh = '深度研读';
    complexityLabelEn = 'Deep Technical Dive';
  }

  return {
    minutes,
    seconds: totalSeconds,
    chineseChars,
    englishWords,
    totalWords,
    codeBlocksCount,
    codeLinesCount,
    mathFormulasCount,
    tablesCount,
    complexityLevel,
    complexityLabelZh,
    complexityLabelEn,
    formattedZh: `${minutes} 分钟`,
    formattedEn: `${minutes} min read`
  };
}

/**
 * Calculates remaining reading time based on the current scroll progress (0-100%).
 */
export function calculateRemainingReadingTime(
  totalMinutes: number, 
  scrollProgress: number,
  isZh: boolean = true
): string {
  if (scrollProgress >= 98) {
    return isZh ? '已读完' : 'Completed';
  }

  const remainingPercent = Math.max(0, 100 - scrollProgress) / 100;
  const remainingMinutes = Math.max(1, Math.round(totalMinutes * remainingPercent));

  if (scrollProgress < 5) {
    return isZh ? `预计 ${totalMinutes} 分钟` : `Est. ${totalMinutes} min`;
  }

  return isZh ? `剩余约 ${remainingMinutes} 分钟` : `~${remainingMinutes} min left`;
}

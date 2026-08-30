import React, { useEffect, useMemo, useState } from 'react';
import { Clock3 } from 'lucide-react';
import { AppLanguage } from '../types';

interface BrowserDateTimeProps {
  lang: AppLanguage;
}

const formatParts = (date: Date, lang: AppLanguage) => {
  const locale = lang === 'zh' ? 'zh-CN' : 'en-US';
  const fullFormatter = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: lang === 'zh' ? 'numeric' : 'short',
    day: 'numeric',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: lang === 'en'
  });
  const compactFormatter = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: lang === 'en'
  });

  if (lang === 'zh') {
    const parts = Object.fromEntries(fullFormatter.formatToParts(date).map(({ type, value }) => [type, value]));
    return {
      full: `${parts.year}年${parts.month}月${parts.day}日 ${parts.weekday} ${parts.hour}:${parts.minute}`,
      compact: compactFormatter.format(date)
    };
  }

  return {
    full: fullFormatter.format(date),
    compact: compactFormatter.format(date)
  };
};

export const BrowserDateTime: React.FC<BrowserDateTimeProps> = ({ lang }) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  const { full, compact } = useMemo(() => formatParts(now, lang), [now, lang]);

  return (
    <time
      dateTime={now.toISOString()}
      aria-label={full}
      title={full}
      className="flex shrink-0 items-center gap-1 text-[11px] leading-5 text-zinc-500 dark:text-zinc-400"
    >
      <Clock3 className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
      <span className="hidden whitespace-nowrap sm:inline">{full}</span>
      <span className="whitespace-nowrap sm:hidden" aria-hidden="true">{compact}</span>
    </time>
  );
};

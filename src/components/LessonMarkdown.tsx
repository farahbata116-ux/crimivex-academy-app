import React, { ReactNode } from 'react';

interface LessonMarkdownProps {
  content: string;
}

function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index} className="font-bold text-[#B38718]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={index} className="rounded bg-black/10 px-1 py-0.5">{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

export const LessonMarkdown: React.FC<LessonMarkdownProps> = ({ content }) => {
  const lines = content.replace(/\r/g, '').split('\n');
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let listType: 'ul' | 'ol' | null = null;

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(<p key={`p-${blocks.length}`} className="leading-7 text-sm text-slate-700">{inline(paragraph.join(' '))}</p>);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (!list.length || !listType) return;
    const Tag = listType;
    blocks.push(
      <Tag key={`list-${blocks.length}`} className={`list-inside space-y-2 pl-2 text-sm leading-7 text-slate-700 ${listType === 'ol' ? 'list-decimal' : 'list-disc'}`}>
        {list.map((item, index) => <li key={index}>{inline(item)}</li>)}
      </Tag>
    );
    list = [];
    listType = null;
  };

  lines.forEach((raw, index) => {
    const line = raw.trim();
    if (!line) { flushParagraph(); flushList(); return; }
    if (/^#{1,3} /.test(line)) {
      flushParagraph(); flushList();
      const level = line.match(/^#+/)?.[0].length ?? 2;
      const text = line.replace(/^#{1,3} /, '');
      const classes = level === 1
        ? 'text-2xl font-black text-[#009EDB] tracking-tight'
        : level === 2
          ? 'border-b border-slate-200 pb-2 pt-4 text-lg font-bold text-[#009EDB]'
          : 'pt-2 text-base font-bold text-slate-800';
      blocks.push(React.createElement(level === 1 ? 'h1' : level === 2 ? 'h2' : 'h3', { key: `h-${index}`, className: classes }, inline(text)));
      return;
    }
    if (line.startsWith('> ')) {
      flushParagraph(); flushList();
      blocks.push(<blockquote key={`q-${index}`} className="border-l-4 border-[#D4AF37] bg-slate-50 px-4 py-3 text-sm italic text-slate-700">{inline(line.slice(2))}</blockquote>);
      return;
    }
    const ordered = line.match(/^\d+\.\s+(.*)$/);
    const unordered = line.match(/^[-*]\s+(.*)$/);
    if (ordered || unordered) {
      flushParagraph();
      const nextType = ordered ? 'ol' : 'ul';
      if (listType && listType !== nextType) flushList();
      listType = nextType;
      list.push((ordered ?? unordered)![1]);
      return;
    }
    flushList();
    paragraph.push(line);
  });
  flushParagraph();
  flushList();

  return <article className="space-y-4">{blocks}</article>;
};

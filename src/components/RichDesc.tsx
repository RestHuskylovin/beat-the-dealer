import React from 'react';

interface RichDescProps {
  text: string;
  fontSize?: number;
}

const TOKEN_RE = /\{(b|m|c|k):([^}]+)\}/g;

const CLASS_MAP: Record<string, string> = {
  b: 'rt-base',
  m: 'rt-mult',
  c: 'rt-crit',
  k: 'rt-key',
};

export const RichDesc: React.FC<RichDescProps> = ({ text, fontSize }) => {
  const nodes: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  TOKEN_RE.lastIndex = 0;
  while ((match = TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(<React.Fragment key={key++}>{text.slice(lastIdx, match.index)}</React.Fragment>);
    }
    const kind = match[1];
    const content = match[2];
    nodes.push(
      <span key={key++} className={CLASS_MAP[kind] ?? ''}>
        {content}
      </span>
    );
    lastIdx = TOKEN_RE.lastIndex;
  }
  if (lastIdx < text.length) {
    nodes.push(<React.Fragment key={key++}>{text.slice(lastIdx)}</React.Fragment>);
  }

  return (
    <span className="rich-desc" style={fontSize ? { fontSize } : undefined}>
      {nodes}
    </span>
  );
};

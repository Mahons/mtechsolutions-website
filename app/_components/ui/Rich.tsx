import { Fragment } from 'react';

const CONFIRM = /\[CONFIRM: ([^\]]+)\]/g;

/**
 * Renders copy that may contain [CONFIRM: ...] placeholders as visible draft markers.
 * Production builds are blocked while any placeholder remains (scripts/check-content.mjs).
 */
export default function Rich({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(CONFIRM)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(<Fragment key={last}>{text.slice(last, i)}</Fragment>);
    parts.push(
      <span key={i} className="tbc-tag" title="Draft: to be confirmed before publishing">
        To confirm: {m[1]}
      </span>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(<Fragment key={last}>{text.slice(last)}</Fragment>);
  return <>{parts}</>;
}

export const hasPlaceholder = (text: string) => text.includes('[CONFIRM:');

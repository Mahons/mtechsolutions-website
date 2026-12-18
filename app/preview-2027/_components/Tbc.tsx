// Marks placeholder copy or claims that still need evidence or Stephen's confirmation.
export default function Tbc({ children, note }: { children?: React.ReactNode; note?: string }) {
  return (
    <span title={note ?? 'Draft: to be confirmed before publishing'}>
      {children ? <span className="tbc">{children}</span> : null}
      <span className="tbc-tag">TBC</span>
    </span>
  );
}

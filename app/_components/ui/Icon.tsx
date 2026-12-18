// One small, custom icon set: 20px grid, 1.5px stroke, square caps. Used only where an icon carries meaning.
type Name = 'arrow-right' | 'arrow-up-right' | 'check' | 'menu' | 'close' | 'mail' | 'calendar' | 'linkedin';

const paths: Record<Exclude<Name, 'linkedin'>, string> = {
  'arrow-right': 'M4 10h11M11 6l4 4-4 4',
  'arrow-up-right': 'M6 14l8-8M7 6h7v7',
  check: 'M4.5 10.5l3.5 3.5 7.5-8',
  menu: 'M3 6h14M3 10h14M3 14h14',
  close: 'M5 5l10 10M15 5L5 15',
  mail: 'M3 5.5h14v9H3zM3.5 6l6.5 5 6.5-5',
  calendar: 'M3.5 5h13v11.5h-13zM3.5 8.5h13M7 3v3.5M13 3v3.5',
};

export default function Icon({ name, className = 'h-5 w-5' }: { name: Name; className?: string }) {
  if (name === 'linkedin') {
    return (
      <svg viewBox="0 0 20 20" className={className} aria-hidden="true" fill="currentColor">
        <path d="M4.2 7.5h2.6V16H4.2zM5.5 3.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM8.5 7.5H11v1.2c.4-.7 1.3-1.4 2.7-1.4 2.8 0 3.3 1.8 3.3 4.2V16h-2.6v-4c0-1 0-2.2-1.4-2.2s-1.6 1-1.6 2.1V16H8.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" strokeLinejoin="miter">
      <path d={paths[name]} />
    </svg>
  );
}

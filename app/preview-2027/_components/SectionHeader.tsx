export default function SectionHeader({
  eyebrow, title, intro, tone = 'light', align = 'split',
}: { eyebrow: string; title: string; intro?: React.ReactNode; tone?: 'light' | 'dark'; align?: 'split' | 'stack' }) {
  const dark = tone === 'dark';
  return (
    <div className={align === 'split' ? 'grid gap-6 lg:grid-cols-12 lg:gap-10' : 'max-w-3xl'}>
      <div className={align === 'split' ? 'lg:col-span-6' : ''}>
        <p className={`t-eyebrow ${dark ? 'text-brand-300' : 'text-brand-600'}`}>{eyebrow}</p>
        <h2 className={`t-h2 mt-4 ${dark ? 'text-fg' : 'text-text'}`}>{title}</h2>
      </div>
      {intro ? (
        <div className={align === 'split' ? 'lg:col-span-5 lg:col-start-8 lg:pt-9' : 'mt-5'}>
          <p className={`t-lead ${dark ? 'text-fg-muted' : 'text-text-muted'}`}>{intro}</p>
        </div>
      ) : null}
    </div>
  );
}

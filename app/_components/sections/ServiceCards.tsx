import Link from 'next/link';
import Icon from '../ui/Icon';
import { SERVICES } from '../../_lib/content';

/** The four service pillars as linked cards. The first (OpenShift) is featured. */
export default function ServiceCards({ exclude }: { exclude?: string }) {
  const list = SERVICES.filter((s) => s.slug !== exclude);
  return (
    <ul className={`grid gap-4 md:grid-cols-2 lg:gap-5 ${list.length === 4 ? '' : 'lg:grid-cols-3'}`}>
      {list.map((s, i) => {
        const featured = i === 0 && !exclude;
        return (
          <li key={s.slug}>
            <Link
              href={s.path}
              className={`group flex h-full flex-col rounded-[10px] p-7 transition-colors lg:p-8 ${
                featured ? 'bg-indigo text-fg hover:bg-[#1f2a75]' : 'border border-line bg-white hover:border-brand-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`t-meta ${featured ? 'text-brand-300' : 'text-text-subtle'}`}>{String(SERVICES.indexOf(s) + 1).padStart(2, '0')}</span>
                {featured ? <span className="t-eyebrow rounded-[2px] border border-brand-300/40 px-2 py-1 text-brand-300">Start here</span> : null}
              </div>
              <h3 className={`t-h3 mt-8 ${featured ? 'text-fg' : 'text-text'}`}>{s.name}</h3>
              <p className={`t-body mt-3 ${featured ? 'text-fg-muted' : 'text-text-muted'}`}>{s.cardSummary}</p>
              <span className={`link-arrow mt-auto pt-6 ${featured ? 'text-brand-300' : 'text-brand-600'}`}>
                Learn more
                <Icon name="arrow-right" className="h-4 w-4" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

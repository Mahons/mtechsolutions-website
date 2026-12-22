import Link from 'next/link';
import Icon from '../ui/Icon';
import { FIXED_SCOPE_SERVICES } from '../../_lib/content';

/** The fixed-scope offers that have their own page. */
export default function OfferCards() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
      {FIXED_SCOPE_SERVICES.map((s) => (
        <li key={s.slug}>
          <Link href={s.path} className="flex h-full flex-col rounded-[10px] border border-line bg-white p-7 transition-colors hover:border-brand-600 lg:p-8">
            <h3 className="t-h3 text-text">{s.name}</h3>
            <p className="t-body mt-3 text-text-muted">{s.cardSummary}</p>
            <span className="link-arrow mt-auto pt-6 text-brand-600">Learn more <Icon name="arrow-right" className="h-4 w-4" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

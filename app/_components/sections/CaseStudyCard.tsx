import Link from 'next/link';
import Icon from '../ui/Icon';
import Rich from '../ui/Rich';
import type { CaseStudy } from '../../_lib/content';

export default function CaseStudyCard({ study, headingLevel = 'h3' }: { study: CaseStudy; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  return (
    <article className="relative flex h-full flex-col rounded-[10px] border border-line bg-white transition-colors hover:border-brand-600">
      <div className="border-b border-line px-7 py-4">
        <p className="t-eyebrow text-brand-600">{study.tags[0]}</p>
      </div>
      <div className="flex flex-1 flex-col px-7 pb-7 pt-6">
        <H className="t-h3 text-text">
          <Link href={`/case-studies/${study.slug}/`} className="after:absolute after:inset-0 hover:text-brand-600">
            {study.title}
          </Link>
        </H>
        <p className="t-body mt-3 text-text-muted"><Rich text={study.summary} /></p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
          {study.tags.map((t) => (
            <li key={t} className="t-meta rounded-[4px] bg-paper px-2.5 py-1 text-text-muted">{t}</li>
          ))}
        </ul>
        <span className="link-arrow mt-auto pt-7 text-brand-600" aria-hidden="true">
          Read the case study <Icon name="arrow-right" className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '../../_components/sections/PageHero';
import CaseStudyCard from '../../_components/sections/CaseStudyCard';
import CtaBand from '../../_components/sections/CtaBand';
import Icon from '../../_components/ui/Icon';
import Rich from '../../_components/ui/Rich';
import JsonLd from '../../_components/seo/JsonLd';
import { CASE_STUDIES, getCaseStudy, getService } from '../../_lib/content';
import { SITE, absoluteUrl } from '../../_lib/site';
import { pageMetadata } from '../../_lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => CASE_STUDIES.map((c) => ({ slug: c.slug }));

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: `Case study: ${c.title}`, description: c.metaDescription, path: `/case-studies/${c.slug}/`, type: 'article' });
}

export default async function CaseStudyPage({ params }: Params) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  const path = `/case-studies/${c.slug}/`;
  const services = c.services.map(getService).filter((s) => !!s);
  const others = [
    ...(c.related ?? []).map(getCaseStudy).filter((o) => !!o),
    ...CASE_STUDIES.filter((o) => o.slug !== c.slug && !c.related?.includes(o.slug)),
  ].slice(0, 2);

  const parts: { id: string; heading: string; body: React.ReactNode }[] = [
    { id: 'context', heading: 'Context', body: <p><Rich text={c.context} /></p> },
    { id: 'challenge', heading: 'Challenge', body: <p><Rich text={c.challenge} /></p> },
    { id: 'role', heading: 'My role', body: <p><Rich text={c.role} /></p> },
    { id: 'approach', heading: 'Approach', body: <p><Rich text={c.approach} /></p> },
    {
      id: 'outcomes',
      heading: 'Outcomes',
      body: (
        <ul className="space-y-3">
          {c.outcomes.map((o) => (
            <li key={o} className="flex gap-3">
              <Icon name="check" className="mt-1.5 h-4 w-4 shrink-0 text-brand-600" />
              <span><Rich text={o} /></span>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={`Case study · ${c.tags[0]}`}
        title={c.title}
        lead={<Rich text={c.summary} />}
        crumbs={[{ name: 'Case Studies', path: '/case-studies/' }, { name: c.title, path }]}
      />

      <article className="section bg-white" aria-labelledby="study-title">
        <h2 id="study-title" className="sr-only">{c.title}</h2>
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {parts.map((p, i) => (
              <section key={p.id} aria-labelledby={`${p.id}-h`} className={i ? 'mt-12 border-t border-line pt-12' : ''}>
                <h3 id={`${p.id}-h`} className="t-h3 text-text">{p.heading}</h3>
                <div className="t-body mt-4 max-w-[68ch] text-text-muted">{p.body}</div>
              </section>
            ))}
          </div>
          <aside className="lg:col-span-3 lg:col-start-10" aria-label="About this case study">
            <div className="rounded-[10px] border border-line bg-paper p-6 lg:sticky lg:top-24">
              <p className="t-eyebrow text-text-subtle">Topics</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {c.tags.map((t) => <li key={t} className="t-meta rounded-[4px] bg-white px-2.5 py-1 text-text-muted">{t}</li>)}
              </ul>
              <p className="t-eyebrow mt-7 text-text-subtle">Related services</p>
              <ul className="mt-3 space-y-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={s.path} className="link-arrow text-brand-600">
                      {s.name} <Icon name="arrow-right" className="h-4 w-4 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>

      <section className="section bg-paper" aria-labelledby="more-title">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="more-title" className="t-h2 text-text">More case studies</h2>
            <Link href="/case-studies/" className="link-arrow text-brand-600">All case studies <Icon name="arrow-right" className="h-4 w-4" /></Link>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {others.map((o) => <li key={o.slug}><CaseStudyCard study={o} /></li>)}
          </ul>
        </div>
      </section>

      <CtaBand heading="Facing a similar platform problem? Let’s talk it through." />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: c.title,
          description: c.metaDescription,
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          image: absoluteUrl('/og-image.png'),
          author: { '@id': `${SITE.url}/about/#stephen-mahon` },
          publisher: { '@id': `${SITE.url}/#organisation` },
          about: c.tags,
        }}
      />
    </>
  );
}

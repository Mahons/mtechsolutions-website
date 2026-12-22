import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '../../_components/sections/PageHero';
import CtaBand from '../../_components/sections/CtaBand';
import CaseStudyCard from '../../_components/sections/CaseStudyCard';
import ServiceCards from '../../_components/sections/ServiceCards';
import ButtonLink from '../../_components/ui/ButtonLink';
import Icon from '../../_components/ui/Icon';
import Rich from '../../_components/ui/Rich';
import JsonLd from '../../_components/seo/JsonLd';
import { FIXED_SCOPE_SERVICES, SERVICES, getCaseStudy, getService } from '../../_lib/content';
import { SITE, absoluteUrl } from '../../_lib/site';
import { pageMetadata } from '../../_lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => [...SERVICES, ...FIXED_SCOPE_SERVICES].map((s) => ({ slug: s.slug }));

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: s.path });
}

export default async function ServicePage({ params }: Params) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.relatedCaseStudies.map(getCaseStudy).filter((c) => !!c);

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.h1} lead={s.lead} crumbs={[{ name: 'Services', path: '/services/' }, { name: s.name, path: s.path }]}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={s.primaryCta.href} size="lg" icon={s.primaryCta.href === SITE.calendly ? 'calendar' : undefined}>{s.primaryCta.label}</ButtonLink>
          {s.primaryCta.href === SITE.calendly ? (
            <ButtonLink href="/case-studies/" variant="secondary-dark" size="lg">See case studies</ButtonLink>
          ) : (
            <ButtonLink href={SITE.calendly} variant="secondary-dark" size="lg">Book a 30-minute call</ButtonLink>
          )}
        </div>
      </PageHero>

      {/* Context sections that come before the audience (e.g. "Why it matters now") */}
      {s.slug === 'devsecops' && s.sections ? (
        <section className="section bg-white pb-0 lg:pb-0" aria-labelledby="why-title">
          <div className="container-x grid gap-6 lg:grid-cols-12">
            <h2 id="why-title" className="t-h2 text-text lg:col-span-5">{s.sections[0].heading}</h2>
            <div className="t-lead space-y-4 text-text-muted lg:col-span-6 lg:col-start-7">
              {s.sections[0].paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section bg-white" aria-labelledby="audience-title">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="t-eyebrow text-brand-600">Who this is for</p>
            <h2 id="audience-title" className="sr-only">Who this is for</h2>
            <ul className="mt-6 space-y-4">
              {s.audience.map((a) => (
                <li key={a} className="t-body flex gap-3 text-text">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          {s.problems ? (
            <div>
              <p className="t-eyebrow text-brand-600">{s.problemsHeading}</p>
              <h2 className="sr-only">{s.problemsHeading}</h2>
              <ul className="mt-6 space-y-4 border-l border-line pl-6">
                {s.problems.map((p) => <li key={p} className="t-body text-text-muted">{p}</li>)}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section bg-paper" aria-labelledby="offers-title">
        <div className="container-x">
          <h2 id="offers-title" className="t-h2 text-text">{s.offersHeading}</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {s.offers.map((o, i) => (
              <li key={o.title} className={`rounded-[10px] p-7 ${i === 0 && s.slug === 'openshift' ? 'bg-indigo text-fg md:col-span-2 lg:col-span-1' : 'border border-line bg-white'}`}>
                <h3 className={`t-h4 ${i === 0 && s.slug === 'openshift' ? 'text-fg' : 'text-text'}`}>{o.title}</h3>
                <p className={`t-body mt-3 ${i === 0 && s.slug === 'openshift' ? 'text-fg-muted' : 'text-text-muted'}`}><Rich text={o.body} /></p>
                {o.link ? (
                  <Link href={o.link.href} className={`link-arrow mt-5 ${i === 0 && s.slug === 'openshift' ? 'text-brand-300 hover:text-fg' : 'text-brand-600'}`}>
                    {o.link.label} <Icon name="arrow-right" className="h-4 w-4 shrink-0" />
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {s.process ? (
        <section className="section bg-white" aria-labelledby="process-title">
          <div className="container-x">
            <h2 id="process-title" className="t-h2 text-text">How an engagement works</h2>
            <ol className="mt-10 grid gap-px overflow-hidden rounded-[10px] border border-line bg-line md:grid-cols-3">
              {s.process.map((p, i) => (
                <li key={p.title} className="bg-white p-7">
                  <span className="t-meta text-brand-600">Step {i + 1}</span>
                  <h3 className="t-h4 mt-3 text-text">{p.title}</h3>
                  <p className="t-small mt-2 text-text-muted">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {s.sections && s.slug !== 'devsecops'
        ? s.sections.map((sec, i) => (
            // The first section keeps its own top padding when it follows a tinted section directly.
            <section key={sec.heading} className={`section bg-white ${i === 0 && !s.process ? '' : 'pt-0 lg:pt-0'}`} aria-label={sec.heading}>
              <div className={`container-x grid gap-6 lg:grid-cols-12 ${i === 0 && !s.process ? '' : 'border-t border-line pt-12 lg:pt-16'}`}>
                <h2 className="t-h2 text-text lg:col-span-5">{sec.heading}</h2>
                <div className="t-lead space-y-4 text-text-muted lg:col-span-6 lg:col-start-7">
                  {sec.paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}
                  {sec.link ? (
                    <Link href={sec.link.href} className="link-arrow text-brand-600">
                      {sec.link.label} <Icon name="arrow-right" className="h-4 w-4 shrink-0" />
                    </Link>
                  ) : null}
                </div>
              </div>
            </section>
          ))
        : null}

      {s.engagements ? (
        <section className="section bg-white pt-0 lg:pt-0" aria-labelledby="engagement-title">
          <div className="container-x border-t border-line pt-12 lg:pt-16">
            <h2 id="engagement-title" className="t-h2 text-text">Engagement options</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-5">
              {s.engagements.map((e) => (
                <li key={e.title} className="rounded-[10px] border border-line p-7">
                  <h3 className="t-h4 text-text">{e.title}</h3>
                  <p className="t-body mt-2 text-text-muted"><Rich text={e.body} /></p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {related.length ? (
        <section className="section bg-paper" aria-labelledby="related-title">
          <div className="container-x">
            <p className="t-eyebrow text-brand-600">Related work</p>
            <h2 id="related-title" className="t-h2 mt-4 text-text">Case studies</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-5">
              {related.map((c) => <li key={c.slug}><CaseStudyCard study={c} /></li>)}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section bg-white" aria-labelledby="other-title">
        <div className="container-x">
          <p className="t-lead mb-16 max-w-3xl border-l-2 border-brand-600 pl-6 text-text-muted">
            You work directly with{' '}
            <Link href="/about/" className="font-semibold text-brand-600 underline underline-offset-4">Stephen Mahon, OpenShift and platform architect</Link>,
            based in Dublin and working with clients in Ireland, the UK, across Europe and worldwide.
          </p>
          <h2 id="other-title" className="t-h2 text-text">Other services</h2>
          <div className="mt-10"><ServiceCards exclude={s.slug} /></div>
        </div>
      </section>

      <CtaBand heading={s.closingHeading} primary={s.primaryCta.href === SITE.calendly ? undefined : s.primaryCta} secondary={s.primaryCta.href === SITE.calendly ? undefined : { label: 'Book a 30-minute call', href: SITE.calendly }} />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.name,
          serviceType: s.name,
          description: s.metaDescription,
          url: absoluteUrl(s.path),
          provider: { '@id': `${SITE.url}/#organisation` },
          areaServed: 'Worldwide',
        }}
      />
    </>
  );
}

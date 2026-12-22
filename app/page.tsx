import type { Metadata } from 'next';
import Link from 'next/link';
import ButtonLink from './_components/ui/ButtonLink';
import Icon from './_components/ui/Icon';
import Rich from './_components/ui/Rich';
import SectionHeader from './_components/ui/SectionHeader';
import ServiceCards from './_components/sections/ServiceCards';
import CapabilityMap from './_components/sections/CapabilityMap';
import Credentials from './_components/sections/Credentials';
import CaseStudyCard from './_components/sections/CaseStudyCard';
import EngagementSteps from './_components/sections/EngagementSteps';
import CtaBand from './_components/sections/CtaBand';
import { CASE_STUDIES, HOME_FEATURED_CASE_STUDIES, PROFILE } from './_lib/content';
import { SITE } from './_lib/site';
import { pageMetadata } from './_lib/seo';

export const metadata: Metadata = pageMetadata({
  description: 'Pragmatic platform architecture, specialising in Red Hat OpenShift. Principal-led consulting for enterprise and public-sector organisations. Dublin.',
  path: '/',
});

const ENGAGEMENTS = [
  { name: 'Architecture assessment', terms: 'Fixed scope · 5 to 8 days over 3 to 4 weeks, one round of revisions included', body: 'A review of your platform’s design, security and operations, ending in a prioritised, costed roadmap.', cta: { label: 'Request an assessment', href: '/contact/?enquiry=assessment' }, primary: true },
  { name: 'Architecture advisory', terms: 'Retainer · typically 1 to 2 days a month', body: 'Ongoing senior input for your platform team: design reviews, upgrade planning and the decisions that are hard to reverse.', cta: { label: 'Discuss advisory', href: '/contact/?enquiry=consulting' } },
  { name: 'Focused design work', terms: 'Defined scope · a few days at a time', body: 'A design review, a target architecture or a hands-on block of build work with your team, directly or through a delivery partner.', cta: { label: 'Check availability', href: '/contact/?enquiry=contract' } },
];

export default function HomePage() {
  const featured = HOME_FEATURED_CASE_STUDIES.map((s) => CASE_STUDIES.find((c) => c.slug === s)!).filter(Boolean);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950 text-fg" aria-labelledby="hero-title">
        <div className="grid-plane pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-x relative grid gap-12 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="t-eyebrow text-brand-300">Principal-led technology architecture · Dublin</p>
            <h1 id="hero-title" className="t-display mt-5 max-w-[18ch]">Pragmatic platform architecture, specialising in Red Hat OpenShift.</h1>
            <p className="t-lead mt-6 max-w-[38rem] text-fg-muted">
              I help enterprise and public-sector organisations design, build and secure the platforms their engineering teams depend on, from the first OpenShift cluster to a governed, self-service engineering capability.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={SITE.calendly} size="lg" icon="calendar">Book a 30-minute architecture call</ButtonLink>
              <ButtonLink href="/services/openshift/" variant="secondary-dark" size="lg">See services</ButtonLink>
            </div>
            <p className="t-small mt-5 flex items-center gap-2 text-fg-muted">
              <span className="h-2 w-2 shrink-0 rounded-full bg-go" aria-hidden="true" />
              <span><Rich text={PROFILE.availability} /></span>
            </p>
          </div>

          <aside className="lg:col-span-5 lg:pt-3" aria-labelledby="start-here">
            <div className="rounded-[10px] border border-ink-700 bg-ink-900/80">
              <div className="flex items-center justify-between border-b border-ink-700 px-6 py-4">
                <span className="t-eyebrow text-fg-subtle">Start here</span>
                <span className="t-meta text-brand-300" aria-hidden="true">01</span>
              </div>
              <div className="px-6 py-6">
                <h2 id="start-here" className="t-h3 text-fg">OpenShift Architecture Assessment</h2>
                <dl className="mt-5 divide-y divide-ink-700 border-y border-ink-700">
                  {[
                    ['Format', 'Fixed scope, remote'],
                    ['Effort', '5 to 8 days over 3 to 4 weeks, including one round of revisions'],
                    ['Needs', 'Time with your platform and security teams'],
                    ['Covers', 'Clusters, multi-cluster, GitOps, security, identity, operations'],
                    ['You get', 'A prioritised, costed roadmap'],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
                      <dt className="t-meta text-fg-subtle">{k}</dt>
                      <dd className="t-small text-fg"><Rich text={v} /></dd>
                    </div>
                  ))}
                </dl>
                <Link href="/services/openshift/" className="link-arrow mt-6 text-brand-300 hover:text-fg">
                  About the assessment <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
        <div className="relative border-t border-ink-700">
          <ul className="container-x grid grid-cols-1 gap-y-3 py-6 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
<<<<<<< HEAD
            {['25 years in technology', 'Nearly 20 years delivering for a national policing service', 'Overall winner, Ireland eGovernment Awards 2011 and 2017', 'Red Hat Ready Partner'].map((t) => (
=======
            {['25 years in technology', 'Nearly 20 years delivering for a large public sector organisation', 'Overall winner, Ireland eGovernment Awards 2011 and 2017', 'Red Hat Ready Partner'].map((t) => (
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
              <li key={t} className="t-small flex items-start gap-3 text-fg-muted">
                <span className="mt-2.5 h-px w-4 shrink-0 bg-brand-500" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The problem */}
      <section className="section bg-white" aria-labelledby="problem-title">
        <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="t-eyebrow text-brand-600">The problem</p>
            <h2 id="problem-title" className="t-h2 mt-4 text-text">Enterprise platforms fail at the joins.</h2>
          </div>
          <div className="t-lead space-y-5 text-text-muted lg:col-span-6 lg:col-start-7 lg:pt-9">
            <p>Most organisations already own capable products: a container platform, a pipeline tool, a code scanner, an artefact repository, an identity provider. The hard part is making them work as one engineering capability that is secure, auditable and actually used by delivery teams.</p>
            <p>That integration work is where I have spent most of my career.</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-paper" aria-labelledby="services-title">
        <div className="container-x">
          <SectionHeader id="services-title" eyebrow="Services" title="Four areas of specialist consulting." intro="Each service has a clear scope and a defined output, so you know what you are buying before work starts." />
          <div className="mt-12 lg:mt-16"><ServiceCards /></div>
        </div>
      </section>

      {/* Technology expertise */}
      <section className="section bg-ink-950 text-fg" aria-labelledby="expertise-title">
        <div className="container-x">
          <SectionHeader id="expertise-title" tone="dark" eyebrow="Technology expertise" title="One architect across the whole platform." intro="Platforms usually fail at the hand-offs between teams and tools. I work across every layer, so the design holds together from cluster to developer." />
          <div className="mt-12 lg:mt-16"><CapabilityMap /></div>
        </div>
      </section>

      {/* Experience and credibility */}
      <section className="section bg-white" aria-labelledby="experience-title">
        <div className="container-x">
<<<<<<< HEAD
          <SectionHeader id="experience-title" eyebrow="Experience" title="Experience from a security-critical public-sector environment." intro="For nearly 20 years I have designed and delivered enterprise systems for a national policing service, where vetting, audit, sensitive data and long-lived systems are everyday constraints." />
=======
          <SectionHeader id="experience-title" eyebrow="Experience" title="Experience from a security-critical public-sector environment." intro="For nearly 20 years I have designed and delivered enterprise systems for a large public sector organisation, where security, audit, sensitive data and long-lived systems are everyday constraints." />
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
          <div className="mt-12 lg:mt-16"><Credentials /></div>
        </div>
      </section>

      {/* Case studies */}
      <section className="section bg-paper" aria-labelledby="cases-title">
        <div className="container-x">
          <SectionHeader id="cases-title" eyebrow="Case studies" title="Recent platform work." intro="Described at the level I am able to share, without internal system or security details." />
          <ul className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
            {featured.map((c) => <li key={c.slug}><CaseStudyCard study={c} /></li>)}
          </ul>
          <ButtonLink href="/case-studies/" variant="arrow" className="mt-8 text-brand-600">See all case studies</ButtonLink>
        </div>
      </section>

      {/* Ways to work together */}
      <section className="section bg-white" aria-labelledby="engage-title">
        <div className="container-x">
          <SectionHeader id="engage-title" eyebrow="Ways to work together" title="Start small, with a clear output." intro="Assess, then design, then build and hand over. Your team owns the platform at the end." />
          <div className="mt-12 lg:mt-16"><EngagementSteps /></div>
          <ul className="mt-6 grid gap-4 lg:grid-cols-3 lg:gap-5">
            {ENGAGEMENTS.map((o) => (
              <li key={o.name} className={`flex flex-col rounded-[10px] p-7 lg:p-8 ${o.primary ? 'bg-ink-950 text-fg' : 'border border-line bg-white'}`}>
                <p className={`t-meta ${o.primary ? 'text-brand-300' : 'text-text-subtle'}`}><Rich text={o.terms} /></p>
                <h3 className={`t-h3 mt-4 ${o.primary ? 'text-fg' : 'text-text'}`}>{o.name}</h3>
                <p className={`t-body mb-8 mt-3 ${o.primary ? 'text-fg-muted' : 'text-text-muted'}`}>{o.body}</p>
                <ButtonLink href={o.cta.href} variant={o.primary ? 'primary' : 'secondary-light'} className="mt-auto self-start">{o.cta.label}</ButtonLink>
              </li>
            ))}
          </ul>
          <p className="t-small mt-6 text-text-subtle">I do not publish prices. Every engagement starts with a written scope and a fixed quote or day rate.</p>
        </div>
      </section>

      {/* About teaser */}
      <section className="section bg-paper" aria-labelledby="about-title">
        <div className="container-x max-w-4xl">
          <p className="t-eyebrow text-brand-600">About</p>
          <h2 id="about-title" className="t-h2 mt-4 text-text">Stephen Mahon, Principal Architect.</h2>
          <p className="t-lead mt-6 text-text-muted">
<<<<<<< HEAD
            I have spent 25 years in technology, nearly 20 of them delivering enterprise systems for a national policing service. I work as a pragmatic architect: the simplest design that will survive audit, scale and the team that has to run it.
=======
            I have spent 25 years in technology, nearly 20 of them delivering enterprise systems for a large public sector organisation. I work as a pragmatic architect: the simplest design that will survive audit, scale and the team that has to run it.
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
          </p>
          <ButtonLink href="/about/" variant="arrow" className="mt-8 text-brand-600">More about me</ButtonLink>
        </div>
      </section>

      <CtaBand heading="Planning, scaling or rescuing an OpenShift platform? Let’s talk it through." />
    </>
  );
}

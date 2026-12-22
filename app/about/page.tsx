import type { Metadata } from 'next';
import PageHero from '../_components/sections/PageHero';
import CtaBand from '../_components/sections/CtaBand';
import ButtonLink from '../_components/ui/ButtonLink';
import Icon from '../_components/ui/Icon';
import Rich from '../_components/ui/Rich';
import JsonLd from '../_components/seo/JsonLd';
import { AWARDS, PROFILE } from '../_lib/content';
import { SITE } from '../_lib/site';
import { pageMetadata, personSchema } from '../_lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About Stephen Mahon, Principal Architect',
<<<<<<< HEAD
  description: '25 years in technology, nearly 20 delivering enterprise systems for a national policing service. Two-time overall eGovernment Award winner.',
=======
  description: '25 years in technology, nearly 20 delivering enterprise systems for a large public sector organisation. Two-time overall eGovernment Award winner.',
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
  path: '/about/',
  type: 'profile',
});

const PRINCIPLES = [
  { title: 'Pragmatic', body: 'I choose the simplest design that will survive audit, scale and the team that has to run it.' },
  { title: 'Hands-on', body: 'The architect you speak to is the architect who does the work. There is no bench of juniors behind me.' },
  { title: 'Built to hand over', body: 'Your team should be able to run and extend the platform without me. Documentation and knowledge transfer are part of the job, not an extra.' },
  { title: 'Candid', body: 'If OpenShift, or any tool, is not the right answer for your problem, I will tell you.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Stephen Mahon, Principal Architect."
<<<<<<< HEAD
        lead="I am a Principal Software Architect with around 25 years in technology. For nearly 20 of those years I have designed and delivered enterprise solutions for a national policing service, an environment where security, audit and long-lived systems are part of every decision."
=======
        lead="I am a Principal Software Architect with around 25 years in technology. For nearly 20 of those years I have designed and delivered enterprise solutions for a large public sector organisation, an environment where security, audit and long-lived systems are part of every decision."
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
        crumbs={[{ name: 'About', path: '/about/' }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={SITE.calendly} size="lg" icon="calendar">Book a 30-minute architecture call</ButtonLink>
          <ButtonLink href={SITE.linkedinPerson} variant="secondary-dark" size="lg" icon="linkedin">Connect on LinkedIn</ButtonLink>
        </div>
      </PageHero>

      <section className="section bg-white" aria-labelledby="what-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="t-eyebrow text-brand-600">What I do</p>
            <h2 id="what-title" className="t-h2 mt-4 text-text">Where architecture meets delivery.</h2>
            <div className="t-body mt-6 max-w-[68ch] space-y-4 text-text-muted">
              <p>My work sits where architecture meets delivery: enterprise platform architecture, technology strategy, engineering transformation and technical delivery leadership.</p>
              <p>Much of it has been about integration. Large organisations rarely lack tools. They lack a way to make a container platform, pipelines, code quality and security scanning, artefact management and identity work together as one engineering capability. I have spent years doing exactly that, in a setting where getting it wrong is not an option.</p>
            </div>
          </div>
          <figure className="lg:col-span-4 lg:col-start-9">
            {/* Replace with the supplied portrait (next/image, explicit width and height) once available. */}
            <div className="flex aspect-[4/5] w-full max-w-[22rem] items-center justify-center rounded-[10px] border border-dashed border-line bg-paper" role="img" aria-label="Portrait of Stephen Mahon, to be supplied">
              <span className="font-display text-5xl font-semibold text-text-subtle" aria-hidden="true">SM</span>
            </div>
            <figcaption className="t-small mt-3 text-text-subtle"><Rich text="[CONFIRM: portrait to be supplied]" /></figcaption>
          </figure>
        </div>
      </section>

      <section className="section bg-paper" aria-labelledby="how-title">
        <div className="container-x">
          <p className="t-eyebrow text-brand-600">How I work</p>
          <h2 id="how-title" className="t-h2 mt-4 text-text">Four principles I hold myself to.</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="rounded-[10px] border border-line bg-white p-7">
                <h3 className="t-h4 text-text">{p.title}</h3>
                <p className="t-body mt-3 text-text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="recognition-title">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <p className="t-eyebrow text-brand-600">Recognition</p>
            <h2 id="recognition-title" className="t-h2 mt-4 text-text">Two overall Ireland eGovernment Awards.</h2>
            <ul className="mt-8 space-y-6">
              {AWARDS.map((a) => (
                <li key={a.year} className="flex gap-5 border-l-2 border-brand-600 pl-5">
                  <span className="t-meta pt-1 text-text-subtle">{a.year}</span>
                  <div>
                    <p className="t-body font-semibold text-text">{a.title}, for {a.project}.</p>
                    <p className="t-small mt-1 text-text-muted">{a.extra}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-12">
            <div>
              <h2 className="t-h3 text-text">MTechSolutions</h2>
              <p className="t-body mt-4 text-text-muted">
                <Rich text={`MTechSolutions is the trading name of my consulting company, ${SITE.legalName}, established in 2007 and registered in Ireland, ${PROFILE.companyNumber}. It is a Red Hat Ready Partner. I work with clients directly and through delivery partners and Red Hat partners, remotely with clients worldwide and on site in Ireland.`} />
              </p>
            </div>
            <div>
              <h2 className="t-h3 text-text">Outside work</h2>
              <p className="t-body mt-4 text-text-muted">
                <Rich text="I coach the Raheny United FC under-12 girls’ team, which MTechSolutions is proud to sponsor." />
              </p>
            </div>
            <a href={SITE.linkedinPerson} target="_blank" rel="noopener noreferrer" className="link-arrow text-brand-600">
              <Icon name="linkedin" className="h-4 w-4" /> Full career history on LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <CtaBand heading="Want a second opinion on your platform? Let’s talk." />
      <JsonLd data={personSchema} />
    </>
  );
}

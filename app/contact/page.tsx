import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageHero from '../_components/sections/PageHero';
import ContactForm from '../_components/contact/ContactForm';
import CalendlyEmbed from '../_components/contact/CalendlyEmbed';
import ButtonLink from '../_components/ui/ButtonLink';
import Icon from '../_components/ui/Icon';
import Rich from '../_components/ui/Rich';
import { PROFILE } from '../_lib/content';
import { SITE } from '../_lib/site';
import { pageMetadata } from '../_lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Contact an OpenShift Architect',
  description: 'Book a 30-minute architecture call or send an enquiry about OpenShift, platform engineering or DevSecOps work. Replies within one working day.',
  path: '/contact/',
});

const NEXT_STEPS = [
  { title: 'A 30-minute call', body: 'We talk through your platform, your constraints and what you need.' },
  { title: 'A short written scope', body: 'What I would look at, how long it would take and what you would get, sent within three working days of the call.' },
  { title: 'A fixed quote or day rate', body: 'No obligation to go ahead.' },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your platform."
        lead="The quickest way to start is a 30-minute call. It is a technical conversation with me, not a sales call, so bring the hard questions."
        crumbs={[{ name: 'Contact', path: '/contact/' }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#book" size="lg" icon="calendar">Book a 30-minute architecture call</ButtonLink>
          <ButtonLink href={`mailto:${SITE.email}`} variant="secondary-dark" size="lg" icon="mail">Email {SITE.email}</ButtonLink>
        </div>
      </PageHero>

      <section className="section bg-white" aria-labelledby="next-title">
        <div className="container-x">
          <p className="t-eyebrow text-brand-600">What happens next</p>
          <h2 id="next-title" className="t-h2 mt-4 text-text">Three steps, no obligation.</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {NEXT_STEPS.map((s, i) => (
              <li key={s.title} className="rounded-[10px] border border-line p-7">
                <span className="t-meta text-brand-600">0{i + 1}</span>
                <h3 className="t-h4 mt-3 text-text">{s.title}</h3>
                <p className="t-body mt-2 text-text-muted"><Rich text={s.body} /></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="book" className="section bg-paper" aria-labelledby="book-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="book-title" className="t-h2 text-text">Book a call</h2>
            <div className="mt-6"><CalendlyEmbed /></div>
          </div>
          <div className="lg:col-span-5">
            <h2 id="message-title" className="t-h2 text-text">Or send a message</h2>
            <p className="t-body mt-3 text-text-muted">I reply to every enquiry personally, within one working day.</p>
            <div className="mt-6 rounded-[10px] border border-line bg-white p-6 sm:p-7">
              <noscript>
                <p className="t-body mb-4 text-text">
                  This form needs JavaScript. Please email me at <a href={`mailto:${SITE.email}`} className="font-semibold text-brand-600 underline">{SITE.email}</a> instead.
                </p>
              </noscript>
              <Suspense fallback={<p className="t-small text-text-muted" role="status">Loading the form…</p>}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="partners-title">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <p className="t-eyebrow text-brand-600">For delivery partners and agencies</p>
            <h2 id="partners-title" className="t-h3 mt-4 text-text">Need a senior OpenShift or platform architect for a client?</h2>
            <p className="t-body mt-4 text-text-muted">Email me with the scope, dates and location. I take short or part-time engagements, work through my limited company and can send a CV on request.</p>
            <p className="t-body mt-4 font-semibold text-text"><Rich text={PROFILE.availability} /></p>
          </div>
          <div>
            <h2 className="t-h3 text-text">Details</h2>
            <ul className="t-body mt-4 space-y-3 text-text-muted">
              <li className="flex gap-3"><Icon name="mail" className="mt-1 h-4 w-4 shrink-0 text-brand-600" /><a href={`mailto:${SITE.email}`} className="text-brand-600 underline">{SITE.email}</a></li>
              <li className="flex gap-3">
                <Icon name="linkedin" className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                <a href={SITE.linkedinPerson} target="_blank" rel="noopener noreferrer" className="text-brand-600 underline">
                  linkedin.com/in/stephenmahon<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>Based in Dublin, Ireland. Working on site in Ireland, and remotely with clients in the UK, across Europe and worldwide.</li>
              <li><Rich text={`${SITE.name} is a business name of ${SITE.legalName}, registered in Ireland, ${PROFILE.companyNumber}. Registered office: ${PROFILE.registeredOffice}.`} /></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

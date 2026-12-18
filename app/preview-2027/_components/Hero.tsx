import Icon from './Icon';
import Tbc from './Tbc';
import { CALENDLY } from './content';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink-950 text-fg">
      <div className="grid-plane pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative grid gap-12 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="t-eyebrow text-brand-300">Principal-led platform architecture · Dublin</p>
          <h1 className="t-display mt-5 max-w-[18ch] text-fg">
            Pragmatic platform architecture, specialising in Red Hat OpenShift.
          </h1>
          <p className="t-lead mt-6 max-w-[38rem] text-fg-muted">
            I help enterprise and public-sector organisations design, build and secure OpenShift platforms, from
            first cluster to a self-service engineering platform your teams actually use.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
              <Icon name="calendar" />
              Book a 30-minute architecture call
            </a>
            <a href="#services" className="btn btn-secondary-dark btn-lg">See services</a>
          </div>
          <p className="t-small mt-5 flex items-center gap-2 text-fg-muted">
            <span className="h-2 w-2 rounded-full bg-go" aria-hidden="true" />
            <Tbc note="Only show if kept up to date">Available for new engagements from February 2027</Tbc>
          </p>
        </div>

        {/* Entry offer: the easiest first purchase, shown as a spec sheet rather than an image */}
        <aside className="lg:col-span-5 lg:pt-3" aria-label="Start here">
          <div className="rounded-[10px] border border-ink-700 bg-ink-900/80">
            <div className="flex items-center justify-between border-b border-ink-700 px-6 py-4">
              <span className="t-eyebrow text-fg-subtle">Start here</span>
              <span className="t-meta text-brand-300">01</span>
            </div>
            <div className="px-6 py-6">
              <h2 className="t-h3 text-fg">OpenShift Architecture Assessment</h2>
              <dl className="mt-5 divide-y divide-ink-700 border-y border-ink-700">
                {[
                  ['Format', 'Fixed scope, remote'],
                  ['Duration', '2 to 4 weeks'],
                  ['Covers', 'Clusters, ACM, GitOps, security, identity, operations'],
                  ['You get', 'A prioritised, costed roadmap'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
                    <dt className="t-meta text-fg-subtle">{k}</dt>
                    <dd className="t-small text-fg">{v}</dd>
                  </div>
                ))}
              </dl>
              <a href="#engagements" className="link-arrow mt-6 text-brand-300 hover:text-fg">
                Request an assessment <Icon name="arrow-right" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </aside>
      </div>

      <div className="relative border-t border-ink-700">
        <ul className="container-x grid grid-cols-1 gap-y-3 py-6 sm:grid-cols-3 sm:gap-x-8">
          {[
            '25 years in enterprise technology',
            'Nearly 20 years on critical public-service systems',
            'Red Hat Ready Partner',
          ].map((t) => (
            <li key={t} className="t-small flex items-center gap-3 text-fg-muted">
              <span className="h-px w-4 bg-brand-500" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

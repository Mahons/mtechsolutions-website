import Icon from './Icon';
import SectionHeader from './SectionHeader';
import Tbc from './Tbc';
import { CALENDLY, EMAIL } from './content';

const steps = [
  { n: '1', title: 'Assess', text: 'Understand the current platform, the constraints and what matters most.' },
  { n: '2', title: 'Design', text: 'Agree a target architecture and a roadmap you can fund in stages.' },
  { n: '3', title: 'Build and hand over', text: 'Deliver it with your team. Your team owns the platform at the end.' },
];

const options = [
  {
    name: 'Architecture assessment',
    for: 'platform owners and public-sector IT leads',
    terms: 'Fixed scope · 2 to 4 weeks',
    gets: ['Review of design, security and operations', 'Findings report and briefing', 'Prioritised, costed roadmap'],
    cta: { label: 'Request an assessment', href: `mailto:${EMAIL}?subject=OpenShift%20architecture%20assessment` },
    primary: true,
  },
  {
    name: 'Platform delivery and advisory',
    for: 'teams building or scaling a platform',
    terms: 'Time and materials · 3 to 12 months',
    gets: ['Hands-on architecture and build', 'GitOps, pipelines and supply chain controls', 'Runbooks and handover to your team'],
    cta: { label: 'Discuss a platform', href: CALENDLY },
  },
  {
    name: 'Principal Architect contract',
    for: 'organisations and delivery partners',
    terms: 'Contract · 6 months or longer',
    gets: ['Senior architect on your programme', 'Works inside your team or a partner’s', 'CV and references on request'],
    cta: { label: 'Check availability', href: `mailto:${EMAIL}?subject=Contract%20availability` },
  },
];

export default function Engagements() {
  return (
    <section id="engagements" className="section bg-white">
      <div className="container-x">
        <SectionHeader
          eyebrow="Engagement options"
          title="Start small, with a clear output. Scale only if it is working."
        />

        <ol className="mt-12 grid gap-px overflow-hidden rounded-[10px] border border-line bg-line md:grid-cols-3 lg:mt-16">
          {steps.map((s) => (
            <li key={s.n} className="bg-white p-7">
              <span className="t-meta text-brand-600">Step {s.n}</span>
              <h3 className="t-h4 mt-3 text-text">{s.title}</h3>
              <p className="t-small mt-2 text-text-muted">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {options.map((o) => (
            <article key={o.name} className={`flex flex-col rounded-[10px] p-7 lg:p-8 ${o.primary ? 'bg-ink-950 text-fg' : 'border border-line bg-white'}`}>
              <p className={`t-meta ${o.primary ? 'text-brand-300' : 'text-text-subtle'}`}>{o.terms} <Tbc /></p>
              <h3 className={`t-h3 mt-4 ${o.primary ? 'text-fg' : 'text-text'}`}>{o.name}</h3>
              <p className={`t-small mt-1 ${o.primary ? 'text-fg-muted' : 'text-text-muted'}`}>For {o.for}</p>
              <ul className="mb-8 mt-6 space-y-3">
                {o.gets.map((g) => (
                  <li key={g} className={`t-body flex gap-3 ${o.primary ? 'text-fg' : 'text-text'}`}>
                    <Icon name="check" className={`mt-1 h-4 w-4 shrink-0 ${o.primary ? 'text-brand-300' : 'text-brand-600'}`} />
                    {g}
                  </li>
                ))}
              </ul>
              <a
                href={o.cta.href}
                {...(o.cta.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`btn mt-auto self-start ${o.primary ? 'btn-primary' : 'btn-secondary-light'}`}
              >
                {o.cta.label}
              </a>
            </article>
          ))}
        </div>
        <p className="t-small mt-6 text-text-subtle">Prices are not published. Every engagement starts with a scope and a fixed quote or day rate.</p>
      </div>
    </section>
  );
}

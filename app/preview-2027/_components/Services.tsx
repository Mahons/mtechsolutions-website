import Icon from './Icon';
import SectionHeader from './SectionHeader';
import { services } from './content';

export default function Services() {
  const [first, ...rest] = services;
  return (
    <section id="services" className="section bg-paper">
      <div className="container-x">
        <SectionHeader
          eyebrow="Services"
          title="Five ways to work together, starting with a fixed-scope assessment."
          intro="Each service has a clear scope and a defined output, so you know what you are buying before work starts."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {/* Featured card: the entry offer, on the secondary brand colour */}
          <article className="flex flex-col rounded-[10px] bg-indigo p-7 text-fg md:col-span-2 lg:col-span-1 lg:row-span-2 lg:p-8">
            <div className="flex items-center justify-between">
              <span className="t-meta text-brand-300">{first.n}</span>
              <span className="t-eyebrow rounded-[2px] border border-brand-300/40 px-2 py-1 text-brand-300">Start here</span>
            </div>
            <h3 className="t-h3 mt-10 lg:mt-auto">{first.title}</h3>
            <p className="t-body mt-3 text-fg-muted">{first.line}</p>
            <dl className="mt-6 space-y-2 border-t border-white/15 pt-5">
              <div><dt className="sr-only">Format</dt><dd className="t-meta text-fg">{first.format}</dd></div>
              <div><dt className="sr-only">Outcome</dt><dd className="t-meta text-fg-muted">{first.outcome}</dd></div>
            </dl>
            <a href="#engagements" className="btn btn-primary mt-7 self-start">
              Request an assessment <Icon name="arrow-right" className="h-4 w-4" />
            </a>
          </article>

          {rest.map((s) => (
            <article key={s.n} className="group flex flex-col rounded-[10px] border border-line bg-white p-7 transition-colors hover:border-brand-600 lg:p-8">
              <span className="t-meta text-text-subtle">{s.n}</span>
              <h3 className="t-h3 mt-6 text-text">{s.title}</h3>
              <p className="t-body mt-3 text-text-muted">{s.line}</p>
              <div className="mt-auto flex flex-col items-start gap-3 pt-6">
                <span className="t-meta text-text-subtle">{s.format}</span>
                <a href="#contact" className="link-arrow text-brand-600" aria-label={`Learn more about ${s.title}`}>
                  Learn more <Icon name="arrow-right" className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

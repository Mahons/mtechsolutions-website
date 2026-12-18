import Image from 'next/image';
import SectionHeader from './SectionHeader';

const stats = [
  { value: '25', unit: 'years', label: 'in enterprise technology' },
  { value: '~20', unit: 'years', label: 'delivering critical systems for a national police service' },
  { value: '2×', unit: 'overall winner', label: 'Ireland eGovernment Awards, 2011 and 2017' },
];

const awards = [
  { year: '2017', title: 'Overall winner, Ireland eGovernment Awards', project: 'eVetting', extra: 'Also winner of the Open Source category.' },
  { year: '2011', title: 'Overall winner, Ireland eGovernment Awards', project: 'Criminal Justice Integration (CJIP), with the Courts Service', extra: 'Also winner of the Cross Agency category.' },
];

export default function Credibility() {
  return (
    <section className="section bg-white" aria-labelledby="cred-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="Enterprise experience"
          title="Built for security-critical, long-lived public systems."
          intro="Most of my career has been spent where vetting, audit and sensitive data are everyday constraints, and where systems stay in production for decades."
        />
        <dl className="mt-12 grid border-y border-line sm:grid-cols-3 lg:mt-16">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-6 sm:py-8 sm:px-8 ${i > 0 ? 'border-t border-line sm:border-l sm:border-t-0' : ''} sm:first:pl-0`}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="font-display text-4xl font-semibold tracking-tight text-text sm:text-5xl lg:text-6xl">{s.value}</span>
                <span className="t-meta ml-2 text-text-subtle">{s.unit}</span>
                <p className="t-body mt-3 max-w-[22ch] text-text-muted">{s.label}</p>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {awards.map((a) => (
            <article key={a.year} className="rounded-[10px] border border-line p-7">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rotate-45 bg-amber" aria-hidden="true" />
                <span className="t-meta text-text-subtle">{a.year}</span>
              </div>
              <h3 className="t-h4 mt-5 text-text">{a.title}</h3>
              <p className="t-body mt-1 text-text">{a.project}</p>
              <p className="t-small mt-3 text-text-muted">{a.extra}</p>
            </article>
          ))}
          <article className="flex items-center gap-5 rounded-[10px] border border-line p-7 md:col-span-2 lg:col-span-1">
            <Image src="/red-hat-partner-badge.png" alt="Red Hat partner badge" width={72} height={72} className="shrink-0" loading="eager" />
            <div>
              <h3 className="t-h4 text-text">Red Hat Ready Partner</h3>
              <p className="t-small mt-1 text-text-muted">Registered partner in the Red Hat partner programme.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

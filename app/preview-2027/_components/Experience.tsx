import SectionHeader from './SectionHeader';
import Tbc from './Tbc';

const cases = [
  {
    tag: 'Digital public service',
    title: 'Taking national vetting from paper to digital',
    problem: 'A paper-based vetting process that took weeks and created a national bottleneck.',
    architecture: 'An electronic vetting platform with automated workflows and integration with the systems around it.',
    outcome: <>Overall winner, Ireland eGovernment Awards 2017. <Tbc note="Needs a public source or written approval">Processing time cut from 13+ weeks to days</Tbc></>,
    stack: ['Workflow automation', 'Integration', 'Public-facing service'],
  },
  {
    tag: 'Cross-agency integration',
    title: 'Exchanging justice data between agencies, reliably',
    problem: 'Manual, error-prone transfer of case data between a police service and the courts.',
    architecture: 'Automated, auditable data exchange between two organisations’ core systems.',
    outcome: <>Overall winner, Ireland eGovernment Awards 2011. <Tbc note="Reword from ‘17+ years uptime’ unless measured">In production for more than 15 years</Tbc></>,
    stack: ['System integration', 'Inter-agency', 'Long-lived architecture'],
  },
  {
    tag: 'Software supply chain',
    title: 'Controlling open source risk at the front door',
    problem: 'Uncontrolled open source packages could bring vulnerabilities or malicious code into critical systems.',
    architecture: 'Automated scanning across all projects, and a repository firewall that quarantines known-bad packages before they enter.',
    outcome: <>Prevention at source rather than detection after release. <Tbc note="Add a measurable result if one can be shared" /></>,
    stack: ['Nexus Lifecycle', 'Nexus Firewall', 'SonarQube', 'SBOM'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section bg-paper">
      <div className="container-x">
        <SectionHeader
          eyebrow="Selected experience"
          title="Work delivered as Principal Architect."
          intro={<>Delivered in my role at a national police service, and described at the level I am cleared to share. <Tbc note="Permission to name the organisation has not been sought" /></>}
        />
        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {cases.map((c) => (
            <article key={c.title} className="flex flex-col rounded-[10px] border border-line bg-white">
              <div className="border-b border-line px-7 py-4">
                <p className="t-eyebrow text-brand-600">{c.tag}</p>
              </div>
              <div className="flex flex-1 flex-col px-7 pb-7 pt-6">
                <h3 className="t-h3 text-text">{c.title}</h3>
                <dl className="mt-6 space-y-5">
                  {([['Problem', c.problem], ['Architecture', c.architecture], ['Outcome', c.outcome]] as const).map(([k, v]) => (
                    <div key={k}>
                      <dt className="t-meta text-text-subtle">{k}</dt>
                      <dd className="t-body mt-1 text-text-muted">{v}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                  {c.stack.map((s) => (
                    <li key={s} className="t-meta rounded-[4px] bg-paper px-2.5 py-1 text-text-muted">{s}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

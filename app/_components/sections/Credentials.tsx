import Image from 'next/image';
import { AWARDS } from '../../_lib/content';

const STATS = [
  { value: '25', unit: 'years', label: 'in enterprise technology' },
<<<<<<< HEAD
  { value: '~20', unit: 'years', label: 'delivering enterprise systems for a national policing service' },
=======
  { value: '~20', unit: 'years', label: 'delivering enterprise systems for a large public sector organisation' },
>>>>>>> 57349a0bdba7cf6feeab1b47b0a3db4d7c4a93c5
  { value: '2×', unit: 'overall winner', label: 'Ireland eGovernment Awards, 2011 and 2017' },
];

/** Facts, named awards and the Red Hat partner tier. Nothing here is unverified. */
export default function Credentials() {
  return (
    <>
      <dl className="grid border-y border-line sm:grid-cols-3">
        {STATS.map((s, i) => (
          <div key={s.label} className={`py-6 sm:px-8 sm:py-8 sm:first:pl-0 ${i > 0 ? 'border-t border-line sm:border-l sm:border-t-0' : ''}`}>
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="font-display text-4xl font-semibold tracking-tight text-text sm:text-5xl lg:text-6xl">{s.value}</span>
              <span className="t-meta ml-2 text-text-subtle">{s.unit}</span>
              <p className="t-body mt-3 max-w-[24ch] text-text-muted">{s.label}</p>
            </dd>
          </div>
        ))}
      </dl>
      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {AWARDS.map((a) => (
          <li key={a.year} className="rounded-[10px] border border-line p-7">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rotate-45 bg-amber" aria-hidden="true" />
              <span className="t-meta text-text-subtle">{a.year}</span>
            </div>
            <h3 className="t-h4 mt-5 text-text">{a.title}</h3>
            <p className="t-body mt-1 text-text">{a.project}</p>
            <p className="t-small mt-3 text-text-muted">{a.extra}</p>
          </li>
        ))}
        <li className="flex items-center gap-5 rounded-[10px] border border-line p-7 md:col-span-2 lg:col-span-1">
          <Image src="/red-hat-partner-badge.png" alt="Red Hat Partner Program badge, Ready tier" width={72} height={72} className="shrink-0" />
          <div>
            <h3 className="t-h4 text-text">Red Hat Ready Partner</h3>
            <p className="t-small mt-1 text-text-muted">Registered partner in the Red Hat partner programme.</p>
          </div>
        </li>
      </ul>
    </>
  );
}

import { ENGAGEMENT_STEPS } from '../../_lib/content';

export default function EngagementSteps() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-[10px] border border-line bg-line md:grid-cols-3">
      {ENGAGEMENT_STEPS.map((s, i) => (
        <li key={s.title} className="bg-white p-7">
          <span className="t-meta text-brand-600">Step {i + 1}</span>
          <h3 className="t-h4 mt-3 text-text">{s.title}</h3>
          <p className="t-small mt-2 text-text-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

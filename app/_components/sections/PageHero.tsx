import Breadcrumbs, { type Crumb } from '../ui/Breadcrumbs';

type Props = {
  eyebrow: string;
  title: string;
  lead?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
};

/** Dark page header used by every inner page. */
export default function PageHero({ eyebrow, title, lead, crumbs, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink-950 text-fg">
      <div className="grid-plane pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative pb-14 pt-10 md:pb-20 md:pt-14 lg:pb-24">
        {crumbs ? <Breadcrumbs items={crumbs} /> : null}
        <p className={`t-eyebrow text-brand-300 ${crumbs ? 'mt-10' : ''}`}>{eyebrow}</p>
        <h1 className="t-h1 mt-5 max-w-[22ch]">{title}</h1>
        {lead ? <p className="t-lead mt-6 max-w-[42rem] text-fg-muted">{lead}</p> : null}
        {children ? <div className="mt-9">{children}</div> : null}
      </div>
    </section>
  );
}

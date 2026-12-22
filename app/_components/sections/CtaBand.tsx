import ButtonLink from '../ui/ButtonLink';
import { SITE } from '../../_lib/site';
import type { Cta } from '../../_lib/content';

type Props = { heading: string; text?: string; primary?: Cta; secondary?: Cta };

/** Closing call to action on every page. */
export default function CtaBand({
  heading,
  text = 'A 30-minute technical conversation, not a sales call.',
  primary = { label: 'Book a 30-minute architecture call', href: SITE.calendly },
  secondary = { label: `Email ${SITE.email}`, href: `mailto:${SITE.email}` },
}: Props) {
  return (
    <section className="section relative overflow-hidden bg-ink-950 text-fg" aria-labelledby="cta-heading">
      <div className="grid-plane pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="container-x relative">
        <p className="t-eyebrow text-brand-300">Next step</p>
        <h2 id="cta-heading" className="t-h1 mt-5 max-w-[24ch]">{heading}</h2>
        <p className="t-lead mt-5 max-w-2xl text-fg-muted">{text}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={primary.href} size="lg" icon={primary.href === SITE.calendly ? 'calendar' : undefined}>{primary.label}</ButtonLink>
          <ButtonLink href={secondary.href} variant="secondary-dark" size="lg" icon={secondary.href.startsWith('mailto:') ? 'mail' : undefined}>
            {secondary.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

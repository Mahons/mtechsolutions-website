import Icon from './Icon';
import Tbc from './Tbc';
import { CALENDLY, EMAIL, LINKEDIN } from './content';

export default function Contact() {
  return (
    <section id="contact" className="section relative overflow-hidden bg-ink-950 text-fg">
      <div className="grid-plane pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="t-eyebrow text-brand-300">Contact</p>
          <h2 className="t-display mt-5 max-w-[18ch] !text-[clamp(2.25rem,1.6rem+2.6vw,3.5rem)]">
            Planning or rescuing an OpenShift platform? Let’s talk it through.
          </h2>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
              <Icon name="calendar" /> Book a 30-minute architecture call
            </a>
            <a href={`mailto:${EMAIL}`} className="btn btn-secondary-dark btn-lg">
              <Icon name="mail" /> {EMAIL}
            </a>
          </div>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <h3 className="t-eyebrow text-fg-subtle">What happens next</h3>
          <ol className="mt-5 space-y-5 border-l border-ink-700 pl-6">
            <li><p className="t-h4 text-fg">A 30-minute call</p><p className="t-small mt-1 text-fg-muted">Technical, not a sales pitch. Bring the hard questions.</p></li>
            <li><p className="t-h4 text-fg">A short written scope</p><p className="t-small mt-1 text-fg-muted">What I would look at, how long it takes and what you get. <Tbc note="Confirm turnaround promise" /></p></li>
            <li><p className="t-h4 text-fg">A fixed quote or day rate</p><p className="t-small mt-1 text-fg-muted">No obligation to proceed.</p></li>
          </ol>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="link-arrow mt-8 text-fg-muted hover:text-fg">
            <Icon name="linkedin" className="h-4 w-4" /> LinkedIn <Icon name="arrow-up-right" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

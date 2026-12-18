import Tbc from './Tbc';
import { EMAIL, LINKEDIN, services } from './content';

export default function Footer() {
  return (
    <footer className="border-t border-ink-700 bg-ink-950 text-fg-muted">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <img src="/logo.png" alt="MTechSolutions" className="h-6 w-auto brightness-0 invert" />
          <p className="t-small mt-5 max-w-xs">Pragmatic platform architecture, specialising in Red Hat OpenShift.</p>
        </div>
        <nav className="md:col-span-4" aria-label="Services">
          <h2 className="t-eyebrow text-fg-subtle">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => <li key={s.n}><a href="#services" className="t-small hover:text-fg">{s.title}</a></li>)}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <h2 className="t-eyebrow text-fg-subtle">Contact</h2>
          <ul className="mt-4 space-y-2.5 t-small">
            <li><a href={`mailto:${EMAIL}`} className="hover:text-fg">{EMAIL}</a></li>
            <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-fg">LinkedIn</a></li>
            <li>Dublin, Ireland</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-700">
        <div className="container-x flex flex-col gap-2 py-6 t-small text-fg-subtle sm:flex-row sm:justify-between">
          <p>© 2027 MTechSolutions Ltd. Registered in Ireland <Tbc note="Company number and registered office" /></p>
          <p><a href="#top" className="hover:text-fg">Privacy</a> <Tbc note="Privacy notice page needed" /></p>
        </div>
      </div>
    </footer>
  );
}

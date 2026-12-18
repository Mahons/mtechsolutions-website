import Icon from './Icon';
import Tbc from './Tbc';
import { LINKEDIN } from './content';

export default function About() {
  return (
    <section id="about" className="section bg-paper">
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-10 lg:gap-16">
        <div className="md:col-span-5 lg:col-span-4">
          {/* Image treatment: one real portrait, 4:5, natural light, slight desaturation, hairline frame. No stock. */}
          <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden md:max-w-sm rounded-[10px] border border-line bg-[repeating-linear-gradient(135deg,#e9edf3_0_10px,#f5f7fa_10px_20px)]">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
              <span className="t-eyebrow text-text-subtle">Portrait</span>
              <span className="t-small text-text-muted">Photo of Stephen to be supplied. Natural light, plain background, 4:5.</span>
            </div>
          </div>
        </div>
        <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
          <p className="t-eyebrow text-brand-600">About</p>
          <h2 className="t-h2 mt-4 text-text">Stephen Mahon, Principal Architect.</h2>
          <div className="t-lead mt-6 space-y-5 text-text-muted">
            <p>
              I have spent 25 years in enterprise technology, nearly 20 of them designing and running critical systems
              for a national police service, from award-winning public services to a modern engineering platform.
            </p>
            <p>
              I work as a pragmatic architect. I choose the simplest design that will survive audit, scale and the
              team that has to run it, and I stay on the work rather than handing it to a junior bench.
            </p>
          </div>
          <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-line pt-6 sm:grid-cols-2">
            {[
              ['Based in', 'Dublin, working across Europe'],
              ['Company', <>MTechSolutions Ltd, Ireland <Tbc note="Add company registration number" /></>],
              ['Partner', 'Red Hat Ready Partner'],
              ['Engagement', 'Direct, or through delivery partners'],
            ].map(([k, v]) => (
              <div key={k as string}>
                <dt className="t-meta text-text-subtle">{k}</dt>
                <dd className="t-body mt-1 text-text">{v}</dd>
              </div>
            ))}
          </dl>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="link-arrow mt-8 text-brand-600">
            <Icon name="linkedin" className="h-4 w-4" /> Connect on LinkedIn <Icon name="arrow-up-right" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

import SectionHeader from './SectionHeader';
import { layers } from './content';

// The capability map replaces a wall of logos: the stack is drawn as layers, in text.
export default function Expertise() {
  return (
    <section id="expertise" className="section bg-ink-950 text-fg">
      <div className="container-x">
        <SectionHeader
          tone="dark"
          eyebrow="Technology expertise"
          title="One architect across the whole platform."
          intro="Platforms usually fail at the hand-offs between teams and tools. I work across every layer, so the design holds together from cluster to developer."
        />
        <div className="mt-12 overflow-hidden rounded-[10px] border border-ink-700 lg:mt-16">
          <div className="hidden grid-cols-12 border-b border-ink-700 bg-ink-900 px-6 py-3 md:grid">
            <span className="t-eyebrow col-span-4 text-fg-subtle">Layer</span>
            <span className="t-eyebrow col-span-8 text-fg-subtle">Tools and patterns</span>
          </div>
          <ol>
            {layers.map((layer, i) => (
              <li key={layer.label} className="grid gap-3 border-b border-ink-700 px-6 py-5 last:border-0 md:grid-cols-12 md:items-center md:gap-6">
                <div className="flex items-center gap-3 md:col-span-4">
                  <span className="t-meta text-brand-300">L{layers.length - i}</span>
                  <span className="t-h4 text-fg">{layer.label}</span>
                </div>
                <ul className="flex flex-wrap gap-2 md:col-span-8">
                  {layer.items.map((it) => (
                    <li key={it} className="t-meta rounded-[4px] border border-ink-600 bg-ink-900 px-2.5 py-1 text-fg-muted">{it}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        <p className="t-small mt-6 max-w-2xl text-fg-muted">
          Beyond OpenShift: pragmatic solution architecture for integration, APIs and long-lived public-sector systems.
        </p>
      </div>
    </section>
  );
}

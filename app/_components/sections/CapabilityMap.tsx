import { CAPABILITY_LAYERS } from '../../_lib/content';

/** Technology expertise drawn as platform layers, in text rather than logos. */
export default function CapabilityMap() {
  const n = CAPABILITY_LAYERS.length;
  return (
    <div className="overflow-hidden rounded-[10px] border border-ink-700">
      <div className="hidden grid-cols-12 border-b border-ink-700 bg-ink-900 px-6 py-3 md:grid" aria-hidden="true">
        <span className="t-eyebrow col-span-4 text-fg-subtle">Layer</span>
        <span className="t-eyebrow col-span-8 text-fg-subtle">Tools and patterns</span>
      </div>
      <ol aria-label="Technology expertise by platform layer">
        {CAPABILITY_LAYERS.map((layer, i) => (
          <li key={layer.label} className="grid gap-3 border-b border-ink-700 px-6 py-5 last:border-0 md:grid-cols-12 md:items-center md:gap-6">
            <h3 className="flex items-center gap-3 md:col-span-4">
              <span className="t-meta text-brand-300" aria-hidden="true">L{n - i}</span>
              <span className="t-h4 text-fg">{layer.label}</span>
            </h3>
            <ul className="flex flex-wrap gap-2 md:col-span-8">
              {layer.items.map((it) => (
                <li key={it} className="t-meta rounded-[4px] border border-ink-600 bg-ink-900 px-2.5 py-1 text-fg-muted">{it}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

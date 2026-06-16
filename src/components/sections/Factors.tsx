import { FACTOR_CARDS } from '@/constants/content';
import { useReveal } from '@/hooks/useReveal';

function Card({ c }: { c: (typeof FACTOR_CARDS)[number] }) {
  const ref = useReveal();
  return (
    <div className="reveal lift overflow-hidden rounded-card border border-line bg-panel p-6" ref={ref}>
      <div className="mb-[18px] grid h-[44px] w-[44px] place-items-center rounded-[12px] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--brand)_20%,transparent),color-mix(in_srgb,var(--brand-2)_20%,transparent))] text-brand">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d={c.icon} />
        </svg>
      </div>
      <h3 className="mb-[9px] text-[18px]">{c.title}</h3>
      <p className="mb-[14px] text-[14.5px] text-muted">{c.body}</p>
      <div
        className="border-t border-dashed border-line-2 pt-3 font-mono text-[12px] text-faint [&_b]:text-text"
        dangerouslySetInnerHTML={{ __html: `Engine rule · ${c.threshold}` }}
      />
    </div>
  );
}

export function Factors() {
  const head = useReveal();
  return (
    <section className="pb-24 pt-6 max-[600px]:pb-16" id="factors">
      <div className="wrap">
        <div className="reveal mb-12 max-w-[680px]" ref={head}>
          <span className="eyebrow">What moves the needle</span>
          <h2 className="my-3 text-[clamp(28px,3.4vw,42px)]">Six factors the engine actually checks.</h2>
          <p className="text-[17px] text-muted">These are not generic talking points — each card shows the real threshold baked into the rules.</p>
        </div>
        <div className="grid grid-cols-3 gap-5 max-[980px]:grid-cols-2 max-[600px]:grid-cols-1">
          {FACTOR_CARDS.map((c) => (
            <Card key={c.title} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

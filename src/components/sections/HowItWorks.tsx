import { HOW_STEPS } from '@/constants/content';
import { useReveal } from '@/hooks/useReveal';

function Step({ s }: { s: (typeof HOW_STEPS)[number] }) {
  const ref = useReveal();
  return (
    <div className="reveal lift rounded-card border border-line bg-panel px-[22px] py-[26px]" ref={ref}>
      <div className="font-mono text-[13px] font-semibold tracking-[.1em] text-brand">{s.n}</div>
      <h3 className="mb-2 mt-[14px] text-[18px]">{s.title}</h3>
      <p className="text-[14.5px] text-muted">{s.body}</p>
      <div className="mt-4 grid h-[42px] w-[42px] place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--brand)_14%,transparent)] text-brand">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d={s.icon} />
        </svg>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const head = useReveal();
  return (
    <section className="py-24 max-[600px]:py-16" id="how">
      <div className="wrap">
        <div className="reveal mb-12 max-w-[680px]" ref={head}>
          <span className="eyebrow">The pipeline</span>
          <h2 className="my-3 text-[clamp(28px,3.4vw,42px)]">From a profile to a decision, in four moves.</h2>
          <p className="text-[17px] text-muted">Every assessment flows through the same deterministic sequence. No training data, no guessing — just rules you can read.</p>
        </div>
        <div className="grid grid-cols-4 gap-[22px] max-[980px]:grid-cols-2 max-[600px]:grid-cols-1">
          {HOW_STEPS.map((s) => (
            <Step key={s.n} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

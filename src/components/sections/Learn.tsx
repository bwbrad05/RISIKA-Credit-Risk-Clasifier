import { SLIK } from '@/engine';
import { DEFINITIONS } from '@/constants/content';
import { useReveal } from '@/hooks/useReveal';
import type { SlikCode } from '@/types';

const toneLabel = { safe: 'safe', watch: 'watch', adverse: 'adverse' } as const;

export function Learn() {
  const head = useReveal();
  const left = useReveal();
  const right = useReveal();
  return (
    <section className="pb-24 pt-6 max-[600px]:pb-16" id="learn">
      <div className="wrap">
        <div className="reveal mb-12 max-w-[680px]" ref={head}>
          <span className="eyebrow">Credit risk, demystified</span>
          <h2 className="my-3 text-[clamp(28px,3.4vw,42px)]">The vocabulary lenders use.</h2>
          <p className="text-[17px] text-muted">A quick primer on the concepts driving every assessment above.</p>
        </div>
        <div className="grid grid-cols-[1.1fr_.9fr] items-start gap-6 max-[980px]:grid-cols-1">
          <div className="reveal" ref={left}>
            <div className="overflow-hidden rounded-card border border-line bg-panel">
              {(Object.keys(SLIK) as SlikCode[]).map((k) => {
                const v = SLIK[k];
                return (
                  <div className="grid grid-cols-[80px_1fr_auto] items-center gap-[14px] border-b border-line px-5 py-[15px] last:border-b-0" key={k}>
                    <span className="font-mono text-[13px] font-semibold">{k.toUpperCase()}</span>
                    <div>
                      <div className="text-[14px] font-semibold">{v.label.split('·')[1].trim()}</div>
                      <div className="text-[12.5px] text-muted">{v.desc}</div>
                    </div>
                    <span className={`pill ${v.tone}`}>{toneLabel[v.tone]}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="reveal" ref={right}>
            {DEFINITIONS.map((d) => (
              <div className="mb-4 rounded-card border border-line bg-panel p-[22px]" key={d.title}>
                <h3 className="mb-2 flex items-center gap-[10px] text-[16px]">
                  {d.emoji} {d.title}
                </h3>
                <p className="text-[14px] text-muted">{d.body}</p>
                {d.formula && (
                  <div className="mt-[10px] rounded-[9px] border border-line bg-bg-2 px-3 py-[9px] font-mono text-[12.5px] text-brand">{d.formula}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

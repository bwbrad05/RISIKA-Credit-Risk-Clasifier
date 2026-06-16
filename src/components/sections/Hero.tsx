import type { AssessmentResult } from '@/types';
import { Gauge } from '@/components/ui/Gauge';
import { useReveal } from '@/hooks/useReveal';
import { useCountUp } from '@/hooks/useCountUp';

const RISK_LABEL: Record<string, string> = { low: 'LOW RISK', medium: 'MEDIUM RISK', high: 'HIGH RISK' };

function Stat({ target, suffix, label }: { target: number; suffix?: string; label: string }) {
  const v = useCountUp(target, 900);
  return (
    <div>
      <b className="block font-display text-[26px] font-bold">
        {Math.round(v)}
        {suffix}
      </b>
      <span className="font-mono text-[12.5px] tracking-[.04em] text-faint">{label}</span>
    </div>
  );
}

export function Hero({ result }: { result: AssessmentResult }) {
  const card = useReveal();
  return (
    <header className="pb-16 pt-[72px]" id="top">
      <div className="wrap grid grid-cols-[1.05fr_.95fr] items-center gap-14 max-[980px]:grid-cols-1 max-[980px]:gap-10">
        <div>
          <span className="eyebrow">Educational expert system · 100% in your browser</span>
          <h1 className="mb-[22px] mt-[18px] text-[clamp(38px,5.4vw,68px)] font-bold">
            Understand your{' '}
            <span className="bg-[linear-gradient(120deg,var(--brand),var(--brand-2))] bg-clip-text text-transparent">credit risk</span>{' '}
            before you apply.
          </h1>
          <p className="mb-[30px] max-w-[520px] text-[19px] text-muted">
            RISIKA runs a transparent, rule-based credit engine — the same kind banks use — entirely on the frontend.
            Enter a financial profile, watch the rules fire, and see <em>exactly</em> why you land where you do.
          </p>
          <div className="flex flex-wrap gap-[14px]">
            <a className="btn btn-primary" href="#assess">Run an assessment →</a>
            <a className="btn btn-ghost" href="#learn">Learn about credit risk</a>
          </div>
          <div className="mt-[38px] flex flex-wrap gap-[30px]">
            <Stat target={9} label="DECISION RULES" />
            <Stat target={2} label="RISK DIMENSIONS" />
            <Stat target={0} suffix=" black boxes" label="FULLY EXPLAINABLE" />
          </div>
        </div>

        <div className="instrument reveal rounded-[24px] border border-line bg-[linear-gradient(180deg,var(--panel),var(--panel-2))] p-7 shadow-card" ref={card}>
          <div className="relative mb-[6px] flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[.12em] text-faint">Live engine · sample profile</span>
            <span className="live-dot inline-flex items-center gap-[7px] font-mono text-[11px] text-low">
              <i />
              EVALUATING
            </span>
          </div>
          <Gauge score={result.score} risk={result.risk} label={RISK_LABEL[result.risk]} />
        </div>
      </div>
    </header>
  );
}

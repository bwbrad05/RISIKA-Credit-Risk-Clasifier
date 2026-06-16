import type { AssessmentResult, Factor } from '@/types';
import { Gauge } from '@/components/ui/Gauge';
import { idrShort, pct } from '@/constants/format';
import { useReveal } from '@/hooks/useReveal';

const RISK_LABEL: Record<string, string> = { low: 'LOW RISK', medium: 'MEDIUM RISK', high: 'HIGH RISK' };
const RISK_VAR: Record<string, string> = { low: 'var(--low)', medium: 'var(--med)', high: 'var(--high)' };

const CARD = 'rounded-[22px] border border-line bg-[linear-gradient(180deg,var(--panel),var(--panel-2))] p-[26px] shadow-card';

function FactorRow({ f }: { f: Factor }) {
  const pos = f.direction === '+';
  return (
    <div className="flex items-start gap-[10px] border-b border-line py-[9px] last:border-b-0">
      <div className={`mt-[2px] grid h-5 w-5 flex-none place-items-center rounded-[6px] text-[12px] ${pos ? 'bg-low-dim text-low' : 'bg-high-dim text-high'}`}>
        {pos ? '✓' : '⚠'}
      </div>
      <div className="flex-1">
        <div className="text-[13px] font-semibold">{f.label}</div>
        <div className="text-[11.5px] leading-[1.4] text-muted">{f.detail}</div>
        <div className="mt-[5px] h-1 overflow-hidden rounded-full bg-surface">
          <i className={`block h-full rounded-full ${pos ? 'fbar-fill-pos' : 'fbar-fill-neg'}`} style={{ width: `${Math.round(f.impact * 100)}%` }} />
        </div>
      </div>
    </div>
  );
}

export function ResultPanel({ result }: { result: AssessmentResult }) {
  const card = useReveal();
  const recRef = useReveal();
  const exRef = useReveal();
  const { facts, profile, financial, decision, risk, confidence, recommendation, factors } = result;

  const pos = factors.filter((f) => f.direction === '+');
  const neg = factors.filter((f) => f.direction === '-');

  const metric = 'rounded-[12px] border border-line bg-surface px-[13px] py-3';
  const tl = 'flex gap-[10px] py-[5px]';

  return (
    <div className="sticky top-[84px] max-[980px]:static">
      <div className={`reveal ${CARD}`} ref={card}>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[.12em] text-faint">Assessment result</span>
          <span className="live-dot inline-flex items-center gap-[7px] font-mono text-[11px] text-low">
            <i />
            LIVE
          </span>
        </div>

        <Gauge score={result.score} risk={risk} label={RISK_LABEL[risk]} />

        <div className="mb-1 mt-[18px] grid grid-cols-3 gap-[10px]">
          <div className={metric}>
            <div className="font-mono text-[10.5px] uppercase tracking-[.08em] text-faint">Utilisation</div>
            <div className="mono mt-1 font-display text-[18px] font-semibold">{pct(facts.credit_utilization_ratio)}</div>
          </div>
          <div className={metric}>
            <div className="font-mono text-[10.5px] uppercase tracking-[.08em] text-faint">Debt / income</div>
            <div className="mono mt-1 font-display text-[18px] font-semibold">{pct(facts.short_term_debt_per_annual_sales)}</div>
          </div>
          <div className={metric}>
            <div className="font-mono text-[10.5px] uppercase tracking-[.08em] text-faint">Annual income</div>
            <div className="mono mt-1 font-display text-[18px] font-semibold">{idrShort(facts.annual_income)}</div>
          </div>
        </div>

        <div className="mt-[18px]">
          <div className="flex justify-between text-[13px]">
            <span className="text-muted">Engine confidence</span>
            <span className="mono">{confidence}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full border border-line bg-surface">
            <i className="block h-full rounded-full bg-[linear-gradient(90deg,var(--brand),var(--brand-2))] transition-[width] duration-[600ms]" style={{ width: `${confidence}%` }} />
          </div>
        </div>

        <div className="mt-[18px] rounded-[14px] border border-line bg-bg-2 px-[18px] py-4 font-mono text-[12px] text-muted">
          <div className={tl}>
            <span className="text-brand">▸</span>
            <span>profile&nbsp;&nbsp;</span>
            <b className="text-text">{profile.status.toUpperCase()}</b>
            <span className="text-muted">· {profile.rule}</span>
          </div>
          <div className={tl}>
            <span className="text-brand">▸</span>
            <span>finance&nbsp;</span>
            <b className="text-text">{financial.level.toUpperCase()}</b>
            <span className="text-muted">· {financial.rule}</span>
          </div>
          <div className={tl}>
            <span className="text-brand">▸</span>
            <span>decision</span>
            <b style={{ color: RISK_VAR[risk] }}>{risk.toUpperCase()}</b>
            <span className="text-muted">· rule #{decision.ruleNumber}</span>
          </div>
        </div>
      </div>

      <div className="reveal mt-[18px] rounded-[18px] border border-line bg-panel p-[22px]" ref={recRef}>
        <div className="mb-2 flex items-center gap-[10px] font-display text-[17px] font-semibold">
          <span className="inline-block h-[10px] w-[10px] rounded-full" style={{ background: RISK_VAR[risk] }} />
          <span>{recommendation.verdict}</span>
        </div>
        <p className="text-[14.5px] text-muted">{recommendation.text}</p>
      </div>

      <div className={`reveal mt-[18px] ${CARD}`} ref={exRef}>
        <span className="font-mono text-[11px] uppercase tracking-[.12em] text-faint">Why this result?</span>
        <div className="mt-[18px] grid grid-cols-2 gap-[14px] max-[600px]:grid-cols-1">
          <div>
            <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[.1em] text-faint">✓ What reduced risk</h4>
            {pos.length ? pos.map((f, i) => <FactorRow key={i} f={f} />) : <p className="py-1 text-[11.5px] text-muted">No standout strengths yet.</p>}
          </div>
          <div>
            <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[.1em] text-faint">⚠ What increased risk</h4>
            {neg.length ? neg.map((f, i) => <FactorRow key={i} f={f} />) : <p className="py-1 text-[11.5px] text-muted">No risk drivers — clean profile.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import type {
  AssessmentResult,
  ClientPayload,
  EmploymentStatus,
  EmploymentType,
  SlikCode,
} from '@/types';
import { SLIK } from '@/engine';
import { PRESETS } from '@/data/presets';
import { idr, prefersReducedMotion } from '@/constants/format';
import { Range } from '@/components/ui/Range';
import { Segmented } from '@/components/ui/Segmented';
import { NumberStepper } from '@/components/ui/NumberStepper';
import { Toggle } from '@/components/ui/Toggle';
import { ResultPanel } from './ResultPanel';
import { useReveal } from '@/hooks/useReveal';

const EMP_STATUS: ReadonlyArray<{ value: EmploymentStatus; label: string }> = [
  { value: 'employed', label: 'Employed' },
  { value: 'self_employed', label: 'Self-employed' },
  { value: 'unemployed', label: 'Unemployed' },
  { value: 'retired', label: 'Retired' },
];
const EMP_TYPE: ReadonlyArray<{ value: EmploymentType; label: string }> = [
  { value: 'permanent', label: 'Permanent' },
  { value: 'contract', label: 'Contract' },
  { value: 'freelance', label: 'Freelance' },
  { value: 'business_owner', label: 'Business owner' },
];
const SLIK_OPTS: ReadonlyArray<{ value: SlikCode; label: string; k: string }> = (
  Object.keys(SLIK) as SlikCode[]
).map((k) => ({ value: k, label: k.replace('kol', 'Kol-'), k }));

const TABS = ['Personal', 'Income & debt', 'Credit'] as const;
const fieldLabel = 'mb-[9px] flex items-baseline justify-between text-[13.5px] font-semibold';
const hint = 'cursor-help font-mono text-[11px] font-normal text-faint';

interface SimulatorProps {
  payload: ClientPayload;
  result: AssessmentResult;
  onChange: (next: ClientPayload) => void;
}

export function Simulator({ payload, result, onChange }: SimulatorProps) {
  const [step, setStep] = useState(0);
  const head = useReveal();
  const panel = useReveal();

  const set = <K extends keyof ClientPayload>(key: K, value: ClientPayload[K]) =>
    onChange({ ...payload, [key]: value });

  const goStep = (i: number) => setStep(Math.max(0, Math.min(2, i)));
  const next = () => {
    if (step < 2) goStep(step + 1);
    else document.getElementById('assess')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <section className="pb-24 pt-6 max-[600px]:pb-16" id="assess">
      <div className="wrap">
        <div className="reveal mb-12 max-w-[680px]" ref={head}>
          <span className="eyebrow">The simulator</span>
          <h2 className="my-3 text-[clamp(28px,3.4vw,42px)]">Build a profile. Watch the risk move.</h2>
          <p className="text-[17px] text-muted">Change any value and the assessment recomputes instantly — drag a slider and learn how each decision ripples through your score.</p>
        </div>

        <div className="grid grid-cols-2 items-start gap-7 max-[980px]:grid-cols-1">
          {/* INPUT */}
          <div className="reveal overflow-hidden rounded-[22px] border border-line bg-panel shadow-card" ref={panel}>
            <div className="px-6 pt-[22px]">
              <div className="mb-[18px] flex flex-wrap items-center gap-2">
                <span className="mr-1 font-mono text-[11px] uppercase tracking-[.1em] text-faint">Load example</span>
                {(['low', 'medium', 'high'] as const).map((r) => (
                  <button
                    key={r}
                    className="rounded-[9px] border border-line-2 bg-surface px-[13px] py-[7px] font-mono text-[12.5px] font-medium text-muted transition hover:border-brand hover:text-text"
                    onClick={() => onChange({ ...PRESETS[r] })}
                  >
                    {r[0].toUpperCase() + r.slice(1)} risk
                  </button>
                ))}
              </div>
              <div className="mb-6 flex gap-1 rounded-[13px] border border-line bg-surface p-[5px]" role="tablist">
                {TABS.map((t, i) => (
                  <button key={t} className="tab" role="tab" aria-selected={step === i} onClick={() => goStep(i)}>
                    <span className="font-mono text-[11px] opacity-70">{`0${i + 1}`}</span>
                    <span className="tlabel">{t}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="px-6 pb-2">
              {step === 0 && (
                <div className="animate-[fade_.35s_ease]">
                  <Range label="Age" value={payload.age} min={18} max={75} display={String(payload.age)} onChange={(v) => set('age', v)} />
                  <div className="mb-[22px]">
                    <label className={fieldLabel}>Employment status</label>
                    <Segmented value={payload.employment_status} options={EMP_STATUS} ariaLabel="Employment status" onChange={(v) => set('employment_status', v)} />
                  </div>
                  <div className="mb-[22px]">
                    <label className={fieldLabel}>Employment type</label>
                    <Segmented value={payload.employment_type} options={EMP_TYPE} ariaLabel="Employment type" onChange={(v) => set('employment_type', v)} />
                  </div>
                  <Range
                    label="Banking relationship"
                    hint="How long you've banked here. Longer tenure lowers profile risk."
                    value={payload.relationship_tenure_months}
                    min={0}
                    max={180}
                    display={`${payload.relationship_tenure_months} mo`}
                    onChange={(v) => set('relationship_tenure_months', v)}
                  />
                </div>
              )}

              {step === 1 && (
                <div className="animate-[fade_.35s_ease]">
                  <Range label="Monthly income" value={payload.monthly_income_idr} min={2_000_000} max={60_000_000} step={500_000} display={idr(payload.monthly_income_idr)} onChange={(v) => set('monthly_income_idr', v)} />
                  <Range label="Total outstanding debt" value={payload.total_outstanding_debt_idr} min={0} max={120_000_000} step={1_000_000} display={idr(payload.total_outstanding_debt_idr)} onChange={(v) => set('total_outstanding_debt_idr', v)} />
                  <Range label="Loan amount requested" value={payload.loan_application_amount_idr} min={5_000_000} max={200_000_000} step={1_000_000} display={idr(payload.loan_application_amount_idr)} onChange={(v) => set('loan_application_amount_idr', v)} />
                  <div className="mb-[22px]">
                    <label className={fieldLabel}>
                      <span>
                        Active loans <span className={hint} title="Concurrent open loans. 5+ alone triggers high financial stress.">ⓘ</span>
                      </span>
                    </label>
                    <NumberStepper value={payload.active_loans_count} min={0} max={15} ariaLabel="Active loans" onChange={(v) => set('active_loans_count', v)} />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="animate-[fade_.35s_ease]">
                  <div className="mb-[22px]">
                    <label className={fieldLabel}>
                      <span>
                        SLIK collectibility <span className={hint} title="OJK credit-bureau rating. Kol-4/Kol-5 auto-blacklist the profile.">ⓘ</span>
                      </span>
                    </label>
                    <Segmented variant="slik" value={payload.slik_loan_history} options={SLIK_OPTS} ariaLabel="SLIK history" onChange={(v) => set('slik_loan_history', v)} />
                    <p className="mt-[9px] text-[12.5px] text-muted">{SLIK[payload.slik_loan_history].desc}</p>
                  </div>
                  <div className="mb-[22px]">
                    <label className={fieldLabel}>
                      <span>
                        Late payments (recent years) <span className={hint} title="3 or more pushes profile risk to high.">ⓘ</span>
                      </span>
                    </label>
                    <NumberStepper value={payload.late_payments_last_years} min={0} max={12} ariaLabel="Late payments" onChange={(v) => set('late_payments_last_years', v)} />
                  </div>
                  <div className="mb-[22px]">
                    <label className={fieldLabel}>Watchlist / fraud flag</label>
                    <Toggle on={payload.is_fraud} text="Flagged for fraud or blacklist" ariaLabel="Toggle fraud flag" onChange={(v) => set('is_fraud', v)} />
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-[10px] px-6 pb-6 pt-2">
              <button className="btn btn-ghost flex-1 justify-center" style={{ visibility: step === 0 ? 'hidden' : 'visible' }} onClick={() => goStep(step - 1)}>
                ← Back
              </button>
              <button className="btn btn-primary flex-1 justify-center" onClick={next}>
                {step === 2 ? 'Done ✓' : 'Next →'}
              </button>
            </div>
          </div>

          {/* RESULT */}
          <ResultPanel result={result} />
        </div>
      </div>
    </section>
  );
}

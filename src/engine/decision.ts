import type { DecisionResult, DerivedFacts, FinancialResult, ProfileResult, RiskLevel } from '@/types';
import { BANDS, DECISION_DEFAULT, DECISION_MATRIX, SCORE } from './rules.config';

/**
 * Combine profile risk and financial stress into an overall classification.
 * Ported from engine/rules_decision.py (8 specific rules + medium default).
 */
export function evaluateDecision(profile: ProfileResult, financial: FinancialResult): DecisionResult {
  const key = `${profile.status}|${financial.level}`;
  return DECISION_MATRIX[key] ?? DECISION_DEFAULT(profile.status, financial.level);
}

const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));

/**
 * Transparent additive 0–100 score (higher = more creditworthy).
 * Visualization aid only — the rule classification is authoritative.
 */
export function rawScore(f: DerivedFacts): number {
  let s = SCORE.base;
  s -= SCORE.slikPenalty[f.slik_loan_history];
  s -= Math.min(f.late_payments_last_years * SCORE.latePerEvent, SCORE.lateCap);
  if (f.is_fraud) s -= SCORE.fraud;

  s -= f.active_loans_count <= SCORE.loans.lowMax
    ? SCORE.loans.lowPenalty
    : f.active_loans_count <= SCORE.loans.midMax
      ? SCORE.loans.midPenalty
      : SCORE.loans.highPenalty;

  const u = f.credit_utilization_ratio;
  s -= u < 0.5 ? u * SCORE.utilLowFactor : u < 0.75 ? SCORE.utilMidPenalty : SCORE.utilHighPenalty;

  const d = f.short_term_debt_per_annual_sales;
  s -= d < 0.25 ? d * SCORE.stdLowFactor : d < 0.4 ? SCORE.stdMidPenalty : SCORE.stdHighPenalty;

  s -= SCORE.employmentStatus[f.employment_status] ?? 0;
  s -= SCORE.employmentType[f.employment_type] ?? 0;

  if (f.relationship_tenure_months < SCORE.shortTenureMonths) s -= SCORE.shortTenurePenalty;
  else if (f.relationship_tenure_months < SCORE.midTenureMonths) s -= SCORE.midTenurePenalty;

  return clamp(s, 0, 100);
}

/** Squeeze the raw score into its rule category's band. */
export function anchorToBand(raw: number, risk: RiskLevel): number {
  const [lo, hi] = BANDS[risk];
  return Math.round(lo + (raw / 100) * (hi - lo));
}

/** Confidence proxy: more decisive inputs → higher (72–96%). */
export function confidenceFrom(raw: number): number {
  return Math.round(72 + (Math.abs(raw - 50) / 50) * 24);
}

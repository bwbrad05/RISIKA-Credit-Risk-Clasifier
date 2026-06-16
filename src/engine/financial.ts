import type { DerivedFacts, FinancialResult } from '@/types';
import { FINANCIAL } from './rules.config';

const pct = (x: number) => `${(x * 100).toFixed(0)}%`;

/**
 * Financial stress — current debt-pressure dimension.
 * Ported from engine/rules_financial.py, salience order preserved.
 */
export function evaluateFinancial(f: DerivedFacts): FinancialResult {
  const loans = f.active_loans_count;
  const util = f.credit_utilization_ratio;
  const std = f.short_term_debt_per_annual_sales;

  // salience 40 — high stress (any one trigger)
  if (loans >= FINANCIAL.high.loans || util >= FINANCIAL.high.util || std >= FINANCIAL.high.std) {
    const r: string[] = [];
    if (loans >= FINANCIAL.high.loans) r.push(`${loans} active loans is high (5 or more).`);
    if (util >= FINANCIAL.high.util) r.push(`Credit utilisation is ${pct(util)} (75% or more).`);
    if (std >= FINANCIAL.high.std) r.push(`Short-term debt is ${pct(std)} of annual income (40% or more).`);
    return { level: 'high', rule: 'financial_high_stress', reason: `${r.join(' ')} High financial stress.` };
  }

  // salience 30 — medium stress
  if (
    (loans >= FINANCIAL.med.loansMin && loans <= FINANCIAL.med.loansMax) ||
    (util >= FINANCIAL.med.utilMin && util < FINANCIAL.med.utilMax) ||
    (std >= FINANCIAL.med.stdMin && std < FINANCIAL.med.stdMax)
  ) {
    const r: string[] = [];
    if (loans >= FINANCIAL.med.loansMin && loans <= FINANCIAL.med.loansMax) r.push(`${loans} active loans is moderate (3–4).`);
    if (util >= FINANCIAL.med.utilMin && util < FINANCIAL.med.utilMax) r.push(`Credit utilisation is ${pct(util)} (moderate, 50–75%).`);
    if (std >= FINANCIAL.med.stdMin && std < FINANCIAL.med.stdMax) r.push(`Short-term debt is ${pct(std)} of annual income (moderate, 25–40%).`);
    return { level: 'medium', rule: 'financial_medium_stress', reason: `${r.join(' ')} Medium financial stress.` };
  }

  // salience 20 — low stress (all must hold)
  if (loans <= FINANCIAL.low.loansMax && util < FINANCIAL.low.util && std < FINANCIAL.low.std) {
    return {
      level: 'low',
      rule: 'financial_low_stress',
      reason: `${loans} active loans (≤2), utilisation ${pct(util)} (<50%), short-term debt ${pct(std)} of income (<25%). Low financial stress.`,
    };
  }

  // salience -10 — default
  return {
    level: 'medium',
    rule: 'financial_default',
    reason: 'Financial pattern does not clearly fall into high or low, so it defaults to medium.',
  };
}

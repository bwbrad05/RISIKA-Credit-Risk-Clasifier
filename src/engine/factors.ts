import type { DerivedFacts, Factor, Recommendation, RiskLevel } from '@/types';
import { SLIK } from './rules.config';

const pct = (x: number) => `${(x * 100).toFixed(0)}%`;

/**
 * Build the signed list of factors that explain a result.
 * Each factor carries a direction (+ reduced risk / - increased risk) and a
 * 0–1 magnitude used for the contribution bars.
 */
export function buildFactors(f: DerivedFacts): Factor[] {
  const out: Factor[] = [];
  const add = (label: string, detail: string, impact: number, direction: '+' | '-') =>
    out.push({ label, detail, impact, direction });

  // Credit history (SLIK)
  if (f.loan_history === 'excellent' || f.loan_history === 'good')
    add('Credit history', `${SLIK[f.slik_loan_history].label} — clean record`, f.loan_history === 'excellent' ? 1 : 0.72, '+');
  else if (f.loan_history === 'fair') add('Credit history', `${SLIK[f.slik_loan_history].label} — some delinquency`, 0.55, '-');
  else add('Credit history', `${SLIK[f.slik_loan_history].label} — serious delinquency`, 1, '-');

  // Payment reliability
  if (f.late_payments_last_years === 0) add('Payment reliability', 'No late payments on record', 0.78, '+');
  else if (f.late_payments_last_years <= 2) add('Payment reliability', `${f.late_payments_last_years} late payment(s) recently`, 0.55, '-');
  else add('Payment reliability', `${f.late_payments_last_years} late payments (3+)`, 1, '-');

  if (f.is_fraud) add('Watchlist flag', 'Flagged for fraud / blacklist', 1, '-');

  // Utilisation
  const u = f.credit_utilization_ratio;
  if (u < 0.5) add('Credit utilisation', `${pct(u)} of requested line in use`, 0.7, '+');
  else if (u < 0.75) add('Credit utilisation', `${pct(u)} utilisation (elevated)`, 0.62, '-');
  else add('Credit utilisation', `${pct(u)} utilisation (very high)`, 1, '-');

  // Debt-to-income
  const d = f.short_term_debt_per_annual_sales;
  if (d < 0.25) add('Debt-to-income', `Outstanding debt ${pct(d)} of annual income`, 0.7, '+');
  else if (d < 0.4) add('Debt-to-income', `Debt ${pct(d)} of annual income (elevated)`, 0.62, '-');
  else add('Debt-to-income', `Debt ${pct(d)} of annual income (high)`, 1, '-');

  // Active loans
  if (f.active_loans_count <= 2) add('Active loans', `${f.active_loans_count} concurrent loan(s)`, 0.5, '+');
  else if (f.active_loans_count <= 4) add('Active loans', `${f.active_loans_count} concurrent loans (moderate)`, 0.62, '-');
  else add('Active loans', `${f.active_loans_count} concurrent loans (high)`, 0.9, '-');

  // Employment stability
  if (f.employment_status === 'employed' && f.employment_type === 'permanent')
    add('Employment stability', 'Permanent, employed', 0.6, '+');
  else if (f.employment_status === 'unemployed') add('Employment stability', 'Currently unemployed', 0.8, '-');
  else add('Employment stability', `${f.employment_status.replace('_', ' ')} · ${f.employment_type.replace('_', ' ')}`, 0.42, '-');

  // Banking relationship
  if (f.relationship_tenure_months >= 24) add('Banking relationship', `${f.relationship_tenure_months} months with the bank`, 0.5, '+');
  else add('Banking relationship', `${f.relationship_tenure_months} months — short tenure`, 0.42, '-');

  return out;
}

const RECOMMENDATIONS: Record<RiskLevel, Recommendation> = {
  low: {
    verdict: 'Recommend approval',
    text: 'The applicant demonstrates stable income, manageable debt levels, and a strong repayment profile. Default probability is low; standard terms are appropriate.',
  },
  medium: {
    verdict: 'Approve with conditions',
    text: 'The applicant shows moderate debt exposure or mixed signals. Consider a smaller limit, additional collateral, or income verification. Careful structuring is recommended.',
  },
  high: {
    verdict: 'Recommend decline / escalate',
    text: 'The applicant exhibits several risk indicators — elevated debt burden, weak credit history, or watchlist flags — pointing to limited repayment capacity. Manual review or decline is advised.',
  },
};

export const recommend = (risk: RiskLevel): Recommendation => RECOMMENDATIONS[risk];

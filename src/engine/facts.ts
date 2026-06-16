import type { ClientPayload, DerivedFacts } from '@/types';
import { BLACKLIST_SLIK, SLIK } from './rules.config';

/**
 * Derive engine features from raw input.
 * Faithful to ml/model_wrapper.py · _preprocess_payload_for_es:
 *   - annual income      = monthly income × 12
 *   - utilisation        = outstanding debt / (loan requested + ε)
 *   - debt-to-income     = outstanding debt / (annual income + ε)
 *   - loan history       = SLIK kol → {excellent, good, fair, poor}
 *   - blacklisted        = fraud flag OR SLIK in {kol4, kol5}
 */
export function deriveFacts(p: ClientPayload): DerivedFacts {
  const EPS = 1e-5;
  const annualIncome = p.monthly_income_idr * 12;

  return {
    ...p,
    annual_income: annualIncome,
    credit_utilization_ratio: p.total_outstanding_debt_idr / (p.loan_application_amount_idr + EPS),
    short_term_debt_per_annual_sales: p.total_outstanding_debt_idr / (annualIncome + EPS),
    loan_history: SLIK[p.slik_loan_history].history,
    is_blacklisted: p.is_fraud === true || BLACKLIST_SLIK.includes(p.slik_loan_history),
  };
}

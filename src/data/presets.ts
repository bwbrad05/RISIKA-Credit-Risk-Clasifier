import type { ClientPayload, RiskLevel } from '@/types';

/**
 * Example applicants taken from the source repo's test fixtures
 * (tests/low_risk.json · tests/medium_risk.json · tests/high_risk.json).
 */
export const PRESETS: Record<RiskLevel, ClientPayload> = {
  low: {
    age: 32,
    employment_status: 'employed',
    employment_type: 'permanent',
    relationship_tenure_months: 48,
    is_fraud: false,
    late_payments_last_years: 0,
    slik_loan_history: 'kol1',
    active_loans_count: 1,
    monthly_income_idr: 15_000_000,
    total_outstanding_debt_idr: 20_000_000,
    loan_application_amount_idr: 60_000_000,
  },
  medium: {
    age: 26,
    employment_status: 'self_employed',
    employment_type: 'freelance',
    relationship_tenure_months: 10,
    is_fraud: false,
    late_payments_last_years: 2,
    slik_loan_history: 'kol3',
    active_loans_count: 3,
    monthly_income_idr: 7_500_000,
    total_outstanding_debt_idr: 25_000_000,
    loan_application_amount_idr: 60_000_000,
  },
  high: {
    age: 31,
    employment_status: 'employed',
    employment_type: 'contract',
    relationship_tenure_months: 3,
    is_fraud: true,
    late_payments_last_years: 4,
    slik_loan_history: 'kol4',
    active_loans_count: 5,
    monthly_income_idr: 7_250_000,
    total_outstanding_debt_idr: 39_000_000,
    loan_application_amount_idr: 50_000_000,
  },
};

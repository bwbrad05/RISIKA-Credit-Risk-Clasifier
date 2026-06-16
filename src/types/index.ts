/**
 * Domain types for the Credit Risk Expert System.
 * Mirrors the input contract in the source backend (api/models.py · ClientPayload)
 * and the fact/result shapes from engine/facts.py.
 */

export type EmploymentStatus = 'employed' | 'self_employed' | 'unemployed' | 'retired';
export type EmploymentType = 'permanent' | 'contract' | 'freelance' | 'business_owner';
export type SlikCode = 'kol1' | 'kol2' | 'kol3' | 'kol4' | 'kol5';
export type LoanHistory = 'excellent' | 'good' | 'fair' | 'poor';
export type RiskLevel = 'low' | 'medium' | 'high';

/** Raw user input — one banking applicant. */
export interface ClientPayload {
  age: number;
  employment_status: EmploymentStatus;
  employment_type: EmploymentType;
  relationship_tenure_months: number;
  is_fraud: boolean;
  late_payments_last_years: number;
  slik_loan_history: SlikCode;
  active_loans_count: number;
  monthly_income_idr: number;
  total_outstanding_debt_idr: number;
  loan_application_amount_idr: number;
}

/** Input plus the features derived before the rules run. */
export interface DerivedFacts extends ClientPayload {
  is_blacklisted: boolean;
  loan_history: LoanHistory;
  credit_utilization_ratio: number;
  short_term_debt_per_annual_sales: number;
  annual_income: number;
}

export interface ProfileResult {
  status: RiskLevel;
  rule: string;
  reason: string;
}

export interface FinancialResult {
  level: RiskLevel;
  rule: string;
  reason: string;
}

export interface DecisionResult {
  risk: RiskLevel;
  ruleNumber: number;
  reason: string;
}

/** A single explainability driver: signed contribution with a 0–1 magnitude. */
export interface Factor {
  label: string;
  detail: string;
  impact: number;
  direction: '+' | '-';
}

export interface Recommendation {
  verdict: string;
  text: string;
}

/** The complete result of one assessment. */
export interface AssessmentResult {
  payload: ClientPayload;
  facts: DerivedFacts;
  profile: ProfileResult;
  financial: FinancialResult;
  decision: DecisionResult;
  risk: RiskLevel;
  score: number;
  confidence: number;
  factors: Factor[];
  recommendation: Recommendation;
}

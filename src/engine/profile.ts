import type { DerivedFacts, ProfileResult } from '@/types';
import { PROFILE } from './rules.config';

/**
 * Profile risk — behavioural / credit-history dimension.
 * Ported from engine/rules_profile.py. Rules are evaluated in salience order;
 * the first match wins (the source uses NOT(ProfileStatus()) to the same effect).
 */
export function evaluateProfile(f: DerivedFacts): ProfileResult {
  const late = f.late_payments_last_years;
  const hist = f.loan_history;

  // salience 50 — blacklisted
  if (f.is_blacklisted) {
    return {
      status: 'high',
      rule: 'profile_blacklisted',
      reason: 'The client is blacklisted (fraud flag or SLIK Kol-4/Kol-5), so profile risk is automatically high.',
    };
  }

  // salience 40 — clear high risk
  if (late >= PROFILE.highLatePayments || hist === 'poor') {
    const reasons: string[] = [];
    if (late >= PROFILE.highLatePayments) reasons.push(`There are ${late} late payments in recent years (3 or more).`);
    if (hist === 'poor') reasons.push('The client has a poor loan-history rating.');
    return { status: 'high', rule: 'profile_high_risk', reason: `${reasons.join(' ')} These indicate a high profile risk.` };
  }

  // salience 25 — clear low risk
  if ((hist === 'excellent' || hist === 'good') && late <= PROFILE.lowMaxLate) {
    return {
      status: 'low',
      rule: 'profile_low_risk',
      reason: `A ${hist} loan history with ${late} late payment(s) (1 or fewer) places profile risk at low.`,
    };
  }

  // salience 20 — medium
  if ((hist === 'fair' && late <= 2) || ((hist === 'excellent' || hist === 'good') && late === 2)) {
    return {
      status: 'medium',
      rule: 'profile_medium_risk',
      reason: `A ${hist} loan history with ${late} late payment(s) places profile risk at medium.`,
    };
  }

  // salience -10 — default
  return {
    status: 'medium',
    rule: 'profile_default',
    reason: 'Profile does not clearly fall into high or low, so it defaults to medium.',
  };
}

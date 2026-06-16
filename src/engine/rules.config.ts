/**
 * Rule configuration — every threshold the engine uses lives here so the
 * knowledge base can be tuned without touching engine logic.
 * Values are taken verbatim from the source rules:
 *   engine/rules_profile.py · engine/rules_financial.py · engine/rules_decision.py
 *   ml/model_wrapper.py (SLIK map, blacklist derivation)
 */

import type { LoanHistory, RiskLevel, SlikCode } from '@/types';

/** SLIK (OJK credit-bureau) collectibility ratings, kol1 → kol5. */
export const SLIK: Record<
  SlikCode,
  { label: string; short: string; history: LoanHistory; desc: string; tone: 'safe' | 'watch' | 'adverse' }
> = {
  kol1: { label: 'Kol-1 · Lancar', short: 'Current', history: 'excellent', desc: 'Current — payments on time.', tone: 'safe' },
  kol2: { label: 'Kol-2 · Dalam Perhatian', short: 'Special mention', history: 'good', desc: 'Special mention — 1–90 days late.', tone: 'safe' },
  kol3: { label: 'Kol-3 · Kurang Lancar', short: 'Substandard', history: 'fair', desc: 'Substandard — 91–120 days late.', tone: 'watch' },
  kol4: { label: 'Kol-4 · Diragukan', short: 'Doubtful', history: 'poor', desc: 'Doubtful — 121–180 days late.', tone: 'adverse' },
  kol5: { label: 'Kol-5 · Macet', short: 'Loss', history: 'poor', desc: 'Loss — over 180 days late.', tone: 'adverse' },
};

/** SLIK codes that, on their own, blacklist a profile (with the fraud flag). */
export const BLACKLIST_SLIK: SlikCode[] = ['kol4', 'kol5'];

/** Profile-risk thresholds. */
export const PROFILE = {
  highLatePayments: 3, // >= 3 late payments -> high
  lowMaxLate: 1, // <= 1 late payment (with good/excellent history) -> low
};

/** Financial-stress thresholds. */
export const FINANCIAL = {
  high: { loans: 5, util: 0.75, std: 0.4 }, // any one met -> high
  med: { loansMin: 3, loansMax: 4, utilMin: 0.5, utilMax: 0.75, stdMin: 0.25, stdMax: 0.4 },
  low: { loansMax: 2, util: 0.5, std: 0.25 }, // all met -> low
};

/**
 * Decision matrix (profile × financial → overall risk). Mirrors the 8 specific
 * rules in rules_decision.py; any unmatched pair falls to the medium default
 * (rule 9) — notably (low profile, high financial).
 */
export const DECISION_MATRIX: Record<string, { risk: RiskLevel; ruleNumber: number; reason: string }> = {
  'high|high': { risk: 'high', ruleNumber: 1, reason: 'Profile high and financial stress high → overall risk is high.' },
  'high|medium': { risk: 'high', ruleNumber: 2, reason: 'Profile high with medium financial stress → overall risk is high.' },
  'medium|high': { risk: 'high', ruleNumber: 3, reason: 'Profile medium but financial stress high → overall risk is high.' },
  'high|low': { risk: 'high', ruleNumber: 4, reason: 'Profile high even with low financial stress → overall risk stays high.' },
  'medium|medium': { risk: 'medium', ruleNumber: 5, reason: 'Profile and financial stress both medium → overall risk is medium.' },
  'low|medium': { risk: 'medium', ruleNumber: 6, reason: 'Profile low but financial stress medium → overall risk is medium.' },
  'medium|low': { risk: 'medium', ruleNumber: 7, reason: 'Financial stress low but profile medium → overall risk is medium.' },
  'low|low': { risk: 'low', ruleNumber: 8, reason: 'Profile and financial stress both low → overall risk is low.' },
};

export const DECISION_DEFAULT = (p: RiskLevel, f: RiskLevel) => ({
  risk: 'medium' as RiskLevel,
  ruleNumber: 9,
  reason: `Combination (profile ${p}, financial ${f}) has no specific rule → defaults to medium.`,
});

/**
 * Transparent score weights (visualization only). Higher score = lower risk.
 * The categorical classification always comes from the rules; the score is then
 * anchored into the matching band so the gauge never contradicts the badge.
 */
export const SCORE = {
  base: 100,
  slikPenalty: { kol1: 0, kol2: 5, kol3: 16, kol4: 34, kol5: 46 } as Record<SlikCode, number>,
  latePerEvent: 6,
  lateCap: 30,
  fraud: 38,
  loans: { lowMax: 2, lowPenalty: 0, midMax: 4, midPenalty: 10, highPenalty: 22 },
  utilLowFactor: 14,
  utilMidPenalty: 16,
  utilHighPenalty: 28,
  stdLowFactor: 24,
  stdMidPenalty: 13,
  stdHighPenalty: 24,
  employmentStatus: { unemployed: 16, retired: 6, self_employed: 4, employed: 0 } as Record<string, number>,
  employmentType: { freelance: 6, contract: 4, business_owner: 2, permanent: 0 } as Record<string, number>,
  shortTenureMonths: 12,
  shortTenurePenalty: 6,
  midTenureMonths: 24,
  midTenurePenalty: 3,
};

/** Score band per risk level. */
export const BANDS: Record<RiskLevel, [number, number]> = {
  low: [70, 100],
  medium: [40, 69],
  high: [5, 39],
};

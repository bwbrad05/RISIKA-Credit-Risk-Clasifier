import type { AssessmentResult, ClientPayload } from '@/types';
import { deriveFacts } from './facts';
import { evaluateProfile } from './profile';
import { evaluateFinancial } from './financial';
import { anchorToBand, confidenceFrom, evaluateDecision, rawScore } from './decision';
import { buildFactors, recommend } from './factors';

/**
 * Run the full expert system on one applicant.
 * Pipeline: derive facts → profile rules → financial rules → decision matrix
 *           → score/confidence → explainability → recommendation.
 */
export function assess(payload: ClientPayload): AssessmentResult {
  const facts = deriveFacts(payload);
  const profile = evaluateProfile(facts);
  const financial = evaluateFinancial(facts);
  const decision = evaluateDecision(profile, financial);

  const raw = rawScore(facts);

  return {
    payload,
    facts,
    profile,
    financial,
    decision,
    risk: decision.risk,
    score: anchorToBand(raw, decision.risk),
    confidence: confidenceFrom(raw),
    factors: buildFactors(facts),
    recommendation: recommend(decision.risk),
  };
}

export * from './rules.config';
export { deriveFacts } from './facts';
export { evaluateProfile } from './profile';
export { evaluateFinancial } from './financial';
export { evaluateDecision } from './decision';

/** Static, copy-only content for the marketing & educational sections. */

export const HOW_STEPS = [
  { n: '01', title: 'Enter financial info', body: 'Income, debt, loan size, credit history and employment — in Indonesian Rupiah and SLIK codes.', icon: 'M4 4h16v4H4zM4 12h16M4 16h10' },
  { n: '02', title: 'Expert rules analyse', body: 'Two engines score your profile risk and financial stress independently, then explain themselves.', icon: 'M9 3v4M15 3v4M5 7h14v12H5zM8 12h8M8 16h5' },
  { n: '03', title: 'Risk score generated', body: 'A 3×3 decision matrix combines both dimensions into one classification: low, medium or high.', icon: 'M12 20a8 8 0 1 0-8-8M12 12l4-4M4 12h2' },
  { n: '04', title: 'Recommendation', body: 'A plain-language verdict plus the positive and negative factors that drove it.', icon: 'M9 11l3 3 8-8M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9' },
] as const;

export const FACTOR_CARDS = [
  { icon: 'M3 3v18h18M7 14l3-3 3 3 5-6', title: 'Income stability', body: 'Higher, steadier income widens the gap between what you earn and what you owe.', threshold: 'Annual income = monthly × 12 anchors debt-to-income' },
  { icon: 'M12 2v20M5 7h11a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h12', title: 'Debt burden', body: 'Outstanding debt measured against income. Cross 40% of annual income and stress turns high.', threshold: '≥40% income → <b>high stress</b>' },
  { icon: 'M4 11h16M4 11l4-4M4 11l4 4M20 13H4', title: 'Loan size vs line', body: 'Utilisation pits your debt against the credit you are requesting. Past 75% is a red flag on its own.', threshold: '≥75% utilisation → <b>high stress</b>' },
  { icon: 'M9 3v4M15 3v4M5 7h14v12H5zM8 12h8M8 16h5', title: 'Credit history (SLIK)', body: 'OJK collectibility rating from Kol-1 (current) to Kol-5 (loss). Kol-4/Kol-5 auto-blacklist.', threshold: 'Kol-4 / Kol-5 → <b>high profile</b>' },
  { icon: 'M12 2a10 10 0 1 0 10 10M12 2v10l7 4', title: 'Existing obligations', body: 'More concurrent loans means more competing claims on each paycheque.', threshold: '≥5 active loans → <b>high stress</b>' },
  { icon: 'M16 7a4 4 0 1 0-8 0M3 21v-2a6 6 0 0 1 12 0v2', title: 'Employment status', body: 'Permanent employment reads as steadier repayment capacity than freelance or contract.', threshold: 'Permanent + employed → safest' },
] as const;

export const DEFINITIONS = [
  { emoji: '📊', title: 'Debt-to-income ratio', body: 'How much of your yearly income is already committed to debt. Lenders read a high ratio as thin repayment headroom.', formula: 'DTI = outstanding debt ÷ (monthly income × 12)' },
  { emoji: '💳', title: 'Credit utilisation', body: 'The share of a requested credit line you are already carrying. Above 75% signals financial stress on its own.', formula: 'utilisation = outstanding debt ÷ loan requested' },
  { emoji: '🏦', title: 'Why lenders care', body: 'Credit risk is the probability a borrower will not repay. Pricing it well lets banks lend more widely while staying solvent — and an explainable model lets a borrower fix what is holding them back.', formula: null },
] as const;

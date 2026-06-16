import type { RiskLevel } from '@/types';

export function RiskBadge({ risk, label }: { risk: RiskLevel; label: string }) {
  return (
    <div className={`badge ${risk}`}>
      <i />
      <span>{label}</span>
    </div>
  );
}

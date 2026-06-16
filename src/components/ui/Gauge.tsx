import type { RiskLevel } from '@/types';
import { useCountUp } from '@/hooks/useCountUp';
import { RiskBadge } from './RiskBadge';

const CX = 150;
const CY = 152;
const R = 120;

const polar = (score: number, r = R): [number, number] => {
  const a = ((180 - score * 1.8) * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY - r * Math.sin(a)];
};

const arc = (s0: number, s1: number): string => {
  const [x0, y0] = polar(s0);
  const [x1, y1] = polar(s1);
  const large = s1 - s0 > 50 ? 1 : 0;
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${R} ${R} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};

const TICKS = Array.from({ length: 11 }, (_, i) => {
  const [x0, y0] = polar(i * 10, R - 8);
  const [x1, y1] = polar(i * 10, R - 2);
  return { x0, y0, x1, y1, key: i };
});

interface GaugeProps {
  score: number;
  risk: RiskLevel;
  label: string;
}

export function Gauge({ score, risk, label }: GaugeProps) {
  const animated = useCountUp(score);
  const needleAngle = 90 - (180 - score * 1.8);

  return (
    <div className="flex flex-col items-center">
      <svg className="gauge" viewBox="0 0 300 180" aria-hidden="true">
        <path d={arc(0, 100)} fill="none" stroke="var(--surface-2)" strokeWidth={14} strokeLinecap="round" />
        <path d={arc(0, 39)} fill="none" stroke="var(--high)" strokeWidth={14} strokeLinecap="round" opacity={0.9} />
        <path d={arc(40, 69)} fill="none" stroke="var(--med)" strokeWidth={14} />
        <path d={arc(70, 100)} fill="none" stroke="var(--low)" strokeWidth={14} strokeLinecap="round" opacity={0.95} />
        <g>
          {TICKS.map((t) => (
            <line key={t.key} x1={t.x0} y1={t.y0} x2={t.x1} y2={t.y1} stroke="var(--faint)" strokeWidth={1.5} opacity={0.6} />
          ))}
        </g>
        <g className="needle" style={{ transformOrigin: `${CX}px ${CY}px`, transform: `rotate(${needleAngle}deg)` }}>
          <line x1={CX} y1={CY} x2={CX} y2={CY - R + 24} stroke="var(--text)" strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={CX} cy={CY} r={9} fill="var(--panel)" stroke="var(--text)" strokeWidth={3} />
        </g>
      </svg>
      <div className="-mt-[26px] text-center">
        <div className="mono font-display text-[54px] font-bold leading-none">
          {Math.round(animated)}
          <small className="text-[20px] font-medium text-faint">/100</small>
        </div>
        <RiskBadge risk={risk} label={label} />
      </div>
    </div>
  );
}

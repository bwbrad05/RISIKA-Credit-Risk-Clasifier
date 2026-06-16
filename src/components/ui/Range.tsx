interface RangeProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  display: string;
  hint?: string;
  onChange: (v: number) => void;
}

export function Range({ label, value, min, max, step = 1, display, hint, onChange }: RangeProps) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div className="mb-[22px]">
      <label className="mb-[9px] flex items-baseline justify-between text-[13.5px] font-semibold">
        <span>
          {label}
          {hint && (
            <>
              {' '}
              <span className="cursor-help border-b border-dotted border-line-2 font-mono text-[11px] font-normal text-faint" title={hint}>
                ⓘ
              </span>
            </>
          )}
        </span>
        <span className="font-mono text-[13px] font-semibold text-brand">{display}</span>
      </label>
      <input
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ ['--p' as string]: `${fill}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

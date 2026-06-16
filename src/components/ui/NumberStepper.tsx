interface NumberStepperProps {
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  ariaLabel?: string;
}

export function NumberStepper({ value, min, max, onChange, ariaLabel }: NumberStepperProps) {
  const clamp = (v: number) => Math.max(min, Math.min(max, Math.trunc(v)));
  return (
    <div className="stepper">
      <button type="button" aria-label="decrease" onClick={() => onChange(clamp(value - 1))}>−</button>
      <input inputMode="numeric" aria-label={ariaLabel} value={value} onChange={(e) => onChange(clamp(Number(e.target.value) || 0))} />
      <button type="button" aria-label="increase" onClick={() => onChange(clamp(value + 1))}>+</button>
    </div>
  );
}

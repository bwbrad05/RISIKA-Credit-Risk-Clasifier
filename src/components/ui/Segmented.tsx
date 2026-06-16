interface Option<T extends string> {
  value: T;
  label: string;
  k?: string;
}

interface SegmentedProps<T extends string> {
  value: T;
  options: ReadonlyArray<Option<T>>;
  onChange: (v: T) => void;
  variant?: 'default' | 'slik';
  ariaLabel?: string;
}

export function Segmented<T extends string>({ value, options, onChange, variant = 'default', ariaLabel }: SegmentedProps<T>) {
  return (
    <div className={`seg ${variant === 'slik' ? 'slik' : ''}`} role="group" aria-label={ariaLabel}>
      {options.map((o) => (
        <button key={o.value} type="button" data-k={o.k} aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

interface ToggleProps {
  on: boolean;
  text: string;
  onChange: (v: boolean) => void;
  ariaLabel?: string;
}

export function Toggle({ on, text, onChange, ariaLabel }: ToggleProps) {
  return (
    <div className="flex items-center justify-between rounded-[12px] border border-line-2 bg-surface px-4 py-[14px]">
      <span className="text-[13.5px] text-muted">{text}</span>
      <button type="button" className="toggle-tw" aria-pressed={on} aria-label={ariaLabel} onClick={() => onChange(!on)} />
    </div>
  );
}

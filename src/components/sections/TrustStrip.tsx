export function TrustStrip() {
  const item = "flex items-center gap-[9px] font-mono text-[13px] text-muted before:h-[6px] before:w-[6px] before:rounded-[2px] before:bg-brand before:content-['']";
  return (
    <div className="border-y border-line bg-[color-mix(in_srgb,var(--surface)_50%,transparent)]">
      <div className="wrap flex flex-wrap justify-center gap-10 py-[22px]">
        <span className={item}><b className="text-text">Profile risk</b> · history &amp; behaviour</span>
        <span className={item}><b className="text-text">Financial stress</b> · debt &amp; utilisation</span>
        <span className={item}><b className="text-text">SLIK</b> Kol-1 → Kol-5 collectibility</span>
        <span className={item}><b className="text-text">Rupiah-native</b> inputs</span>
      </div>
    </div>
  );
}

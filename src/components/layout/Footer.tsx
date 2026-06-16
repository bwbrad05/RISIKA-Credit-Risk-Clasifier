export function Footer() {
  const fl = 'block py-[5px] text-sm text-muted transition hover:text-text';
  const fh = 'mb-4 font-mono text-[11px] uppercase tracking-[.1em] text-faint';
  return (
    <footer className="mt-10 border-t border-line bg-[color-mix(in_srgb,var(--surface)_40%,transparent)] pb-9 pt-14">
      <div className="wrap">
        <div className="mb-9 flex items-start gap-[11px] rounded-[12px] border border-[color-mix(in_srgb,var(--med)_30%,transparent)] bg-med-dim px-4 py-[13px] text-[13px] text-text">
          <svg className="mt-[1px] shrink-0 text-med" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
          </svg>
          <span>
            <b>Educational simulator — not financial advice.</b> RISIKA runs entirely in your browser. No inputs are
            stored, sent, or shared. Classifications come from a transparent rule set, not a credit bureau.
          </span>
        </div>
        <div className="mb-10 grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-8 max-[980px]:grid-cols-2">
          <div>
            <a className="flex items-center gap-[11px] font-display text-[18px] font-bold" href="#top">
              <span className="brand-mark">R</span> RISIKA
            </a>
            <p className="mt-[14px] max-w-[300px] text-sm text-muted">A frontend-only expert system that teaches how rule-based credit risk assessment really works.</p>
          </div>
          <div>
            <h4 className={fh}>Explore</h4>
            <a className={fl} href="#how">How it works</a>
            <a className={fl} href="#factors">Risk factors</a>
            <a className={fl} href="#assess">Simulator</a>
            <a className={fl} href="#learn">Learn</a>
          </div>
          <div>
            <h4 className={fh}>Concepts</h4>
            <a className={fl} href="#learn">SLIK collectibility</a>
            <a className={fl} href="#learn">Debt-to-income</a>
            <a className={fl} href="#learn">Credit utilisation</a>
            <a className={fl} href="#assess">Profile vs financial</a>
          </div>
          <div>
            <h4 className={fh}>Engine</h4>
            <a className={fl} href="#assess">9 decision rules</a>
            <a className={fl} href="#assess">2 risk dimensions</a>
            <a className={fl} href="#assess">Live recompute</a>
            <a className={fl} href="#learn">Full explainability</a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-[14px] border-t border-line pt-6 text-[13px] text-faint">
          <span>© 2026 RISIKA · Educational project</span>
          <span className="mono">Rule engine ported faithfully from the source expert system</span>
        </div>
      </div>
    </footer>
  );
}

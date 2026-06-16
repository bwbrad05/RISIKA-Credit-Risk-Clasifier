import { useTheme } from '@/hooks/useTheme';

const Sun = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.39 5.39 0 0 1-4.4 2.26 5.4 5.4 0 0 1-5.4-5.4c0-1.81.89-3.4 2.26-4.4-.44-.06-.9-.1-1.36-.1z" />
  </svg>
);

export function Nav() {
  const { theme, toggle } = useTheme();
  const link = 'rounded-[9px] px-3 py-2 text-sm font-medium text-muted transition hover:bg-line hover:text-text';
  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-[color-mix(in_srgb,var(--bg)_72%,transparent)] backdrop-blur-[14px]">
      <div className="wrap flex h-16 items-center gap-[18px]">
        <a className="flex items-center gap-[11px] font-display text-[18px] font-bold tracking-[-.02em]" href="#top">
          <span className="brand-mark">R</span> RISIKA
        </a>
        <div className="ml-[14px] flex gap-[6px] max-[980px]:hidden">
          <a className={link} href="#how">How it works</a>
          <a className={link} href="#factors">Risk factors</a>
          <a className={link} href="#assess">Assessment</a>
          <a className={link} href="#learn">Learn</a>
        </div>
        <div className="ml-auto flex items-center gap-[10px]">
          <button className="icon-btn" onClick={toggle} aria-label="Toggle colour theme" title="Toggle theme">
            {theme === 'dark' ? <Moon /> : <Sun />}
          </button>
          <a className="btn btn-primary max-[600px]:hidden" href="#assess">Try the assessment</a>
        </div>
      </div>
    </nav>
  );
}

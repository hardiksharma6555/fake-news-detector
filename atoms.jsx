// Shared atoms: icon helper, palette, hooks, primitives
const { useEffect, useState, useRef, useCallback, useMemo } = React;

// Lucide icon helper — render any lucide icon by name
function Icon({ name, size = 16, className = '', strokeWidth = 1.75, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = '';
    const node = window.lucide.createElement(window.lucide[name] || window.lucide.Circle);
    node.setAttribute('width', size);
    node.setAttribute('height', size);
    node.setAttribute('stroke-width', strokeWidth);
    ref.current.appendChild(node);
  }, [name, size, strokeWidth]);
  return <span ref={ref} className={`inline-flex items-center justify-center ${className}`} {...rest} />;
}

// Verdict palette — used everywhere
const VERDICT = {
  VERIFIED:    { label: 'VERIFIED',    color: '#10B981', bg: 'rgba(16,185,129,0.12)',  ring: 'rgba(16,185,129,0.35)',  glyph: '✓' },
  MISLEADING:  { label: 'MISLEADING',  color: '#F59E0B', bg: 'rgba(245,158,11,0.12)',  ring: 'rgba(245,158,11,0.35)',  glyph: '!' },
  FAKE:        { label: 'FAKE',        color: '#F43F5E', bg: 'rgba(244,63,94,0.12)',   ring: 'rgba(244,63,94,0.35)',   glyph: '✕' },
  UNVERIFIED:  { label: 'UNVERIFIED',  color: '#64748B', bg: 'rgba(100,116,139,0.14)', ring: 'rgba(100,116,139,0.35)', glyph: '?' },
};

// Reveal-on-scroll
function useReveal() {
  useEffect(() => {
    const reveal = (el) => el.classList.add('visible');

    // First pass: anything already in viewport on mount becomes visible
    // immediately (no flash on initial render).
    const checkInitial = () => {
      const vh = window.innerHeight;
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh - 40 && r.bottom > 0) reveal(el);
      });
    };

    // Run immediately AND after a frame, to cover post-mount layout.
    checkInitial();
    const raf1 = requestAnimationFrame(() => {
      checkInitial();
      requestAnimationFrame(checkInitial);
    });

    // Observer for elements that scroll into view later
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          reveal(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => io.observe(el));

    // Safety net: if anything is still hidden after 1.2s (e.g. observer
    // never fired due to fonts/layout shifts), force-check once more.
    const safety = setTimeout(checkInitial, 1200);

    return () => {
      cancelAnimationFrame(raf1);
      clearTimeout(safety);
      io.disconnect();
    };
  }, []);
}

// Animated counter that triggers when in view
function Counter({ to, suffix = '', prefix = '', duration = 1400, decimals = 0, format }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setSeen(true); });
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen) return;
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  const display = format ? format(val) : val.toFixed(decimals);
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

// Verdict badge — large + small variants
function VerdictBadge({ kind, confidence, size = 'md', pulse = false }) {
  const v = VERDICT[kind] || VERDICT.UNVERIFIED;
  const sizes = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-[11px] px-2.5 py-1 gap-1.5',
    lg: 'text-xs px-3 py-1.5 gap-2',
  }[size];
  return (
    <span
      className={`inline-flex items-center font-mono font-semibold tracking-wider rounded-sm ${sizes}`}
      style={{ background: v.bg, color: v.color, border: `1px solid ${v.ring}` }}
    >
      <span
        className={`inline-block rounded-full ${pulse ? 'verdict-pulse' : ''}`}
        style={{ width: size === 'lg' ? 8 : 6, height: size === 'lg' ? 8 : 6, background: v.color, color: v.color }}
      />
      {v.label}
      {confidence != null && (
        <span className="opacity-70 ml-1 font-medium">· {confidence}%</span>
      )}
    </span>
  );
}

// Section heading helpers
function Eyebrow({ children, tone = 'teal' }) {
  const tones = {
    teal: 'text-brand-teal border-brand-teal/30 bg-brand-teal/5',
    sky: 'text-brand-sky border-brand-sky/30 bg-brand-sky/5',
    warm: 'text-fg-warm border-fg-warm/20 bg-fg-warm/5',
  }[tone];
  return (
    <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] uppercase tracking-[0.18em] font-mono font-medium border ${tones}`}>
      {children}
    </div>
  );
}

function SectionTitle({ kicker, title, sub, align = 'left' }) {
  const a = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <div className={`max-w-3xl ${a} reveal`}>
      {kicker && <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-teal mb-3">{kicker}</div>}
      <h2 className="font-serif font-semibold text-fg-warm text-[40px] md:text-[52px] leading-[1.05] tracking-tightish">
        {title}
      </h2>
      {sub && <p className="text-fg-muted text-[17px] leading-relaxed mt-5 max-w-2xl">{sub}</p>}
    </div>
  );
}

// Source chip used in verdict cards
function SourceChip({ name, domain, date, kind }) {
  const initial = (name || domain || '?').charAt(0).toUpperCase();
  // Deterministic pastel hue from string
  const hash = [...(domain || name || '')].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 0);
  const hue = Math.abs(hash) % 360;
  return (
    <a className="group flex items-center gap-2 px-2.5 py-1.5 rounded border border-ink-700 bg-ink-800/60 hover:bg-ink-700/60 hover:border-brand-teal/40 transition-colors text-[12px]">
      <span
        className="w-4 h-4 rounded-sm grid place-items-center text-[9px] font-bold text-white/95 flex-shrink-0"
        style={{ background: `hsl(${hue} 55% 35%)` }}
      >{initial}</span>
      <span className="text-fg/90 font-medium truncate max-w-[180px]">{name}</span>
      {date && <span className="text-fg-muted font-mono text-[10px] hidden sm:inline">· {date}</span>}
      <Icon name="ArrowUpRight" size={11} className="text-fg-muted group-hover:text-brand-teal transition-colors" />
    </a>
  );
}

// Confidence bar
function ConfidenceBar({ value, color = '#14B8A6', delay = 0 }) {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setTimeout(() => setW(value), delay);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value, delay]);
  return (
    <div ref={ref} className="w-full h-1 rounded-full bg-ink-700 overflow-hidden">
      <div
        className="h-full rounded-full transition-[width] duration-[1400ms] ease-out"
        style={{ width: `${w}%`, background: color, boxShadow: `0 0 12px ${color}66` }}
      />
    </div>
  );
}

Object.assign(window, {
  Icon, VERDICT, useReveal, Counter, VerdictBadge, Eyebrow, SectionTitle, SourceChip, ConfidenceBar,
});

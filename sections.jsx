// All middle/lower sections: Navbar, Trust strip, Modalities, Pipeline, Anatomy,
// Comparison, Examples gallery, Use cases, Sources, Stats, Testimonials,
// Methodology, API, Compliance, FAQ, Final CTA, Footer, Floating action.

const NAV_LINKS = [
  { label: 'How it works',    href: '#how' },
  { label: 'Modalities',      href: '#modalities' },
  { label: 'For Newsrooms',   href: '#newsrooms' },
  { label: 'API',             href: '#api' },
  { label: 'Methodology',     href: '#methodology' },
];

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5 group">
      <span className="relative w-8 h-8 rounded-md grid place-items-center bg-ink-800 border border-ink-700 group-hover:border-brand-teal/50 transition-colors">
        <Icon name="Search" size={15} className="text-brand-teal" strokeWidth={2.2} />
        <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-brand-teal grid place-items-center text-ink-900 text-[8px] font-bold border-2 border-ink-900">
          ✓
        </span>
      </span>
      <span className="font-serif font-semibold text-fg-warm text-[18px] tracking-tightish">Verdix</span>
    </a>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all ${scrolled ? 'bg-ink-900/85 backdrop-blur border-b border-ink-700' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} className="text-[13px] text-fg-muted hover:text-fg-warm transition-colors">{l.label}</a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2.5">
          <button className="text-[13px] text-fg-muted hover:text-fg px-3 py-1.5">Sign in</button>
          <button className="text-[13px] font-semibold bg-brand-teal text-ink-900 px-3.5 py-2 rounded hover:bg-brand-teal/90 transition-colors whitespace-nowrap">Try Verdix Free</button>
        </div>
        <button className="md:hidden text-fg" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'X' : 'Menu'} size={20} />
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-ink-700 bg-ink-900/95 backdrop-blur px-6 py-4 space-y-3">
          {NAV_LINKS.map((l) => <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block text-[14px] text-fg-muted">{l.label}</a>)}
          <div className="flex gap-2 pt-2">
            <button className="flex-1 text-[13px] py-2 rounded border border-ink-700">Sign in</button>
            <button className="flex-1 text-[13px] py-2 rounded bg-brand-teal text-ink-900 font-semibold">Try Free</button>
          </div>
        </div>
      )}
    </header>
  );
}

const TRUST_LOGOS = [
  'Reuters Institute', 'AP', 'AFP', 'Bellingcat', 'PolitiFact',
  'Snopes', 'Logically', 'Full Fact', 'Maldita', 'Chequeado',
];
function TrustStrip() {
  const dup = [...TRUST_LOGOS, ...TRUST_LOGOS];
  return (
    <section className="py-12 border-y border-ink-700/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center text-[11px] uppercase tracking-[0.22em] font-mono text-fg-muted mb-6">
          Trusted by editorial teams at
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-ink-900 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-ink-900 to-transparent z-10 pointer-events-none" />
          <div className="flex marquee-track gap-12 whitespace-nowrap">
            {dup.map((name, i) => (
              <span key={i} className="font-serif text-[19px] text-fg-muted/70 hover:text-fg-warm transition-colors tracking-tightish">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const MODALITIES = [
  { icon: 'Type',       chip: '#14B8A6', title: 'Text & Headlines', bullets: ['Claim extraction','Source attribution','Semantic search','Lexical manipulation flags'], target: 'covid' },
  { icon: 'Link2',      chip: '#38BDF8', title: 'Article URLs',     bullets: ['Full-page scraping','Byline & domain reputation','Citation chain analysis','Edit-history checks'], target: 'quake' },
  { icon: 'AudioLines', chip: '#F59E0B', title: 'Audio Clips',      bullets: ['Transcript extraction','Voice clone detection','Prosody analysis','Claim-by-claim verification'], target: 'voice' },
  { icon: 'Video',      chip: '#F43F5E', title: 'Video Content',    bullets: ['Frame-level deepfake detection','Lip-sync verification','Scene provenance','Reverse-clip search'], target: 'video' },
  { icon: 'Image',      chip: '#10B981', title: 'Images',           bullets: ['Reverse image search','ELA tampering localization','AI-generation fingerprinting','EXIF/metadata audit'], target: 'protest' },
  { icon: 'AtSign',     chip: '#A78BFA', title: 'Social Posts',     bullets: ['Cross-platform context','Engagement-anomaly detection','Coordinated-inauthentic-behavior','Original-source tracing'], target: 'breach' },
];

function Modalities() {
  return (
    <section id="modalities" className="py-24 border-t border-ink-700/60">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          kicker="Modalities"
          title="Verify any format. Find the truth."
          sub="The same rigorous pipeline, adapted to whichever format the claim arrives in."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
          {MODALITIES.map((m, i) => (
            <div key={m.title} className="reveal group rounded-md border border-ink-700 bg-ink-800/70 p-6 hover:-translate-y-1 hover:border-brand-teal/40 transition-all" style={{ transitionDelay: `${i * 40}ms` }}>
              <span className="w-9 h-9 rounded grid place-items-center mb-4" style={{ background: `${m.chip}1f`, color: m.chip, border: `1px solid ${m.chip}55` }}>
                <Icon name={m.icon} size={17} />
              </span>
              <h3 className="font-serif text-fg-warm text-[22px] tracking-tightish mb-3">{m.title}</h3>
              <ul className="space-y-1.5 mb-5">
                {m.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[13px] text-fg/85">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-fg-muted flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <a href={`#example-${m.target}`} className="text-[12px] font-medium text-brand-teal hover:text-brand-teal/80 inline-flex items-center gap-1">
                See an example <Icon name="ArrowRight" size={11} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PIPELINE = [
  { n: '01', icon: 'Inbox',        title: 'Ingest',         desc: 'Accept text, audio, video, image, URL, or social post.' },
  { n: '02', icon: 'Scissors',     title: 'Extract Claims', desc: 'NLP segments the input into atomic, verifiable claims.' },
  { n: '03', icon: 'ScanLine',     title: 'Forensic Check', desc: 'Deepfake, manipulation, and provenance analysis (media inputs).' },
  { n: '04', icon: 'Network',      title: 'Cross-Reference',desc: 'Match each claim against 200+ sources and primary documents.' },
  { n: '05', icon: 'BadgeCheck',   title: 'Verdict + Evidence', desc: 'Labeled verdict, confidence, sources, and chain-of-thought rationale.' },
];

function Pipeline() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setProgress(100); }), { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id="how" className="py-24 border-t border-ink-700/60">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle kicker="How it works" title="A pipeline you can audit, end-to-end." sub="Five stages. Every output is reproducible and traceable to its sources." />
        <div ref={ref} className="relative mt-16">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-[36px] left-[60px] right-[60px] h-px bg-ink-700" />
          <div className="hidden lg:block absolute top-[36px] left-[60px] h-px bg-brand-teal transition-[width] duration-[2000ms] ease-out" style={{ width: `calc(${progress}% - 120px)`, boxShadow: '0 0 12px rgba(20,184,166,0.6)' }} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PIPELINE.map((s, i) => (
              <div key={s.n} className="reveal relative" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="relative z-10 mx-auto w-[72px] h-[72px] rounded-full border border-ink-700 bg-ink-900 grid place-items-center mb-4">
                  <Icon name={s.icon} size={22} className="text-brand-teal" />
                </div>
                <div className="text-center space-y-2">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-fg-muted">{s.n}</div>
                  <h3 className="font-serif text-fg-warm text-[19px] tracking-tightish">{s.title}</h3>
                  <p className="text-[12.5px] text-fg-muted leading-relaxed px-2">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Anatomy() {
  const tax = EXAMPLES[0];
  // Callouts — relative positions around card
  const callouts = [
    { side: 'left', top: '6%',   label: 'Verdict + confidence',         hint: 'colored pill + mono confidence' },
    { side: 'left', top: '38%',  label: 'Atomic claim breakdown',       hint: 'each sub-claim, individually verdicted' },
    { side: 'right', top: '12%', label: 'Original claim & source',      hint: 'serif quote, byline, modality' },
    { side: 'right', top: '54%', label: 'Cross-referenced evidence',    hint: 'clickable source chips' },
    { side: 'right', top: '88%', label: 'Audit trail',                  hint: 'report ID, methodology version, runtime' },
  ];
  return (
    <section id="anatomy" className="py-24 border-t border-ink-700/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle kicker="Anatomy of a verdict" title="Read the proof, not just the label." sub="Every Verdix output is dissectable. Here is what's inside one." />
        <div className="relative mt-16 grid lg:grid-cols-[1fr_minmax(420px,520px)_1fr] gap-6 items-start">
          {/* Left callouts */}
          <div className="hidden lg:flex flex-col gap-8 pt-12">
            {callouts.filter(c => c.side === 'left').map((c) => (
              <div key={c.label} className="reveal text-right">
                <div className="text-brand-teal font-mono text-[10px] uppercase tracking-[0.2em] mb-1">→ {c.label}</div>
                <div className="text-fg-muted text-[12px]">{c.hint}</div>
                <div className="ml-auto mt-2 w-12 h-px bg-brand-teal/40" />
              </div>
            ))}
          </div>
          {/* Card */}
          <div className="reveal">
            <VerdictCard data={tax} expanded />
          </div>
          {/* Right callouts */}
          <div className="hidden lg:flex flex-col gap-8 pt-4">
            {callouts.filter(c => c.side === 'right').map((c) => (
              <div key={c.label} className="reveal">
                <div className="text-brand-teal font-mono text-[10px] uppercase tracking-[0.2em] mb-1">{c.label} ←</div>
                <div className="text-fg-muted text-[12px]">{c.hint}</div>
                <div className="mt-2 w-12 h-px bg-brand-teal/40" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  const left = [
    { label: 'Source hunting', val: 100 },
    { label: 'Cross-referencing', val: 100 },
    { label: 'Media forensics', val: 100 },
    { label: 'Translation', val: 100 },
    { label: 'Report writing', val: 100 },
  ];
  const right = [
    { label: 'Source hunting', val: 100 },
    { label: 'Cross-referencing', val: 100 },
    { label: 'Media forensics', val: 100 },
    { label: 'Translation', val: 100 },
    { label: 'Report writing', val: 100 },
  ];
  return (
    <section className="py-24 border-t border-ink-700/60">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle kicker="Same rigor. 700× faster." title="Traditional fact-checking vs. Verdix." />
        <div className="grid md:grid-cols-2 gap-5 mt-12">
          {/* Manual */}
          <div className="reveal rounded-md border border-ink-700 bg-ink-800/70 p-6">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-serif text-[22px] text-fg-warm tracking-tightish">Manual fact-checking workflow</h3>
              <Icon name="UserRound" size={16} className="text-fg-muted" />
            </div>
            <p className="text-fg-muted text-[13px] mb-6">Bottlenecked by human bandwidth.</p>
            <div className="space-y-3">
              {left.map((b, i) => (
                <div key={b.label}>
                  <div className="flex justify-between text-[12px] mb-1.5"><span className="text-fg/85">{b.label}</span><span className="font-mono text-fg-muted">manual</span></div>
                  <ConfidenceBar value={b.val} color="#94A0B5" delay={i * 100} />
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-ink-700 flex items-baseline justify-between">
              <span className="font-serif text-[28px] text-fg-warm">~6 hours</span>
              <span className="font-mono text-[11px] text-fg-muted uppercase tracking-wider">per claim</span>
            </div>
          </div>
          {/* Verdix */}
          <div className="reveal rounded-md border border-brand-teal/40 bg-ink-800/70 p-6 relative overflow-hidden" style={{ boxShadow: '0 30px 80px -40px rgba(20,184,166,0.4)' }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(400px 200px at 80% 0%, rgba(20,184,166,0.08), transparent 70%)' }} />
            <div className="relative">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-serif text-[22px] text-fg-warm tracking-tightish">Verdix verification pipeline</h3>
                <Icon name="Zap" size={16} className="text-brand-teal" />
              </div>
              <p className="text-fg-muted text-[13px] mb-6">Same rigor. 700× faster.</p>
              <div className="space-y-3">
                {right.map((b, i) => (
                  <div key={b.label}>
                    <div className="flex justify-between text-[12px] mb-1.5"><span className="text-fg/85">{b.label}</span><span className="font-mono text-brand-teal">automated</span></div>
                    <ConfidenceBar value={b.val} color="#14B8A6" delay={i * 100} />
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-brand-teal/30 flex items-baseline justify-between">
                <span className="font-serif text-[28px] text-fg-warm">~30 seconds</span>
                <span className="font-mono text-[11px] text-brand-teal uppercase tracking-wider">per claim</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExamplesGallery() {
  const FILTERS = ['All','TEXT','URL','AUDIO','VIDEO','IMAGE','SOCIAL'];
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? EXAMPLES : EXAMPLES.filter((e) => e.modality === filter);
  return (
    <section id="examples" className="py-24 border-t border-ink-700/60">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle kicker="Live examples" title="Real verdicts. Real evidence." sub="Every card below is structured the same way: claim, breakdown, sources, forensics, audit trail." />
        <div className="flex flex-wrap items-center gap-2 mt-10 reveal">
          {FILTERS.map((f) => {
            const on = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.18em] border transition-colors ${on ? 'bg-brand-teal/15 border-brand-teal/40 text-brand-teal' : 'border-ink-700 text-fg-muted hover:text-fg hover:border-ink-600'}`}
              >
                {f}
              </button>
            );
          })}
          <span className="ml-auto text-[11px] font-mono text-fg-muted">{filtered.length} verdicts</span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {filtered.map((ex) => (
            <div key={ex.id} id={`example-${ex.id}`} className="reveal">
              <VerdictCard data={ex} onClick={() => {}} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const USE_CASES = [
  { icon: 'Newspaper',     title: 'Newsrooms',         desc: 'Verify breaking claims before publishing — without slowing the desk.' },
  { icon: 'Share2',        title: 'Social Platforms',  desc: 'Flag misinformation at upload with an auditable, appealable verdict.' },
  { icon: 'GraduationCap', title: 'Educators',         desc: 'Teach media literacy with live, transparent demos in any classroom.' },
  { icon: 'FlaskConical',  title: 'Researchers',       desc: 'Bulk-analyze datasets of contested content with reproducible reports.' },
  { icon: 'Landmark',      title: 'Governments & NGOs', desc: 'Monitor information operations and document influence campaigns.' },
  { icon: 'Users',         title: 'Citizens',          desc: 'Check anything before you share it — in under a minute.' },
];
function UseCases() {
  return (
    <section id="newsrooms" className="py-24 border-t border-ink-700/60">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle kicker="Who it's for" title="Built for anyone responsible for the truth." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
          {USE_CASES.map((u) => (
            <div key={u.title} className="reveal rounded-md border border-ink-700 bg-ink-800/70 p-5 hover:-translate-y-1 hover:border-brand-teal/40 transition-all">
              <span className="w-9 h-9 rounded grid place-items-center bg-brand-teal/10 text-brand-teal border border-brand-teal/25 mb-3">
                <Icon name={u.icon} size={16} />
              </span>
              <h3 className="font-serif text-fg-warm text-[20px] tracking-tightish mb-1.5">{u.title}</h3>
              <p className="text-[13px] text-fg-muted leading-relaxed">{u.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const SOURCE_CATS = [
  { icon: 'Newspaper',   title: 'Trusted news outlets',     count: '180+', desc: 'Vetted publications across 40 countries.' },
  { icon: 'Landmark',    title: 'Primary documents',        count: '25K/d', desc: 'Government records, court filings, SEC disclosures.' },
  { icon: 'CheckCircle2',title: 'Fact-checking databases',  count: 'IFCN', desc: 'PolitiFact, Snopes, AFP Factuel, Boom Live, Alt News.' },
  { icon: 'Microscope',  title: 'Scientific & academic',    count: '12M+', desc: 'PubMed, Nature, Lancet, peer-reviewed journals.' },
  { icon: 'BarChart3',   title: 'Open data',                count: 'WHO·UN', desc: 'WHO, World Bank, UN, USGS, national statistics agencies.' },
  { icon: 'Globe2',      title: 'Wire services',            count: '4 majors', desc: 'AP, Reuters, AFP, PTI.' },
];
function Sources() {
  return (
    <section className="py-24 border-t border-ink-700/60">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
        <div className="reveal">
          <Eyebrow tone="sky"><span>Source intelligence</span></Eyebrow>
          <h2 className="font-serif font-semibold text-fg-warm text-[40px] md:text-[48px] leading-[1.05] tracking-tightish mt-5">
            Where the truth comes from.
          </h2>
          <p className="text-fg-muted text-[16px] leading-relaxed mt-5">
            Every verdict is anchored to primary documents and corroborating reporting. We aggregate, weight,
            and continuously audit our source registry — and we publish the methodology behind every score.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-ink-700">
            {[
              ['200+','sources'],['40','countries'],['12','languages'],['IFCN','aligned'],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-serif text-fg-warm text-[28px] tracking-tightish">{n}</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-muted mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {SOURCE_CATS.map((s, i) => (
            <div key={s.title} className="reveal rounded-md border border-ink-700 bg-ink-800/70 p-4 flex items-start gap-3" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="w-9 h-9 rounded grid place-items-center bg-ink-900 border border-ink-700 text-brand-sky flex-shrink-0">
                <Icon name={s.icon} size={15} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-fg/95 text-[14px] font-medium">{s.title}</h4>
                  <span className="font-mono text-[10px] text-brand-teal whitespace-nowrap">{s.count}</span>
                </div>
                <p className="text-[12px] text-fg-muted leading-relaxed mt-1">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsStrip() {
  const stats = [
    { v: 2.4, suffix: 'M+', label: 'Claims verified', fmt: (x) => x.toFixed(1) },
    { v: 94, suffix: '%', label: 'Agreement with human fact-checkers' },
    { v: 30, suffix: 's', prefix: '<', label: 'Median verdict time' },
    { v: 40, suffix: '', label: 'Countries covered' },
  ];
  return (
    <section className="py-16 border-y border-ink-700 bg-ink-850">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center reveal">
            <div className="font-serif font-semibold text-fg-warm text-[44px] md:text-[56px] tracking-tightish leading-none">
              <Counter to={s.v} suffix={s.suffix} prefix={s.prefix || ''} format={s.fmt} />
            </div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fg-muted mt-3">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  { quote: 'Verdix shaved hours off our breaking-news verification cycle. The audit trail is what convinced our editor.', author: 'Investigations Editor', org: 'Major International Daily' },
  { quote: 'The deepfake forensics caught a manipulated clip our team had already cleared. That alone paid for the year.', author: 'Head of Trust & Safety', org: 'Global Social Platform' },
  { quote: 'Open methodology, published bias audits, IFCN alignment — it speaks our language.', author: 'Director', org: 'Independent Fact-Check Org' },
  { quote: 'We integrate the API at the moderation layer. Latency is well under our SLA.', author: 'Engineering Lead', org: 'Video Platform' },
  { quote: 'For a small newsroom this is force-multiplier infrastructure. Same rigor, far less burnout.', author: 'Managing Editor', org: 'Regional Investigative Outlet' },
];
function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  return (
    <section className="py-24 border-t border-ink-700/60">
      <div className="max-w-4xl mx-auto px-6 text-center reveal">
        <Eyebrow tone="warm"><span>From the desk</span></Eyebrow>
        <Icon name="Quote" size={28} className="text-brand-teal/60 mt-8 mx-auto" />
        <blockquote className="font-serif italic text-fg-warm text-[26px] md:text-[34px] leading-[1.25] tracking-tightish mt-6">
          "{t.quote}"
        </blockquote>
        <div className="mt-8 text-[13px]">
          <div className="text-fg/95 font-medium">{t.author}</div>
          <div className="text-fg-muted">{t.org}</div>
        </div>
        <div className="flex items-center justify-center gap-4 mt-10">
          <button onClick={() => setI((i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="w-9 h-9 rounded-full border border-ink-700 grid place-items-center hover:border-brand-teal/50 hover:text-brand-teal text-fg-muted">
            <Icon name="ChevronLeft" size={15} />
          </button>
          <div className="flex gap-1.5">
            {TESTIMONIALS.map((_, k) => (
              <button key={k} onClick={() => setI(k)} className={`h-1 rounded-full transition-all ${k === i ? 'w-6 bg-brand-teal' : 'w-1.5 bg-ink-600'}`} />
            ))}
          </div>
          <button onClick={() => setI((i + 1) % TESTIMONIALS.length)} className="w-9 h-9 rounded-full border border-ink-700 grid place-items-center hover:border-brand-teal/50 hover:text-brand-teal text-fg-muted">
            <Icon name="ChevronRight" size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}

function Methodology() {
  const cols = [
    { icon: 'FileBadge2',   title: 'Documented model card', body: 'Architecture, training data sources, and known limitations are published openly and updated with every release.' },
    { icon: 'Scale',        title: 'Bias audits',           body: 'Quarterly third-party audits across language, geography, and political spectrum. Results are published in full.' },
    { icon: 'FileLock2',    title: 'Verdict audit trail',   body: 'Every verdict ships with a reproducible report ID showing exactly which sources, models, and rules were applied.' },
  ];
  return (
    <section id="methodology" className="py-24 border-t border-ink-700/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="paper rounded-md border border-fg-warm/30 p-10 md:p-14 reveal" style={{ boxShadow: '0 40px 80px -30px rgba(244,238,220,0.15)' }}>
          <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-900/60 mb-6">
            <span className="w-6 h-px bg-ink-900/40" />
            Methodology · v3.2 · published Apr 2026
          </div>
          <h2 className="font-serif font-semibold text-ink-900 text-[40px] md:text-[56px] leading-[1.05] tracking-tightish max-w-2xl">
            Open methodology.<br />
            <span className="italic font-normal">Auditable verdicts.</span>
          </h2>
          <p className="text-ink-900/70 text-[16px] leading-relaxed max-w-2xl mt-5">
            We treat fact-checking as a craft, not a black box. Every component of the pipeline is documented,
            every output is reproducible, every model has known limitations we publish openly.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12 pt-10 border-t border-ink-900/15">
            {cols.map((c) => (
              <div key={c.title}>
                <span className="w-10 h-10 rounded grid place-items-center bg-ink-900/5 border border-ink-900/15 text-ink-900 mb-4">
                  <Icon name={c.icon} size={18} />
                </span>
                <h3 className="font-serif text-ink-900 text-[22px] tracking-tightish mb-2">{c.title}</h3>
                <p className="text-ink-900/70 text-[14px] leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-6 border-t border-ink-900/15 flex flex-wrap items-center justify-between gap-4">
            <div className="font-mono text-[11px] text-ink-900/60">
              Report sample: <span className="text-ink-900">VRF-8842 · MISLEADING · 87% · 24s · 14 sources</span>
            </div>
            <a className="text-[13px] font-semibold text-ink-900 inline-flex items-center gap-1 group">
              Read full methodology
              <Icon name="ArrowRight" size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ApiSection() {
  const code = [
    ['from verdix import Verdix',                      'k'],
    ['',                                                ''],
    ['client = Verdix(api_key="vd_live_\u2026")',      'i'],
    ['',                                                ''],
    ['result = client.verify(',                         'f'],
    ['    text="Government announces 50% tax \u2026",', 'a'],
    ['    depth="standard",',                           'a'],
    ['    deepfake=True,',                              'a'],
    [')',                                                'f'],
    ['',                                                ''],
    ['print(result.verdict)        # "MISLEADING"',    'c'],
    ['print(result.confidence)     # 0.87',            'c'],
    ['print(result.claims)         # [\u2026]',         'c'],
    ['print(result.evidence)       # [\u2026]',         'c'],
    ['print(result.report_id)      # "VRF-8842"',     'c'],
  ];
  const colorOf = (k) => ({
    k: 'text-[#F472B6]', i: 'text-fg', f: 'text-[#38BDF8]', a: 'text-fg/90', c: 'text-fg-muted',
  })[k] || 'text-fg';
  return (
    <section id="api" className="py-24 border-t border-ink-700/60">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_1.1fr] gap-10 items-start">
        <div className="reveal">
          <Eyebrow tone="teal"><span>API & Integrations</span></Eyebrow>
          <h2 className="font-serif font-semibold text-fg-warm text-[40px] md:text-[48px] leading-[1.05] tracking-tightish mt-5">
            Drop a verdict into your stack.
          </h2>
          <p className="text-fg-muted text-[16px] leading-relaxed mt-5">
            Three integration surfaces — REST, Python SDK, and a streaming webhook — for verifying single
            claims or full upload pipelines.
          </p>
          <div className="grid sm:grid-cols-3 gap-3 mt-8">
            {[
              { icon: 'Cable',     t: 'REST API',     d: 'OpenAPI spec' },
              { icon: 'Terminal',  t: 'Python SDK',   d: 'pip install verdix' },
              { icon: 'Webhook',   t: 'Webhook stream', d: 'Real-time push' },
            ].map((s) => (
              <div key={s.t} className="rounded-md border border-ink-700 bg-ink-800/70 p-4">
                <Icon name={s.icon} size={16} className="text-brand-teal mb-2" />
                <div className="text-fg/95 text-[14px] font-medium">{s.t}</div>
                <div className="text-fg-muted text-[11.5px] font-mono mt-0.5">{s.d}</div>
              </div>
            ))}
          </div>
          <ul className="mt-8 space-y-2 text-[13px] text-fg/85">
            {[
              '<500ms standard verdict, <12s deep verdict',
              'Batch processing for large datasets',
              'On-prem deployment available for newsrooms',
              'Full OpenAPI 3.1 spec, GDPR-compliant',
            ].map((b) => (
              <li key={b} className="flex items-start gap-2">
                <Icon name="Check" size={14} className="text-brand-teal mt-0.5" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal rounded-lg border border-ink-700 bg-ink-900 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-ink-700 bg-ink-800/60">
            <span className="w-2.5 h-2.5 rounded-full bg-verdict-fake/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-verdict-mid/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-verdict-real/70" />
            <span className="ml-3 font-mono text-[11px] text-fg-muted">verify_claim.py</span>
            <span className="ml-auto font-mono text-[10px] text-fg-muted">Python</span>
          </div>
          <pre className="px-5 py-5 font-mono text-[12.5px] leading-[1.7] overflow-x-auto">
            {code.map(([line, k], i) => (
              <div key={i} className="flex gap-4">
                <span className="text-fg-muted/50 w-5 text-right select-none">{line ? i + 1 : ''}</span>
                <span className={colorOf(k)}>{line || '\u00a0'}</span>
              </div>
            ))}
          </pre>
        </div>
      </div>
    </section>
  );
}

const COMPLIANCE = [
  { icon: 'ShieldCheck', label: 'GDPR' },
  { icon: 'Lock',        label: 'SOC 2 Type II' },
  { icon: 'FileBadge',   label: 'ISO 27001' },
  { icon: 'CheckCircle2',label: 'IFCN-aligned methodology' },
  { icon: 'BookOpen',    label: 'Model Card published' },
  { icon: 'Scale',       label: 'Bias-audit certified' },
];
function ComplianceStrip() {
  return (
    <section className="py-12 border-t border-b border-ink-700/60 bg-ink-850/60">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        {COMPLIANCE.map((c) => (
          <div key={c.label} className="flex items-center gap-2 text-fg-muted hover:text-fg transition-colors">
            <Icon name={c.icon} size={14} className="text-brand-teal/80" />
            <span className="font-mono text-[11.5px] uppercase tracking-[0.16em]">{c.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const FAQS = [
  { q: 'How does the model decide between Misleading and Fake?', a: 'Fake means the central claim is contradicted by primary evidence (e.g., a quoted figure that does not exist in the official record). Misleading means the underlying facts exist but are presented in a way that materially distorts them — wrong context, omitted qualifications, or misleading framing. Each verdict carries a written explanation of which criterion applied.' },
  { q: 'What sources are considered "trusted" and who decides?', a: 'Sources are weighted by an open registry that combines IFCN alignment (where applicable), domain-reputation scoring, editorial oversight signals, and corroboration history. The full registry, scoring rubric, and change log are published. Anyone can submit a source for review.' },
  { q: 'Can I appeal or contest a verdict?', a: 'Yes. Every verdict ships with a report ID. Appeals submit new evidence against the audit trail; if accepted, the verdict is reissued with the original retained for transparency.' },
  { q: 'How do you handle satire and opinion pieces?', a: 'Detected satire is labeled SATIRE and excluded from misinformation flagging. Opinion content is verdict-eligible only on its falsifiable factual claims, never on its judgments or framings.' },
  { q: 'What languages are supported today?', a: 'Twelve languages with native verification — English, Spanish, Portuguese, Hindi, Arabic, French, German, Italian, Japanese, Korean, Indonesian, and Swahili — plus translation pass-through for 40+ others.' },
  { q: 'How do you prevent bias toward specific viewpoints?', a: 'Quarterly third-party bias audits across language, geography, and political spectrum, with results published in full. The system is calibrated for factual accuracy, not viewpoint correctness.' },
  { q: 'Is my submitted content stored or used for training?', a: 'No. Submitted content is processed in-memory by default and discarded after the verdict is returned. Enterprise plans support on-prem deployment if your contract requires zero egress.' },
  { q: 'Can the system be wrong — and what happens when it is?', a: 'Yes. Median agreement with human fact-checkers is 94%; the rest is honest disagreement or model error. Wrong verdicts are corrected, the audit trail amended, and patterns of error feed our quarterly model card.' },
];

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-24 border-t border-ink-700/60">
      <div className="max-w-3xl mx-auto px-6">
        <SectionTitle kicker="FAQ" title="The questions newsrooms actually ask." align="center" />
        <div className="mt-12 divide-y divide-ink-700 border-y border-ink-700">
          {FAQS.map((f, i) => {
            const on = open === i;
            return (
              <div key={i} className="reveal">
                <button onClick={() => setOpen(on ? -1 : i)} className="w-full flex items-start gap-4 py-5 text-left">
                  <span className="font-mono text-[10px] text-fg-muted mt-1 w-6 flex-shrink-0">0{i + 1}</span>
                  <span className="font-serif text-fg-warm text-[18px] tracking-tightish flex-1">{f.q}</span>
                  <span className={`text-fg-muted transition-transform flex-shrink-0 mt-1 ${on ? 'rotate-45 text-brand-teal' : ''}`}>
                    <Icon name="Plus" size={16} />
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${on ? 'max-h-[400px] pb-5' : 'max-h-0'}`}>
                  <p className="pl-10 text-[14px] text-fg-muted leading-relaxed">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(800px 320px at 50% 100%, rgba(20,184,166,0.20), transparent 70%)' }} />
      <div className="absolute inset-0 grid-paper opacity-30" />
      <div className="relative max-w-4xl mx-auto px-6 py-24 text-center reveal">
        <h2 className="font-serif font-semibold text-fg-warm text-[44px] md:text-[64px] leading-[1.04] tracking-tightish">
          Don't share what<br />
          <span className="italic font-normal">you can't verify.</span>
        </h2>
        <p className="text-fg-muted text-[17px] mt-6 max-w-xl mx-auto">
          Run your first 10 verifications free. No credit card. No content stored.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
          <button className="group flex items-center gap-2 px-5 py-3 rounded bg-brand-teal text-ink-900 font-semibold text-[14px] hover:bg-brand-teal/90 transition-colors shadow-[0_8px_24px_-8px_rgba(20,184,166,0.6)]">
            Start Verifying
            <Icon name="ArrowRight" size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button className="px-5 py-3 rounded border border-ink-700 text-fg/95 font-medium text-[14px] hover:border-brand-teal/50 hover:text-brand-teal transition-colors">
            Talk to our newsroom team
          </button>
        </div>
      </div>
    </section>
  );
}

const FOOTER_COLS = [
  { h: 'Product',   l: ['How it works','Modalities','API','Pricing','Changelog'] },
  { h: 'For Teams', l: ['Newsrooms','Platforms','Researchers','Governments'] },
  { h: 'Resources', l: ['Methodology','Model Cards','Bias Audits','Blog','Case Studies'] },
  { h: 'Company',   l: ['About','Careers','Press','Contact','Privacy'] },
];
function Footer() {
  return (
    <footer className="border-t border-ink-700 bg-ink-900">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-[1.4fr_repeat(4,1fr)] gap-10">
        <div>
          <Logo />
          <p className="text-fg-muted text-[13px] leading-relaxed mt-4 max-w-xs">
            The calm, transparent referee for a noisy information ecosystem.
          </p>
          <div className="flex items-center gap-2 mt-5">
            {['Twitter','Linkedin','Github','Rss'].map((i) => (
              <a key={i} className="w-8 h-8 rounded grid place-items-center border border-ink-700 text-fg-muted hover:text-brand-teal hover:border-brand-teal/40 transition-colors">
                <Icon name={i} size={13} />
              </a>
            ))}
          </div>
        </div>
        {FOOTER_COLS.map((col) => (
          <div key={col.h}>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fg-muted mb-4">{col.h}</div>
            <ul className="space-y-2.5">
              {col.l.map((li) => (
                <li key={li}><a className="text-[13px] text-fg/85 hover:text-brand-teal transition-colors">{li}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ink-700">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-[12px] text-fg-muted">
          <span className="font-mono">© 2026 Verdix Labs · IFCN-aligned · Methodology v3.2</span>
          <div className="flex items-center gap-5">
            <a className="hover:text-fg">Privacy</a>
            <a className="hover:text-fg">Terms</a>
            <a className="hover:text-fg">Methodology</a>
            <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-ink-700 font-mono text-[10px]">
              <Icon name="ShieldCheck" size={11} className="text-brand-teal" />
              IFCN signatory
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FloatingVerify({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-30 group flex items-center gap-2 pl-4 pr-5 py-3 rounded-full bg-brand-teal text-ink-900 font-semibold text-[13px] shadow-[0_18px_48px_-12px_rgba(20,184,166,0.7)] hover:bg-brand-teal/90 transition-all hover:-translate-y-0.5"
    >
      <Icon name="Search" size={14} strokeWidth={2.4} />
      Verify a claim
    </button>
  );
}

function VerifyModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-ink-900/80 backdrop-blur-sm" />
      <div className="relative w-full max-w-2xl rounded-lg border border-ink-700 bg-ink-800 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b border-ink-700">
          <div className="flex items-center gap-2">
            <Icon name="Search" size={14} className="text-brand-teal" />
            <span className="font-serif text-[18px] text-fg-warm">Quick verify</span>
          </div>
          <button onClick={onClose} className="text-fg-muted hover:text-fg"><Icon name="X" size={16} /></button>
        </div>
        <div className="p-5 space-y-4">
          <textarea
            placeholder="Paste a headline, claim, or URL\u2026"
            className="w-full h-36 resize-none bg-ink-900 border border-ink-700 rounded p-3 text-[14px] text-fg placeholder-fg-muted/70 focus:outline-none focus:border-brand-teal/60"
          />
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-mono text-fg-muted">Standard depth · Auto-detect language</span>
            <button className="px-4 py-2 rounded bg-brand-teal text-ink-900 font-semibold text-[13px] hover:bg-brand-teal/90">Verify Claim</button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  Navbar, TrustStrip, Modalities, Pipeline, Anatomy, Comparison,
  ExamplesGallery, UseCases, Sources, StatsStrip, Testimonials,
  Methodology, ApiSection, ComplianceStrip, Faq, FinalCta, Footer,
  FloatingVerify, VerifyModal,
});

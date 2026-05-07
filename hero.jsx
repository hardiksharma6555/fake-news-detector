// Hero with multimodal input dock and rotating example card

const TABS = [
  { id: 'text',   label: 'Text',         icon: 'Type',         placeholder: 'Paste a headline, claim, or full article here\u2026' },
  { id: 'url',    label: 'URL / Article', icon: 'Link2',        placeholder: 'https://example.com/article' },
  { id: 'audio',  label: 'Audio',         icon: 'AudioLines',   placeholder: '' },
  { id: 'video',  label: 'Video',         icon: 'Video',        placeholder: '' },
  { id: 'image',  label: 'Image',         icon: 'Image',        placeholder: '' },
  { id: 'social', label: 'Social Post',   icon: 'AtSign',       placeholder: 'https://x.com/user/status/...' },
];

const SOCIAL_PLATFORMS = [
  { name: 'X', icon: 'Twitter' },
  { name: 'Facebook', icon: 'Facebook' },
  { name: 'TikTok', icon: 'Music2' },
  { name: 'YouTube', icon: 'Youtube' },
  { name: 'Instagram', icon: 'Instagram' },
];

function Waveform() {
  // 28 bars of varying delays/heights
  const heights = [0.4,0.7,0.5,0.9,0.6,0.85,0.5,0.7,0.95,0.6,0.4,0.7,0.85,0.55,0.75,0.45,0.9,0.65,0.5,0.8,0.6,0.95,0.5,0.7,0.85,0.45,0.6,0.8];
  return (
    <div className="flex items-center justify-center gap-[3px] h-20 w-full">
      {heights.map((h, i) => (
        <div
          key={i}
          className="wave-bar w-[3px] rounded-full bg-brand-teal/70"
          style={{ height: `${h * 100}%`, animationDelay: `${i * 0.06}s` }}
        />
      ))}
    </div>
  );
}

function TabContent({ active }) {
  if (active === 'text') {
    return (
      <textarea
        className="w-full h-full resize-none bg-transparent text-fg placeholder-fg-muted/70 font-sans text-[15px] leading-relaxed focus:outline-none"
        placeholder="Paste a headline, claim, or full article here&hellip;"
        defaultValue=""
      />
    );
  }
  if (active === 'url') {
    return (
      <div className="h-full flex flex-col justify-center gap-3">
        <div className="flex items-center gap-2 px-4 py-3 rounded border border-ink-700 bg-ink-900/60 focus-within:border-brand-teal/60">
          <Icon name="Link2" size={16} className="text-fg-muted" />
          <input className="flex-1 bg-transparent text-[14px] focus:outline-none placeholder-fg-muted/70" placeholder="https://example.com/article" />
          <button className="text-[12px] font-medium text-brand-teal hover:text-brand-teal/80 px-2 py-1 rounded border border-brand-teal/30 bg-brand-teal/5">
            Fetch & analyze
          </button>
        </div>
        <div className="text-[11px] text-fg-muted font-mono flex items-center gap-2">
          <Icon name="Globe" size={11} />
          We fetch, parse, and analyze the article without storing the page contents.
        </div>
      </div>
    );
  }
  if (active === 'audio') {
    return (
      <div className="h-full grid grid-cols-3 gap-3">
        <div className="col-span-2 rounded border border-dashed border-ink-700 bg-ink-900/40 grid place-items-center hover:border-brand-teal/40 transition-colors cursor-pointer">
          <div className="text-center space-y-2">
            <Icon name="UploadCloud" size={22} className="text-fg-muted mx-auto" />
            <div className="text-[13px] text-fg/85">Drop an audio file or click to browse</div>
            <div className="text-[10px] font-mono text-fg-muted">.mp3 .wav .m4a · up to 25 MB</div>
          </div>
        </div>
        <div className="rounded border border-ink-700 bg-ink-900/40 p-3 flex flex-col">
          <div className="text-[10px] font-mono uppercase tracking-wider text-fg-muted mb-2">Or record</div>
          <Waveform />
          <button className="mt-auto text-[12px] font-medium text-fg flex items-center justify-center gap-2 px-3 py-2 rounded border border-ink-700 hover:border-brand-teal/50 hover:bg-brand-teal/5">
            <span className="w-2 h-2 rounded-full bg-verdict-fake animate-pulse" />
            Record now
          </button>
        </div>
      </div>
    );
  }
  if (active === 'video') {
    return (
      <div className="h-full grid grid-cols-3 gap-3">
        <div className="col-span-2 rounded border border-dashed border-ink-700 bg-ink-900/40 grid place-items-center hover:border-brand-teal/40 transition-colors cursor-pointer">
          <div className="text-center space-y-2">
            <Icon name="Video" size={22} className="text-fg-muted mx-auto" />
            <div className="text-[13px] text-fg/85">Drop a video or paste a clip URL</div>
            <div className="text-[10px] font-mono text-fg-muted">.mp4 .mov .webm · up to 90s clips</div>
          </div>
        </div>
        <div className="rounded border border-ink-700 bg-ink-900/40 p-2 relative overflow-hidden">
          <div className="aspect-video rounded bg-gradient-to-br from-ink-700 to-ink-900 grid place-items-center relative">
            <Icon name="Play" size={20} className="text-fg/70" />
            <div className="absolute inset-0 grid-paper-fine opacity-50" />
            <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/60 text-[9px] font-mono text-fg-warm">0:42</div>
          </div>
          <div className="text-[10px] font-mono text-fg-muted mt-2 flex items-center gap-1">
            <Icon name="Info" size={10} /> Frame-level deepfake check enabled
          </div>
        </div>
      </div>
    );
  }
  if (active === 'image') {
    return (
      <div className="h-full grid grid-cols-3 gap-3">
        <div className="col-span-2 rounded border border-dashed border-ink-700 bg-ink-900/40 grid place-items-center hover:border-brand-teal/40 transition-colors cursor-pointer">
          <div className="text-center space-y-2">
            <Icon name="ImagePlus" size={22} className="text-fg-muted mx-auto" />
            <div className="text-[13px] text-fg/85">Drop an image or paste a URL</div>
            <div className="text-[10px] font-mono text-fg-muted">.jpg .png .webp · 4K supported</div>
          </div>
        </div>
        <div className="rounded border border-ink-700 bg-ink-900/40 p-3 text-[11px] font-mono space-y-1.5">
          <div className="text-[10px] uppercase tracking-wider text-fg-muted mb-1">EXIF readout (preview)</div>
          {[
            ['Camera', 'Canon EOS R6'],
            ['Date', '2024-08-12 14:22'],
            ['GPS', '28.61, 77.20'],
            ['Edited', 'Photoshop 25.3'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between text-fg/80">
              <span className="text-fg-muted">{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (active === 'social') {
    return (
      <div className="h-full flex flex-col justify-center gap-3">
        <div className="flex items-center gap-2 px-4 py-3 rounded border border-ink-700 bg-ink-900/60 focus-within:border-brand-teal/60">
          <Icon name="AtSign" size={16} className="text-fg-muted" />
          <input className="flex-1 bg-transparent text-[14px] focus:outline-none placeholder-fg-muted/70" placeholder="Paste a post URL — we'll detect the platform" />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-mono uppercase tracking-wider text-fg-muted">Detects:</span>
          {SOCIAL_PLATFORMS.map((p) => (
            <span key={p.name} className="inline-flex items-center gap-1 px-2 py-1 rounded border border-ink-700 bg-ink-900/40 text-[11px] text-fg/80">
              <Icon name={p.icon} size={11} />
              {p.name}
            </span>
          ))}
        </div>
      </div>
    );
  }
  return null;
}

function Hero() {
  const [active, setActive] = useState('text');
  const [depth, setDepth] = useState('standard');
  const [deepfake, setDeepfake] = useState(true);
  const [exampleIdx, setExampleIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const rotating = useMemo(() => [EXAMPLES[2], EXAMPLES[3], EXAMPLES[5]], []); // video / audio / image

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setExampleIdx((i) => (i + 1) % rotating.length), 6000);
    return () => clearInterval(t);
  }, [paused, rotating.length]);

  // Heights vary slightly to feel like the dock "morphs"
  const tabHeights = { text: 280, url: 200, audio: 280, video: 280, image: 280, social: 220 };
  const dockHeight = tabHeights[active];

  return (
    <section className="relative pt-20 pb-24 overflow-hidden" id="top">
      {/* Background grid + glow */}
      <div className="absolute inset-0 grid-paper opacity-[0.55] pointer-events-none" />
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(closest-side, rgba(20,184,166,0.18), transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header copy */}
        <div className="text-center max-w-3xl mx-auto reveal">
          <Eyebrow tone="teal">
            <Icon name="Search" size={12} />
            <span>NEW · Real-time multimodal verification</span>
          </Eyebrow>
          <h1 className="font-serif font-semibold text-fg-warm text-[44px] md:text-[72px] leading-[1.02] tracking-tightish mt-6">
            In a world of synthetic noise,<br />
            <span className="italic font-normal text-fg/80">find the signal.</span>
          </h1>
          <p className="text-fg-muted text-[17px] md:text-[19px] leading-relaxed mt-6 max-w-2xl mx-auto">
            Drop in any headline, article, audio clip, or video. Get a verdict, the evidence, and the
            reasoning — in under 30 seconds.
          </p>
        </div>

        {/* Dock + live example */}
        <div className="mt-12 grid lg:grid-cols-[1.4fr_1fr] gap-6 items-start reveal">
          {/* Input dock */}
          <div className="rounded-lg border border-ink-700 bg-ink-800/90 backdrop-blur shadow-[0_30px_80px_-40px_rgba(20,184,166,0.35)] overflow-hidden">
            {/* Tab strip */}
            <div className="flex items-center border-b border-ink-700 px-2 overflow-x-auto no-scrollbar">
              {TABS.map((t) => {
                const on = active === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActive(t.id)}
                    className={`relative flex items-center gap-1.5 px-3.5 py-3 text-[12.5px] font-medium whitespace-nowrap transition-colors ${on ? 'text-fg-warm' : 'text-fg-muted hover:text-fg'}`}
                  >
                    <Icon name={t.icon} size={13} />
                    {t.label}
                    {on && <span className="absolute left-2 right-2 -bottom-px h-[2px] bg-brand-teal rounded-full" />}
                  </button>
                );
              })}
            </div>

            {/* Active content */}
            <div
              className="p-5 transition-[height] duration-500 ease-out"
              style={{ height: dockHeight }}
            >
              <TabContent active={active} />
            </div>

            {/* Toggles row */}
            <div className="flex flex-wrap items-center gap-3 px-5 py-3 border-t border-ink-700 bg-ink-900/40">
              {/* Source language */}
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-ink-700 bg-ink-800 text-[11.5px]">
                <Icon name="Languages" size={12} className="text-fg-muted" />
                <span className="text-fg-muted">Lang:</span>
                <span className="text-fg/90 font-medium">Auto-detect</span>
                <Icon name="ChevronDown" size={11} className="text-fg-muted" />
              </div>

              {/* Depth segmented */}
              <div className="flex rounded border border-ink-700 bg-ink-800 overflow-hidden text-[11px] font-mono">
                {[
                  { id: 'quick', label: 'Quick', sub: '5s' },
                  { id: 'standard', label: 'Standard', sub: '30s' },
                  { id: 'deep', label: 'Deep', sub: '2m' },
                ].map((d) => {
                  const on = depth === d.id;
                  return (
                    <button
                      key={d.id}
                      onClick={() => setDepth(d.id)}
                      className={`px-2.5 py-1.5 transition-colors ${on ? 'bg-brand-teal/15 text-brand-teal' : 'text-fg-muted hover:text-fg'}`}
                    >
                      {d.label} <span className="opacity-70">· {d.sub}</span>
                    </button>
                  );
                })}
              </div>

              {/* Deepfake toggle */}
              {(active === 'audio' || active === 'video' || active === 'image') && (
                <button
                  onClick={() => setDeepfake((d) => !d)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded border border-ink-700 bg-ink-800 text-[11.5px]"
                >
                  <span className={`w-7 h-3.5 rounded-full relative transition-colors ${deepfake ? 'bg-brand-teal/70' : 'bg-ink-600'}`}>
                    <span className={`absolute top-0.5 w-2.5 h-2.5 rounded-full bg-white transition-all ${deepfake ? 'left-3.5' : 'left-0.5'}`} />
                  </span>
                  <span className="text-fg/90">Deepfake check</span>
                </button>
              )}

              <div className="flex-1" />

              <button className="group flex items-center gap-2 px-4 py-2 rounded bg-brand-teal text-ink-900 text-[13px] font-semibold hover:bg-brand-teal/90 transition-colors shadow-[0_8px_24px_-8px_rgba(20,184,166,0.6)]">
                Verify Claim
                <Icon name="ArrowRight" size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Caption */}
            <div className="px-5 py-3 text-[11.5px] text-fg-muted border-t border-ink-700 bg-ink-900/60 flex items-center gap-2">
              <Icon name="ShieldCheck" size={12} className="text-brand-teal" />
              Cross-referenced against 200+ trusted sources, primary documents, and live fact-check databases.
            </div>
          </div>

          {/* Live rotating example card */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative"
          >
            <div className="absolute -top-7 left-0 right-0 flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.2em] text-fg-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-pulse" />
              Live verdict feed
              <span className="ml-auto opacity-70">{exampleIdx + 1} / {rotating.length}</span>
            </div>
            <div key={rotating[exampleIdx].id} className="animate-[fadein_0.5s_ease-out]">
              <VerdictCard data={rotating[exampleIdx]} />
            </div>
            {/* Dot indicator */}
            <div className="flex justify-center gap-1.5 mt-3">
              {rotating.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setExampleIdx(i)}
                  className={`h-1 rounded-full transition-all ${i === exampleIdx ? 'w-6 bg-brand-teal' : 'w-1.5 bg-ink-600'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes fadein { from { opacity: 0; transform: translateY(8px);} to { opacity: 1; transform: translateY(0);} }`}</style>
    </section>
  );
}

Object.assign(window, { Hero });

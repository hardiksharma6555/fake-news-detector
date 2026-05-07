// VerdictCard — the brand's signature artifact. Compact + Full variants.

const EXAMPLES = [
  {
    id: 'tax',
    modality: 'TEXT',
    icon: 'FileText',
    verdict: 'MISLEADING',
    confidence: 87,
    headline: 'Government announces 50% income tax increase effective next month.',
    source: { name: 'The Daily Recorder', domain: 'dailyrecorder.in', date: 'Mar 14, 2026', author: 'Newsroom desk' },
    summary: 'A tax restructuring proposal exists but applies only to incomes above ₹5 crore and has not been enacted. The article omits both qualifications and conflates a discussion paper with policy.',
    claims: [
      { text: 'Tax increase announced',     verdict: 'VERIFIED'   },
      { text: '50% increase rate',          verdict: 'FAKE',       note: 'actual: 7.5%' },
      { text: 'Effective next month',       verdict: 'FAKE',       note: 'proposal under review' },
      { text: 'Applies to all earners',     verdict: 'FAKE',       note: 'threshold: ₹5cr+' },
    ],
    evidence: [
      { name: 'Ministry of Finance press release', domain: 'finmin.gov.in', date: 'Mar 12' },
      { name: 'Reuters India',                     domain: 'reuters.com',   date: 'Mar 13' },
      { name: 'PIB Fact Check',                    domain: 'pib.gov.in',    date: 'Mar 14' },
    ],
    tag: 'Public-policy claim',
    reportId: 'VRF-8842',
    elapsed: '24s',
  },
  {
    id: 'covid',
    modality: 'TEXT',
    icon: 'FileText',
    verdict: 'MISLEADING',
    confidence: 82,
    headline: 'Drinking lemon water cures COVID-19 within 24 hours.',
    source: { name: 'WellnessDaily', domain: 'wellnessdaily.co', date: 'Feb 04, 2026', author: 'Anonymous contributor' },
    summary: 'Lemon water has no proven antiviral effect against SARS-CoV-2. WHO and ICMR have explicitly debunked this claim multiple times. Vitamin C supplementation does not constitute a cure.',
    claims: [
      { text: 'Lemon water has antiviral effect on SARS-CoV-2', verdict: 'FAKE' },
      { text: 'WHO recommends this remedy',                     verdict: 'FAKE',       note: 'WHO debunks' },
      { text: 'Vitamin C supports immune function',             verdict: 'VERIFIED',   note: 'general only' },
    ],
    evidence: [
      { name: 'WHO Mythbusters',     domain: 'who.int',  date: 'Apr 2020' },
      { name: 'ICMR advisory',       domain: 'icmr.gov.in', date: 'May 2021' },
      { name: 'Nature peer-reviewed study', domain: 'nature.com', date: 'Jul 2022' },
    ],
    tag: 'Health misinformation',
    reportId: 'VRF-7211',
    elapsed: '18s',
  },
  {
    id: 'video',
    modality: 'VIDEO',
    icon: 'Video',
    verdict: 'FAKE',
    confidence: 96,
    headline: 'Video allegedly showing a sitting head of state announcing resignation.',
    source: { name: 'Viral X repost · @nightowl_news', domain: 'x.com', date: 'Apr 02, 2026', author: '4.2M views' },
    summary: 'Lip-sync analysis flagged 0.91 deepfake probability. Audio shows generative TTS artifacts. No matching announcement found in any official government channel or wire-service feed.',
    claims: [
      { text: 'Authentic video of named official', verdict: 'FAKE',     note: 'lip-sync 0.91' },
      { text: 'Resignation announced',             verdict: 'FAKE',     note: 'no record' },
      { text: 'Recorded on stated date',           verdict: 'FAKE',     note: 'reverse-match: 8mo old' },
    ],
    forensic: [
      { label: 'Lip-sync inconsistency', score: 0.91 },
      { label: 'TTS artifact score',     score: 0.88 },
      { label: 'Reverse-clip match',     score: 0.94 },
    ],
    evidence: [
      { name: 'Official press office archive', domain: 'pmindia.gov.in', date: 'Apr 02' },
      { name: 'Reuters live feed',             domain: 'reuters.com',    date: 'Apr 02' },
      { name: 'Original source clip',          domain: 'archive.org',    date: 'Aug 2025' },
    ],
    tag: 'Synthetic media',
    reportId: 'VRF-9104',
    elapsed: '47s',
  },
  {
    id: 'voice',
    modality: 'AUDIO',
    icon: 'AudioLines',
    verdict: 'FAKE',
    confidence: 94,
    headline: 'Voice clip of a public-company CEO promising a 10× stock return.',
    source: { name: 'Telegram channel · "InsiderEdge"', domain: 't.me', date: 'Mar 28, 2026', author: 'unverified poster' },
    summary: 'Voice cloning detected. Prosody patterns inconsistent with verified samples from earnings calls. No corresponding statement found in SEC filings or official corporate channels.',
    claims: [
      { text: 'Authentic CEO recording',          verdict: 'FAKE',     note: 'clone score 0.94' },
      { text: '10× return guaranteed',            verdict: 'FAKE',     note: 'no filing' },
      { text: 'Recorded at recent investor day',  verdict: 'FAKE',     note: 'codec mismatch' },
    ],
    forensic: [
      { label: 'Voice clone score',      score: 0.94 },
      { label: 'Codec fingerprint',      score: 0.71, inverted: true, label2: 'mismatch' },
      { label: 'Prosody deviation',      score: 0.83 },
    ],
    evidence: [
      { name: 'SEC filings — 10-Q',         domain: 'sec.gov',      date: 'Q1 2026' },
      { name: 'Earnings call transcript',   domain: 'investor.co',  date: 'Feb 2026' },
      { name: 'Corporate press channel',    domain: 'newsroom.co',  date: 'Mar 2026' },
    ],
    tag: 'Financial fraud · voice clone',
    reportId: 'VRF-8901',
    elapsed: '31s',
  },
  {
    id: 'quake',
    modality: 'URL',
    icon: 'Link2',
    verdict: 'VERIFIED',
    confidence: 98,
    headline: 'Magnitude 6.4 earthquake strikes 42 km off the coast of northern Honshu.',
    source: { name: 'NHK World', domain: 'nhk.or.jp', date: 'Apr 11, 2026', author: 'Reporting desk' },
    summary: 'Magnitude, epicenter, and timing match USGS, EMSC, and the national seismology center records. Domain is a vetted news outlet with strong reputation score and editorial oversight.',
    claims: [
      { text: 'Magnitude 6.4',                verdict: 'VERIFIED' },
      { text: 'Epicenter 42 km offshore',     verdict: 'VERIFIED' },
      { text: 'Tsunami advisory issued',      verdict: 'VERIFIED' },
      { text: 'No casualties reported',       verdict: 'VERIFIED', note: 'as of report time' },
    ],
    evidence: [
      { name: 'USGS event page',               domain: 'usgs.gov', date: 'Apr 11' },
      { name: 'EMSC seismic report',           domain: 'emsc-csem.org', date: 'Apr 11' },
      { name: 'JMA bulletin',                  domain: 'jma.go.jp', date: 'Apr 11' },
    ],
    tag: 'Breaking news · corroborated',
    reportId: 'VRF-9244',
    elapsed: '12s',
  },
  {
    id: 'protest',
    modality: 'IMAGE',
    icon: 'Image',
    verdict: 'MISLEADING',
    confidence: 76,
    headline: 'Photo allegedly from yesterday\u2019s protest in the capital.',
    source: { name: 'Anonymous repost · forum thread', domain: 'reddit.com', date: 'Apr 09, 2026' },
    summary: 'Image is genuine but predates the claimed event by four years. Reverse search matched the original wire-service publication; metadata was stripped before reupload.',
    claims: [
      { text: 'Photograph is authentic (not synthetic)', verdict: 'VERIFIED' },
      { text: 'Taken at the claimed location',           verdict: 'VERIFIED', note: 'geo match' },
      { text: 'Taken on the claimed date',               verdict: 'FAKE',     note: 'archive: 2021' },
      { text: 'Depicts the named event',                 verdict: 'FAKE',     note: 'different rally' },
    ],
    forensic: [
      { label: 'ELA tampering',          score: 0.04, inverted: true, label2: 'clean' },
      { label: 'GAN/diffusion score',    score: 0.07, inverted: true, label2: 'low' },
      { label: 'Reverse-search match',   score: 0.99 },
    ],
    evidence: [
      { name: 'AFP wire service archive',   domain: 'afp.com',    date: 'Oct 2021' },
      { name: 'Photographer\u2019s portfolio', domain: 'visura.co',  date: 'Oct 2021' },
      { name: 'Geolocation verification',   domain: 'mapillary.com', date: 'Apr 2026' },
    ],
    tag: 'Out-of-context image',
    reportId: 'VRF-8775',
    elapsed: '22s',
  },
  {
    id: 'breach',
    modality: 'SOCIAL',
    icon: 'AtSign',
    verdict: 'UNVERIFIED',
    confidence: null,
    headline: 'Viral X thread alleging a major corporate data breach at a fintech.',
    source: { name: 'X thread · @leakwatch', domain: 'x.com', date: 'Apr 14, 2026', author: '12.8K reposts' },
    summary: 'No primary source identified. Original poster\u2019s account shows coordinated-amplification signals. Awaiting corroboration from the named entity, regulators, or independent researchers.',
    claims: [
      { text: 'Named company experienced a breach',  verdict: 'UNVERIFIED', note: 'no disclosure' },
      { text: '4.2M user records affected',          verdict: 'UNVERIFIED', note: 'no sample posted' },
      { text: 'Data is for sale on dark web',        verdict: 'UNVERIFIED', note: 'no listing found' },
    ],
    forensic: [
      { label: 'Account age',            score: 0.18, inverted: true, label2: '34 days' },
      { label: 'Posting cadence anomaly', score: 0.79 },
      { label: 'Amplification network',  score: 0.84 },
    ],
    evidence: [
      { name: 'No regulatory filing yet',  domain: 'sec.gov',     date: 'pending' },
      { name: 'No CERT advisory',          domain: 'cert.org',    date: 'pending' },
      { name: 'Company press channel',     domain: 'fintech.co',  date: 'no comment' },
    ],
    tag: 'Insufficient evidence',
    reportId: 'VRF-9301',
    elapsed: '38s',
  },
];

// Tiny verdict glyph for claim rows
function ClaimGlyph({ kind }) {
  const v = VERDICT[kind];
  return (
    <span
      className="w-4 h-4 rounded-sm grid place-items-center text-[10px] font-bold flex-shrink-0"
      style={{ background: v.bg, color: v.color, border: `1px solid ${v.ring}` }}
    >{v.glyph}</span>
  );
}

function ClaimRow({ claim }) {
  return (
    <div className="flex items-start gap-2.5 py-2 border-b border-ink-700/60 last:border-0">
      <ClaimGlyph kind={claim.verdict} />
      <div className="flex-1 min-w-0">
        <div className="text-[13px] text-fg/95 leading-snug">{claim.text}</div>
        {claim.note && (
          <div className="text-[11px] text-fg-muted font-mono mt-0.5">→ {claim.note}</div>
        )}
      </div>
      <span className="font-mono text-[10px] uppercase tracking-wider opacity-80" style={{ color: VERDICT[claim.verdict].color }}>
        {VERDICT[claim.verdict].label}
      </span>
    </div>
  );
}

// Forensic bar (for media verdicts)
function ForensicBar({ label, score, inverted, label2 }) {
  // For inverted (lower-is-better) signals, color flips
  const high = score >= 0.7;
  const color = inverted
    ? (score < 0.3 ? '#10B981' : score < 0.6 ? '#F59E0B' : '#F43F5E')
    : (high ? '#F43F5E' : score >= 0.4 ? '#F59E0B' : '#10B981');
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-fg-muted">{label}</span>
        <span className="font-mono font-medium" style={{ color }}>
          {label2 ? label2 : score.toFixed(2)}
        </span>
      </div>
      <div className="w-full h-1 rounded-full bg-ink-700 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${score * 100}%`, background: color }} />
      </div>
    </div>
  );
}

// Compact verdict card (used in grid)
function VerdictCard({ data, expanded = false, onClick, annotated = false }) {
  const v = VERDICT[data.verdict];
  return (
    <article
      className={`group relative rounded-md border bg-ink-800 transition-all duration-300 ${onClick ? 'cursor-pointer hover:-translate-y-1' : ''}`}
      style={{
        borderColor: '#232A36',
        boxShadow: expanded ? `0 30px 80px -30px ${v.color}33` : '0 1px 0 rgba(255,255,255,0.02) inset',
      }}
      onClick={onClick}
    >
      {/* Top edge: verdict color rule */}
      <div className="absolute left-0 right-0 top-0 h-px" style={{ background: `linear-gradient(90deg, ${v.color}, transparent 80%)` }} />

      <div className="p-5 space-y-4">
        {/* Header row: verdict + modality + tag */}
        <div className="flex items-start justify-between gap-3">
          <VerdictBadge kind={data.verdict} confidence={data.confidence} size="md" />
          <div className="flex items-center gap-2 text-fg-muted text-[10px] font-mono uppercase tracking-wider">
            <Icon name={data.icon} size={12} />
            <span>{data.modality}</span>
          </div>
        </div>

        {/* Headline (serif) */}
        <h3 className="font-serif text-fg-warm text-[19px] leading-[1.25] tracking-tightish">
          <span className="opacity-60">"</span>{data.headline}<span className="opacity-60">"</span>
        </h3>

        {/* Source meta row */}
        <div className="flex items-center gap-2 text-[11px] text-fg-muted border-y border-ink-700 py-2">
          <span className="w-3.5 h-3.5 rounded-sm bg-ink-700 grid place-items-center text-[8px] font-bold text-fg/70">
            {data.source.domain[0].toUpperCase()}
          </span>
          <span className="text-fg/85 font-medium">{data.source.name}</span>
          <span className="font-mono opacity-60">·</span>
          <span className="font-mono">{data.source.date}</span>
        </div>

        {/* Summary */}
        <p className="text-[13.5px] text-fg/85 leading-relaxed">{data.summary}</p>

        {/* Claim breakdown */}
        <div className="rounded border border-ink-700 bg-ink-900/40 px-3">
          <div className="text-[10px] uppercase tracking-[0.18em] text-fg-muted font-mono py-2 border-b border-ink-700/60">
            Atomic claim breakdown
          </div>
          {data.claims.map((c, i) => <ClaimRow key={i} claim={c} />)}
        </div>

        {/* Forensic (if present) */}
        {data.forensic && (
          <div className="rounded border border-ink-700 bg-ink-900/40 p-3 space-y-2.5">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-fg-muted font-mono">
              <Icon name="ScanLine" size={12} />
              Forensic signals
            </div>
            {data.forensic.map((f, i) => <ForensicBar key={i} {...f} />)}
          </div>
        )}

        {/* Evidence */}
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-fg-muted font-mono mb-2 flex items-center gap-1.5">
            <Icon name="BookOpenCheck" size={12} />
            Cross-referenced evidence
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.evidence.map((e, i) => <SourceChip key={i} {...e} />)}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-ink-700 text-[10px] font-mono text-fg-muted">
          <span>Generated in {data.elapsed} · Methodology v3.2</span>
          <span className="text-fg/60">Report {data.reportId}</span>
        </div>
      </div>
    </article>
  );
}

Object.assign(window, { EXAMPLES, VerdictCard, ClaimRow, ClaimGlyph, ForensicBar });

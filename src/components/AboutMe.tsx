import Link from 'next/link'

const stats = [
  {
    icon: <PersonIcon />,
    value: '17+',
    label: 'YEARS OF EXPERIENCE',
    highlight: true,
  },
  {
    icon: <GlobeIcon />,
    value: 'GLOBAL',
    label: 'LEADERSHIP',
    highlight: true,
  },
  {
    icon: <BriefcaseIcon />,
    value: 'MULTI-INDUSTRY',
    label: 'EXPERTISE',
    highlight: true,
  },
  {
    icon: <LightbulbIcon />,
    value: 'STRATEGY &',
    label: 'TRANSFORMATION',
    highlight: true,
  },
]

export default function AboutMe() {
  return (
    <section id="about" className="py-20 px-6" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <div>
            <p className="section-label mb-3">ABOUT ME</p>
            <div className="divider-gold mb-6" />

            <h2 className="text-4xl font-bold leading-tight mb-6">
              <span style={{ color: 'var(--gold)' }}>Driving Impact.</span>
              <br />
              <span style={{ color: 'var(--text-primary)' }}>Creating Value.</span>
            </h2>

            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
              I am a results-oriented leader with a passion for building high-performing teams, scaling businesses, and delivering sustainable results. My expertise spans across general management, strategy, marketing, operations, and digital transformation.
            </p>
            <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
              I thrive in dynamic environments where I can merge data-driven insights with pragmatic execution to solve complex business challenges.
            </p>

            <Link
              href="#about"
              className="btn-outline-gold flex items-center gap-2 text-xs tracking-wider w-fit"
              style={{ borderRadius: '2px' }}
            >
              READ MORE
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Right: Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="card-dark p-8 flex flex-col items-center justify-center text-center gap-3"
                style={{ borderRadius: '2px', minHeight: '140px' }}
              >
                <div style={{ color: 'var(--gold)' }}>{stat.icon}</div>
                <div>
                  <div className="text-lg font-bold" style={{ color: 'var(--gold)' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold tracking-widest mt-1" style={{ color: 'var(--text-muted)' }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PersonIcon() {
  return (
    <svg width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="8" r="4" />
      <path strokeLinecap="round" d="M4 20c0-4 3.582-7 8-7s8 3 8 7" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path strokeLinecap="round" d="M3 12h18" />
      <path strokeLinecap="round" d="M5 7.5h14M5 16.5h14" />
    </svg>
  )
}

function BriefcaseIcon() {
  return (
    <svg width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path strokeLinecap="round" d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      <path strokeLinecap="round" d="M12 12v2M8 12h8" />
    </svg>
  )
}

function LightbulbIcon() {
  return (
    <svg width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  )
}

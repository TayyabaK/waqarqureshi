'use client'

const expertiseItems = [
  {
    icon: <BarChartIcon />,
    title: 'STRATEGIC\nMANAGEMENT',
    description: 'Developing and executing strategies that drive growth and competitive advantage.',
  },
  {
    icon: <TeamIcon />,
    title: 'TEAM\nLEADERSHIP',
    description: 'Building and leading high-performing teams across diverse cultures.',
  },
  {
    icon: <GearIcon />,
    title: 'OPERATIONAL\nEXCELLENCE',
    description: 'Improving processes and systems to enhance efficiency and outcomes.',
  },
  {
    icon: <MegaphoneIcon />,
    title: 'MARKETING &\nGROWTH',
    description: 'Crafting data-driven marketing strategies that build brands and accelerate growth.',
  },
  {
    icon: <DigitalIcon />,
    title: 'DIGITAL\nTRANSFORMATION',
    description: 'Leveraging technology and innovation to drive business transformation.',
  },
  {
    icon: <TrendIcon />,
    title: 'P&L\nMANAGEMENT',
    description: 'Managing budgets and driving financial performance across organizations.',
  },
]

export default function Expertise() {
  return (
    <section id="expertise" className="py-20 px-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="section-label mb-3">AREAS OF EXPERTISE</p>
          <div className="divider-gold" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px" style={{ backgroundColor: 'var(--border-gold)' }}>
          {expertiseItems.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center px-4 py-8 gap-4 group transition-colors"
              style={{ backgroundColor: 'var(--bg-primary)' }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.backgroundColor = 'var(--bg-card)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.backgroundColor = 'var(--bg-primary)')}
            >
              <div style={{ color: 'var(--gold)' }} className="transition-transform group-hover:scale-110">
                {item.icon}
              </div>
              <h3
                className="text-xs font-bold tracking-wider whitespace-pre-line"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BarChartIcon() {
  return (
    <svg width="38" height="38" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <rect x="3" y="12" width="4" height="9" rx="1" />
      <rect x="10" y="7" width="4" height="14" rx="1" />
      <rect x="17" y="3" width="4" height="18" rx="1" />
    </svg>
  )
}

function TeamIcon() {
  return (
    <svg width="38" height="38" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="9" cy="7" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path strokeLinecap="round" d="M2 20c0-3.314 3.134-6 7-6s7 2.686 7 6" />
      <path strokeLinecap="round" d="M17 15c1.657 0 3 1.343 3 3v2" />
    </svg>
  )
}

function GearIcon() {
  return (
    <svg width="38" height="38" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  )
}

function MegaphoneIcon() {
  return (
    <svg width="38" height="38" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
    </svg>
  )
}

function DigitalIcon() {
  return (
    <svg width="38" height="38" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" d="M2 12h4M18 12h4M12 2v4M12 18v4" />
      <circle cx="12" cy="12" r="4" />
      <path strokeLinecap="round" d="M8.5 8.5l2 2M13.5 13.5l2 2M8.5 15.5l2-2M13.5 10.5l2-2" />
    </svg>
  )
}

function TrendIcon() {
  return (
    <svg width="38" height="38" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  )
}

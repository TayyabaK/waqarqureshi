import Link from 'next/link'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #060d1a 0%, #0a1628 40%, #0d1f35 70%, #060d1a 100%)',
        paddingTop: '80px',
      }}
    >
      {/* Background city skyline atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 70% 60%, rgba(13,31,53,0.9) 0%, rgba(6,13,26,0.6) 60%, transparent 100%)',
        }}
      />

      {/* Subtle gold glow at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(201,168,76,0.06), transparent)' }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(201,168,76,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.4) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-20">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <p className="section-label mb-6 tracking-widest">LEADERSHIP BEYOND BOUNDARIES</p>

          {/* Name */}
          <h1 className="font-bold leading-none mb-6" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
            <span style={{ color: 'var(--gold)', display: 'block' }}>WAQAR</span>
            <span style={{ color: '#ffffff', display: 'block' }}>QURESHI</span>
          </h1>

          {/* Description */}
          <p className="text-base leading-relaxed mb-10 max-w-md" style={{ color: 'var(--text-muted)' }}>
            Strategic leader and transformation expert with 17+ years of experience in driving growth, operational excellence, and innovation across global markets.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="#about"
              className="btn-gold flex items-center gap-2 text-sm tracking-wider"
              style={{ borderRadius: '2px' }}
            >
              ABOUT ME
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="#contact"
              className="btn-outline flex items-center gap-2 text-sm tracking-wider"
              style={{ borderRadius: '2px' }}
            >
              LET&apos;S CONNECT
            </Link>
          </div>
        </div>
      </div>

      {/* Right side decorative person silhouette placeholder */}
      <div
        className="absolute right-0 bottom-0 top-20 w-1/2 pointer-events-none hidden md:block"
        style={{
          background: 'linear-gradient(to left, rgba(13,31,53,0.2) 0%, transparent 100%)',
        }}
      >
        {/* Image placement guide — replace with actual photo */}
        <div className="absolute inset-0 flex items-end justify-center opacity-10">
          <svg viewBox="0 0 400 600" className="h-4/5 w-auto" fill="none">
            <ellipse cx="200" cy="120" rx="80" ry="90" fill="#c9a84c" opacity="0.3" />
            <rect x="100" y="200" width="200" height="350" rx="20" fill="#c9a84c" opacity="0.15" />
          </svg>
        </div>
      </div>
    </section>
  )
}

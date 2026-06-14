import Link from 'next/link'
import Navbar from './Navbar'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        backgroundImage: 'url(/images/hero-image-waqar.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark overlay so text stays readable */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(6,13,26,0.82) 0%, rgba(6,13,26,0.55) 55%, rgba(6,13,26,0.15) 100%)',
        }}
      />
      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #060d1a, transparent)' }}
      />

      {/* Navbar sits inside the hero — absolutely positioned at the top */}
      <Navbar />

      {/* Hero content — pushed down to clear the navbar */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto w-full px-6 pt-28 pb-20">
        <div className="max-w-lg">
          {/* Eyebrow */}
          <p
            className="font-cinzel text-xs tracking-widest mb-5"
            style={{ color: 'var(--teal)', letterSpacing: '0.2em' }}
          >
            LEADERSHIP BEYOND BOUNDARIES
          </p>

          {/* Name */}
          <h1
            className="font-cinzel font-black leading-none mb-6"
            style={{
              fontSize: 'clamp(3.2rem, 7vw, 6rem)',
              color: 'var(--gold)',
              textShadow: '0 2px 24px rgba(201,168,76,0.25), 0 1px 2px rgba(0,0,0,0.8)',
              letterSpacing: '0.04em',
            }}
          >
            WAQAR<br />
            <span style={{ color: '#ffffff', textShadow: '0 2px 24px rgba(0,0,0,0.6)' }}>
              QURESHI
            </span>
          </h1>

          {/* Description */}
          <p
            className="text-sm leading-relaxed mb-10 max-w-md"
            style={{ color: 'rgba(255,255,255,0.72)', fontFamily: 'Arial, sans-serif' }}
          >
            Strategic leader and transformation expert with 17+ years of experience
            in driving growth, operational excellence, and innovation across global markets.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="#about"
              className="btn-gold font-cinzel flex items-center gap-2 text-xs tracking-widest"
              style={{ borderRadius: '2px' }}
            >
              ABOUT ME
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="#contact"
              className="btn-outline font-cinzel flex items-center gap-2 text-xs tracking-widest"
              style={{ borderRadius: '2px' }}
            >
              LET&apos;S CONNECT
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

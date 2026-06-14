'use client'

import Link from 'next/link'
import Image from 'next/image'
import Navbar from './Navbar'
import './hero.css'

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative flex flex-col overflow-hidden lg:min-h-screen"
    >
      {/* Desktop overlays — above background, below content */}
      <div className="hero-overlay-base absolute inset-0 pointer-events-none z-[1] hidden lg:block" />
      <div className="hero-overlay-left absolute inset-0 pointer-events-none z-[1] hidden lg:block" />
      {/* Bottom fade into next section — desktop only */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none hidden lg:block"
        style={{ background: 'linear-gradient(to top, #050a12, transparent)' }}
      />

      <Navbar />

      {/* Mobile — hero image above text */}
      <div className="hero-mobile-image relative w-full lg:hidden">
        <Image
          src="/images/hero-image-waqar.png"
          alt="Waqar Qureshi"
          width={1200}
          height={800}
          className="w-full h-[42vh] min-h-[240px] max-h-[400px] object-cover object-top"
          priority
        />
      </div>

      {/* Hero text */}
      <div className="hero-content relative z-10 flex-1 flex items-center max-w-[1400px] mx-auto w-full px-6 lg:px-10 pb-16 pt-8 lg:pb-24 lg:pt-4">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <p
            className="hero-text-readable font-sans-nav text-[11px] font-semibold tracking-[0.22em] mb-5 uppercase"
            style={{ color: 'var(--teal)' }}
          >
            LEADERSHIP BEYOND BOUNDARIES
          </p>

          {/* Name */}
          <h1
            className="font-cinzel font-bold leading-[0.95] mb-6"
            style={{
              fontSize: 'clamp(3rem, 6.5vw, 5.5rem)',
              letterSpacing: '0.05em',
            }}
          >
            <span className="hero-name-waqar">WAQAR</span>
            <br />
            <span className="hero-name-qureshi mt-6">QURESHI</span>
          </h1>

          {/* Description */}
          <p
            className="hero-text-readable font-sans-nav text-sm leading-relaxed mb-10 max-w-md font-normal"
            style={{ color: 'rgba(255,255,255,0.88)' }}
          >
            Strategic leader and transformation expert with 17+ years of experience
            in driving growth, operational excellence, and innovation across global markets.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="#about"
              className="btn-gold font-sans-nav flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase"
              style={{ borderRadius: '2px' }}
            >
              ABOUT ME
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="#contact"
              className="btn-outline font-sans-nav flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase"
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

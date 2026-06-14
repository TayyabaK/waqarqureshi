'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT ME', href: '#about' },
  { label: 'EXPERTISE', href: '#expertise' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'INSIGHTS (BLOG)', href: '#blog' },
  { label: 'MEDIA', href: '#media' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="relative z-50 w-full px-6 lg:px-10 py-5">
      <div className="flex items-start w-full max-w-[1400px] mx-auto gap-6 min-h-[220px]">
        {/* Logo */}
        <div className="flex items-start shrink-0 self-stretch min-h-[220px]">
          <Link href="/" className="relative z-[60] shrink-0 -mt-10">
            <Image
              src="/waqar-qureshi-logo-transparent.png"
              alt="Waqar Qureshi"
              width={220}
              height={220}
              className="object-contain"
              style={{ height: '220px', width: '220px' }}
              priority
            />
          </Link>
        </div>

        {/* Desktop nav links — above logo vertical center */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 flex-1 justify-center self-start pt-10"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-sans-nav text-[11px] font-semibold tracking-[0.18em] transition-colors whitespace-nowrap"
              style={{ color: link.label === 'HOME' ? 'var(--gold)' : 'rgba(255,255,255,0.85)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  link.label === 'HOME' ? 'var(--gold)' : 'rgba(255,255,255,0.85)')
              }
            >
              {link.label}
              {link.label === 'HOME' && (
                <div style={{ height: '2px', backgroundColor: 'var(--gold)', marginTop: '4px' }} />
              )}
            </Link>
          ))}
        </nav>

        {/* Download CV + mobile menu — aligned with nav links */}
        <div className="flex items-center gap-4 shrink-0 ml-auto lg:ml-0 self-center lg:self-start lg:pt-10">
          <a
            href="#"
            className="hidden lg:flex items-center gap-2 font-sans-nav text-[11px] font-semibold tracking-[0.18em] btn-outline-gold"
            style={{ borderRadius: '2px' }}
          >
            DOWNLOAD CV
            <DownloadIcon />
          </a>

          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            style={{ color: 'var(--gold)' }}
          >
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className="absolute top-full left-0 right-0 px-6 py-5 flex flex-col gap-4 lg:hidden z-50"
          style={{ backgroundColor: 'rgba(5,10,18,0.97)' }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-sans-nav text-sm font-semibold tracking-widest"
              style={{ color: 'rgba(255,255,255,0.85)' }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a href="#" className="btn-outline-gold font-sans-nav text-xs tracking-widest text-center mt-2" style={{ borderRadius: '2px' }}>
            DOWNLOAD CV
          </a>
        </div>
      )}
    </header>
  )
}

function DownloadIcon() {
  return (
    <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
    </svg>
  )
}

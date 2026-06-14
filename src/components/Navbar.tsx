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
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3">
      {/* Logo — top left, layered above hero image */}
      <Link href="/" className="shrink-0">
        <Image
          src="/waqar-qureshi-logo-transparent.png"
          alt="Waqar Qureshi"
          width={512  }
          height={512}
          className="object-contain"
          priority
        />
      </Link>

      {/* Desktop nav links */}
      <div className="hidden lg:flex items-center gap-7">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="font-cinzel text-xs font-semibold tracking-widest transition-colors"
            style={{ color: link.label === 'HOME' ? 'var(--gold)' : 'rgba(255,255,255,0.75)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = link.label === 'HOME' ? 'var(--gold)' : 'rgba(255,255,255,0.75)')}
          >
            {link.label}
            {link.label === 'HOME' && (
              <div style={{ height: '2px', backgroundColor: 'var(--gold)', marginTop: '3px' }} />
            )}
          </Link>
        ))}
      </div>

      {/* Download CV */}
      <a
        href="#"
        className="hidden lg:flex items-center gap-2 font-cinzel text-xs font-semibold tracking-widest btn-outline-gold"
        style={{ borderRadius: '2px' }}
      >
        DOWNLOAD CV
        <DownloadIcon />
      </a>

      {/* Mobile hamburger */}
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

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className="absolute top-full left-0 right-0 px-6 py-5 flex flex-col gap-4 lg:hidden"
          style={{ backgroundColor: 'rgba(6,13,26,0.97)', borderTop: '1px solid var(--border-gold)' }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-cinzel text-sm font-semibold tracking-widest"
              style={{ color: 'rgba(255,255,255,0.8)' }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a href="#" className="btn-outline-gold font-cinzel text-xs tracking-widest text-center mt-2" style={{ borderRadius: '2px' }}>
            DOWNLOAD CV
          </a>
        </div>
      )}
    </nav>
  )
}

function DownloadIcon() {
  return (
    <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
    </svg>
  )
}

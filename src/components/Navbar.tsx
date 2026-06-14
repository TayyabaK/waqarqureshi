'use client'

import { useState } from 'react'
import Link from 'next/link'

const navLinks = [
  { label: 'HOME', href: '/' },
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
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ backgroundColor: 'rgba(6, 13, 26, 0.95)', borderBottom: '1px solid rgba(201,168,76,0.15)', backdropFilter: 'blur(8px)' }}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-center group">
          <LogoSVG />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs font-semibold tracking-wider transition-colors"
              style={{ color: link.label === 'HOME' ? 'var(--gold)' : 'var(--text-muted)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = link.label === 'HOME' ? 'var(--gold)' : 'var(--text-muted)')}
            >
              {link.label}
              {link.label === 'HOME' && (
                <div style={{ height: '2px', backgroundColor: 'var(--gold)', marginTop: '2px' }} />
              )}
            </Link>
          ))}
        </nav>

        {/* Download CV */}
        <a
          href="#"
          className="hidden lg:flex items-center gap-2 btn-outline-gold text-xs font-semibold tracking-wider"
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
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-gold)' }} className="lg:hidden px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold tracking-wider"
              style={{ color: 'var(--text-muted)' }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a href="#" className="btn-outline-gold text-xs font-semibold tracking-wider text-center mt-2" style={{ borderRadius: '2px' }}>
            DOWNLOAD CV
          </a>
        </div>
      )}
    </header>
  )
}

function LogoSVG() {
  return (
    <svg width="70" height="70" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Circular globe background */}
      <circle cx="50" cy="50" r="46" fill="none" stroke="#c9a84c" strokeWidth="1.5" opacity="0.6" />
      {/* Globe lines */}
      <ellipse cx="50" cy="50" rx="28" ry="46" fill="none" stroke="#c9a84c" strokeWidth="1" opacity="0.35" />
      <ellipse cx="50" cy="50" rx="46" ry="18" fill="none" stroke="#c9a84c" strokeWidth="1" opacity="0.35" />
      {/* W letter */}
      <text x="50" y="62" textAnchor="middle" fontSize="42" fontWeight="bold" fontFamily="Georgia, serif" fill="#c9a84c" opacity="0.95">W</text>
      {/* Bottom text */}
      <text x="50" y="94" textAnchor="middle" fontSize="6" fontFamily="Arial" letterSpacing="2" fill="#c9a84c" opacity="0.8">WAQAR QURESHI</text>
      <text x="50" y="104" textAnchor="middle" fontSize="4.5" fontFamily="Arial" letterSpacing="1.5" fill="#94a3b8" opacity="0.7">LEADERSHIP BEYOND BOUNDARIES</text>
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
    </svg>
  )
}

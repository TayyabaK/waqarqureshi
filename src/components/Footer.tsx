'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--bg-primary)', borderTop: '1px solid var(--border-gold)' }}>
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          {/* Logo */}
          <div className="flex flex-col items-start gap-3">
            <FooterLogo />
          </div>

          {/* Let's Connect */}
          <div>
            <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              Let&apos;s Connect
            </h3>
            <p className="text-sm mb-5" style={{ color: 'var(--text-muted)' }}>
              Always open to discussing new ideas, opportunities, and collaborations.
            </p>
            <Link
              href="#contact"
              className="btn-outline-gold text-xs font-semibold tracking-wider"
              style={{ borderRadius: '2px' }}
            >
              GET IN TOUCH
            </Link>
          </div>

          {/* Follow Me */}
          <div className="md:text-right">
            <h3 className="text-sm font-bold mb-4 tracking-wider" style={{ color: 'var(--text-primary)' }}>
              Follow Me
            </h3>
            <div className="flex gap-3 md:justify-end">
              <SocialLink href="#" label="LinkedIn" icon={<LinkedInIcon />} />
              <SocialLink href="#" label="Email" icon={<EmailIcon />} />
              <SocialLink href="#" label="YouTube" icon={<YouTubeIcon />} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t px-6 py-4"
        style={{ borderColor: 'var(--border-gold)' }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
          <p>© 2024 Waqar Qureshi. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span style={{ color: 'var(--border-gold)' }}>|</span>
            <Link href="#" className="hover:text-white transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-9 h-9 flex items-center justify-center border transition-colors"
      style={{
        borderColor: 'var(--border-gold)',
        color: 'var(--gold)',
        borderRadius: '2px',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'rgba(201,168,76,0.15)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent'
      }}
    >
      {icon}
    </a>
  )
}

function FooterLogo() {
  return (
    <div className="flex flex-col gap-1">
      <svg width="65" height="65" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="46" fill="none" stroke="#c9a84c" strokeWidth="1.5" opacity="0.6" />
        <ellipse cx="50" cy="50" rx="28" ry="46" fill="none" stroke="#c9a84c" strokeWidth="1" opacity="0.35" />
        <ellipse cx="50" cy="50" rx="46" ry="18" fill="none" stroke="#c9a84c" strokeWidth="1" opacity="0.35" />
        <text x="50" y="62" textAnchor="middle" fontSize="42" fontWeight="bold" fontFamily="Georgia, serif" fill="#c9a84c" opacity="0.95">W</text>
        <text x="50" y="94" textAnchor="middle" fontSize="6" fontFamily="Arial" letterSpacing="2" fill="#c9a84c" opacity="0.8">WAQAR QURESHI</text>
      </svg>
      <p className="text-xs tracking-widest mt-1" style={{ color: 'var(--text-muted)' }}>
        LEADERSHIP BEYOND BOUNDARIES
      </p>
    </div>
  )
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
    </svg>
  )
}

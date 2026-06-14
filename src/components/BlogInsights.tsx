import Link from 'next/link'

const posts = [
  {
    tag: 'LEADERSHIP',
    tagColor: '#2d6a4f',
    title: 'The Evolving Role of Leadership in a Disruptive World',
    excerpt: 'Leadership today demands agility, empathy, and the ability to inspire through change.',
    date: 'May 25, 2024',
    readTime: '5 min read',
    bg: 'linear-gradient(135deg, #1a1a0a 0%, #2a2010 100%)',
    accentBg: 'rgba(201,168,76,0.08)',
  },
  {
    tag: 'STRATEGY',
    tagColor: '#1a4a6e',
    title: 'From Strategy to Execution: Bridging the Real Gap',
    excerpt: 'Why most strategies fail — and how to execute them successfully.',
    date: 'May 10, 2024',
    readTime: '6 min read',
    bg: 'linear-gradient(135deg, #0a0a1a 0%, #101030 100%)',
    accentBg: 'rgba(74,157,126,0.08)',
  },
  {
    tag: 'TRANSFORMATION',
    tagColor: '#1a3a5e',
    title: 'Digital Transformation Beyond Technology',
    excerpt: "It's about people, processes, and a mindset shift towards the future.",
    date: 'Apr 28, 2024',
    readTime: '4 min read',
    bg: 'linear-gradient(135deg, #060d1a 0%, #0d1f35 100%)',
    accentBg: 'rgba(201,168,76,0.06)',
  },
]

export default function BlogInsights() {
  return (
    <section id="blog" className="py-20 px-6" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-label mb-3">LATEST FROM MY BLOG</p>
            <div className="divider-gold mb-4" />
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Insights &amp; Perspectives
            </h2>
          </div>
          <Link
            href="#blog"
            className="btn-outline-gold text-xs tracking-wider hidden sm:block"
            style={{ borderRadius: '2px' }}
          >
            VIEW ALL POSTS
          </Link>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.title}
              className="card-dark overflow-hidden group cursor-pointer"
              style={{ borderRadius: '2px' }}
            >
              {/* Image placeholder */}
              <div
                className="h-48 relative overflow-hidden"
                style={{ background: post.bg }}
              >
                <div
                  className="absolute inset-0"
                  style={{ background: post.accentBg }}
                />
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-20 flex items-center justify-center">
                  <svg width="80" height="80" fill="none" viewBox="0 0 24 24" stroke="rgba(201,168,76,0.4)" strokeWidth={0.5}>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2v20M2 12h20" />
                    <circle cx="12" cy="12" r="6" />
                  </svg>
                </div>
                {/* Tag */}
                <span
                  className="absolute bottom-3 left-3 px-2 py-0.5 text-xs font-bold tracking-wider text-white"
                  style={{ backgroundColor: post.tagColor, borderRadius: '2px' }}
                >
                  {post.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3
                  className="text-base font-bold leading-snug mb-3 group-hover:text-yellow-400 transition-colors"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {post.title}
                </h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <span>{post.date}</span>
                  <span style={{ color: 'var(--border-gold)' }}>•</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile view all */}
        <div className="mt-8 text-center sm:hidden">
          <Link href="#blog" className="btn-outline-gold text-xs tracking-wider" style={{ borderRadius: '2px' }}>
            VIEW ALL POSTS
          </Link>
        </div>
      </div>
    </section>
  )
}

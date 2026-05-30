import Link from 'next/link'
import ScrollReveal from '../components/ScrollReveal'
import ProductCard from '../components/ProductCard'
import NewsletterForm from '../components/NewsletterForm'

const FEATURED = [
  { id: '1', name: 'Soleil Ring', category: 'Rings', price: '$1,280', isNew: true },
  { id: '2', name: 'Lumière Pendant', category: 'Necklaces', price: '$2,150', isNew: false },
  { id: '3', name: 'Éclat Earrings', category: 'Earrings', price: '$890', isNew: true },
  { id: '4', name: 'Aube Bracelet', category: 'Bracelets', price: '$1,640', isNew: false },
]

const COLLECTIONS = [
  { name: 'The Soleil Collection', subtitle: 'Golden Hours', desc: 'Inspired by the warmth of late afternoon light.' },
  { name: 'The Lumière Series', subtitle: 'Refined Light', desc: 'Where clarity meets craftsmanship.' },
  { name: 'The Éclat Edit', subtitle: 'Quiet Radiance', desc: 'Understated elegance for every occasion.' },
]

const TESTIMONIALS = [
  { text: 'The craftsmanship is extraordinary. Every detail speaks of intentionality and beauty.', author: 'Amara L.', location: 'Paris' },
  { text: 'I wore my HoON ring on my wedding day. It was absolutely perfect — timeless and refined.', author: 'Sophie K.', location: 'London' },
  { text: 'HoON pieces are the kind you inherit. Investment pieces with a quiet luxury I adore.', author: 'Mei T.', location: 'Singapore' },
]

export default function HomePage() {
  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-ivory-100 via-ivory-50 to-amber-50" />

        {/* Decorative rings */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full border border-gold-300/30 animate-float" style={{ animationDelay: '0s' }} />
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full border border-gold-300/20 animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-stone-200/50" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.35em] uppercase text-gold-600 mb-8 animate-fade-in" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
            Fine Jewellery · Handcrafted
          </p>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light text-stone-900 leading-none tracking-tight text-balance animate-fade-up"
              style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
            Worn with<br />
            <em className="italic text-gold-600">intention</em>
          </h1>
          <span className="gold-divider animate-fade-in" style={{ animationDelay: '0.9s', opacity: 0, animationFillMode: 'forwards' }} />
          <p className="text-stone-500 text-base font-light tracking-wide max-w-md mx-auto leading-relaxed animate-fade-up"
             style={{ animationDelay: '1s', opacity: 0, animationFillMode: 'forwards' }}>
            Each HoON piece is designed to become yours — not just worn, but lived in.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 animate-fade-up"
               style={{ animationDelay: '1.2s', opacity: 0, animationFillMode: 'forwards' }}>
            <Link href="/shop" className="btn-primary">Explore Collections</Link>
            <Link href="/about" className="btn-outline">Our Story</Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in"
             style={{ animationDelay: '1.8s', opacity: 0, animationFillMode: 'forwards' }}>
          <span className="text-[10px] tracking-widest uppercase text-stone-400">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-stone-400 to-transparent" />
        </div>
      </section>

      {/* ─── Editorial Band ───────────────────────────────────────────── */}
      <section className="bg-stone-900 py-5 overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-xs tracking-[0.3em] uppercase text-stone-400 px-8">
              Fine Jewellery &nbsp;·&nbsp; Handcrafted &nbsp;·&nbsp; Timeless &nbsp;·&nbsp; HoON &nbsp;·&nbsp; Ethically Sourced &nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </section>

      {/* ─── Featured Products ────────────────────────────────────────── */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-4">Curated Pieces</p>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-stone-900">New Arrivals</h2>
          <span className="gold-divider" />
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {FEATURED.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 100}>
              <ProductCard product={product} index={i} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-16">
          <Link href="/shop" className="btn-outline">View All Collections</Link>
        </ScrollReveal>
      </section>

      {/* ─── Collections Feature ─────────────────────────────────────── */}
      <section className="py-28 bg-ivory-100">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-4">Explore</p>
            <h2 className="font-serif text-5xl md:text-6xl font-light text-stone-900">Our Collections</h2>
            <span className="gold-divider" />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-px bg-stone-200">
            {COLLECTIONS.map((col, i) => (
              <ScrollReveal key={col.name} delay={i * 150}>
                <div className="bg-ivory-50 p-12 group cursor-pointer hover:bg-stone-900 transition-colors duration-500 ease-luxury">
                  {/* Jewellery icon */}
                  <div className="w-16 h-16 mb-8 relative">
                    <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
                      {i === 0 && <>
                        <circle cx="32" cy="32" r="20" stroke="#C9A84C" strokeWidth="1.5" />
                        <circle cx="32" cy="32" r="8" fill="#C9A84C" fillOpacity="0.2" />
                        <circle cx="32" cy="32" r="4" fill="#C9A84C" />
                      </>}
                      {i === 1 && <>
                        <path d="M32 8 L32 56" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
                        <circle cx="32" cy="44" r="10" stroke="#C9A84C" strokeWidth="1.5" />
                        <circle cx="32" cy="44" r="4" fill="#C9A84C" />
                      </>}
                      {i === 2 && <>
                        <path d="M16 20 L32 8 L48 20 L32 32 Z" stroke="#C9A84C" strokeWidth="1.5" strokeLinejoin="round" />
                        <path d="M16 44 L32 32 L48 44 L32 56 Z" stroke="#C9A84C" strokeWidth="1.5" strokeLinejoin="round" />
                      </>}
                    </svg>
                  </div>

                  <p className="text-xs tracking-[0.3em] uppercase text-gold-500 mb-3 group-hover:text-gold-400 transition-colors duration-300">
                    {col.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl font-light text-stone-900 group-hover:text-ivory-50 transition-colors duration-500 mb-3">
                    {col.name}
                  </h3>
                  <p className="text-sm text-stone-500 leading-relaxed group-hover:text-stone-400 transition-colors duration-500">
                    {col.desc}
                  </p>
                  <div className="mt-8 flex items-center gap-2 text-xs tracking-widest uppercase text-gold-500 group-hover:text-gold-400 transition-colors duration-300">
                    <span>Discover</span>
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Brand Story Teaser ───────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <ScrollReveal>
            <div className="relative aspect-[4/5] bg-gradient-to-br from-stone-200 via-amber-100 to-stone-300 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-40 h-40 opacity-20" fill="none">
                  <circle cx="100" cy="100" r="70" stroke="#C9A84C" strokeWidth="2" />
                  <circle cx="100" cy="100" r="50" stroke="#C9A84C" strokeWidth="1.5" />
                  <circle cx="100" cy="100" r="30" stroke="#C9A84C" strokeWidth="1" />
                  <circle cx="100" cy="100" r="10" fill="#C9A84C" />
                  <path d="M100 30 V50 M100 150 V170 M30 100 H50 M150 100 H170" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              {/* Gold accent bar */}
              <div className="absolute left-0 top-1/4 w-1 h-1/2 bg-gold-500" />
            </div>
          </ScrollReveal>

          {/* Text */}
          <ScrollReveal delay={200}>
            <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-6">Our Philosophy</p>
            <h2 className="font-serif text-5xl md:text-6xl font-light text-stone-900 leading-tight mb-6">
              Jewellery that<br />
              <em className="italic">remembers</em>
            </h2>
            <span className="gold-divider !mx-0" />
            <p className="text-stone-500 leading-relaxed mb-4">
              HoON was born from a belief that true luxury is quiet. Our pieces are not loud statements — they are whispered commitments to quality, heritage, and meaning.
            </p>
            <p className="text-stone-500 leading-relaxed mb-10">
              Each design is sketched by hand, set with ethically sourced stones, and finished by master artisans who have spent decades perfecting their craft.
            </p>
            <Link href="/about" className="btn-primary">Discover Our Story</Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── Testimonials ─────────────────────────────────────────────── */}
      <section className="py-28 bg-stone-900">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-500 mb-4">Words from Our Clients</p>
            <h2 className="font-serif text-5xl font-light text-ivory-50">Timeless impressions</h2>
            <span className="gold-divider" />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-10">
            {TESTIMONIALS.map((t, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className="relative border border-stone-800 p-10 hover:border-gold-600 transition-colors duration-500">
                  {/* Quote mark */}
                  <span className="font-serif text-6xl text-gold-700 leading-none absolute -top-4 left-8">"</span>
                  <p className="font-serif text-xl font-light text-stone-200 leading-relaxed italic mt-6 mb-8">
                    {t.text}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-px bg-gold-500" />
                    <div>
                      <p className="text-xs tracking-wider text-ivory-50">{t.author}</p>
                      <p className="text-xs text-stone-500">{t.location}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Newsletter ───────────────────────────────────────────────── */}
      <section className="py-28 px-6 bg-ivory-100">
        <ScrollReveal className="max-w-xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-4">Exclusive Access</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-stone-900 mb-4">
            A world of quiet luxury
          </h2>
          <span className="gold-divider" />
          <p className="text-stone-500 mb-10 leading-relaxed">
            Join the HoON circle. Be the first to discover new collections, behind-the-scenes stories, and private previews.
          </p>
          <NewsletterForm />
        </ScrollReveal>
      </section>
    </>
  )
}

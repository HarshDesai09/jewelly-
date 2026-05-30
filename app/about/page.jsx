import Link from 'next/link'
import ScrollReveal from '../../components/ScrollReveal'

const VALUES = [
  { title: 'Craftsmanship', desc: 'Every piece passes through the hands of artisans with a minimum of fifteen years of experience. No shortcuts. No compromises.' },
  { title: 'Responsibility', desc: 'We source only from certified, ethical suppliers. Our stones are conflict-free; our metals, responsibly mined.' },
  { title: 'Longevity', desc: 'We design against trend. A HoON piece is meant to be worn for thirty years, then passed on — not retired after one season.' },
]

const TEAM = [
  { name: 'Ha Nguyen', role: 'Founder & Creative Director', bio: 'Trained in Paris, grounded in heritage. Ha founded HoON with a singular belief: that jewellery should be a quiet autobiography.' },
  { name: 'Marc Delacroix', role: 'Head Goldsmith', bio: 'With 22 years at the bench, Marc brings old-world precision to every setting. His hands have shaped thousands of pieces, each one unique.' },
  { name: 'Yuki Tanaka', role: 'Stone Curator', bio: 'Yuki travels to source directly from ethical miners across four continents. Every stone is chosen by eye, and by principle.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-stone-900">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-stone-950 via-stone-900 to-stone-800" />
          <div className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full border border-gold-700/20 animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full border border-gold-700/10 animate-float" style={{ animationDelay: '3s' }} />
        </div>

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.35em] uppercase text-gold-500 mb-8 animate-fade-in" style={{ opacity: 0, animationFillMode: 'forwards', animationDelay: '0.3s' }}>
            Est. 2019 · Hanoi & Paris
          </p>
          <h1 className="font-serif text-6xl md:text-8xl font-light text-ivory-50 leading-none animate-fade-up" style={{ opacity: 0, animationFillMode: 'forwards', animationDelay: '0.5s' }}>
            A story told<br />
            <em className="italic text-gold-400">in gold</em>
          </h1>
          <span className="gold-divider animate-fade-in" style={{ opacity: 0, animationFillMode: 'forwards', animationDelay: '1s' }} />
          <p className="text-stone-400 text-base leading-relaxed animate-fade-up" style={{ opacity: 0, animationFillMode: 'forwards', animationDelay: '1.1s' }}>
            HoON was founded on the idea that fine jewellery deserves to be both personal and enduring.
          </p>
        </div>
      </section>

      {/* Founding story */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <ScrollReveal>
            <div className="relative aspect-[4/5] bg-gradient-to-br from-amber-100 via-stone-200 to-stone-300 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-48 h-48 opacity-15" fill="none">
                  <path d="M100 20 L180 60 L180 140 L100 180 L20 140 L20 60 Z" stroke="#C9A84C" strokeWidth="2" />
                  <path d="M100 50 L150 75 L150 125 L100 150 L50 125 L50 75 Z" stroke="#C9A84C" strokeWidth="1.5" />
                  <circle cx="100" cy="100" r="20" stroke="#C9A84C" strokeWidth="1" />
                  <circle cx="100" cy="100" r="8" fill="#C9A84C" />
                </svg>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold-gradient" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-6">The Beginning</p>
            <h2 className="font-serif text-5xl font-light text-stone-900 mb-6">
              Born from a<br />
              <em className="italic">quiet conviction</em>
            </h2>
            <span className="gold-divider !mx-0" />
            <p className="text-stone-500 leading-relaxed mb-5">
              Ha Nguyen left a career in fashion to pursue a single question: why does fine jewellery so often feel like armour? She wanted pieces that felt like skin — comfortable, personal, present.
            </p>
            <p className="text-stone-500 leading-relaxed mb-5">
              She trained in Parisian ateliers, partnered with a small workshop in Hanoi, and in 2019, launched HoON with twelve pieces and a simple promise: nothing that isn't made to last.
            </p>
            <p className="text-stone-500 leading-relaxed">
              Today HoON ships to 34 countries. The workshop in Hanoi employs twelve artisans. The twelve original pieces are still in production.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 bg-ivory-100">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-4">What We Believe</p>
            <h2 className="font-serif text-5xl font-light text-stone-900">Our principles</h2>
            <span className="gold-divider" />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-px bg-stone-200">
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 150}>
                <div className="bg-ivory-50 p-12">
                  <span className="text-3xl font-serif text-gold-400 mb-6 block">0{i + 1}</span>
                  <h3 className="font-serif text-2xl font-light text-stone-900 mb-4">{v.title}</h3>
                  <div className="w-8 h-px bg-gold-500 mb-6" />
                  <p className="text-sm text-stone-500 leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-4">The People</p>
            <h2 className="font-serif text-5xl font-light text-stone-900">Behind every piece</h2>
            <span className="gold-divider" />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-10">
            {TEAM.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 150}>
                <div className="text-center group">
                  {/* Avatar placeholder */}
                  <div className="aspect-square bg-gradient-to-br from-stone-200 to-amber-100 mb-6 relative overflow-hidden mx-auto max-w-xs">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg viewBox="0 0 80 80" className="w-16 h-16 opacity-20" fill="none">
                        <circle cx="40" cy="28" r="16" stroke="#C9A84C" strokeWidth="1.5" />
                        <path d="M8 72 C8 54 72 54 72 72" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 h-0.5 bg-gold-gradient scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                  <h3 className="font-serif text-xl font-light text-stone-900 mb-1">{member.name}</h3>
                  <p className="text-xs tracking-wider uppercase text-gold-600 mb-4">{member.role}</p>
                  <p className="text-sm text-stone-500 leading-relaxed">{member.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Atelier stats */}
      <section className="py-20 bg-stone-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-px bg-stone-800">
          {[
            { stat: '2019', label: 'Founded' },
            { stat: '12', label: 'Master Artisans' },
            { stat: '34', label: 'Countries' },
            { stat: '∞', label: 'Lifetime Guarantee' },
          ].map(({ stat, label }, i) => (
            <ScrollReveal key={label} delay={i * 100}>
              <div className="bg-stone-900 px-8 py-12 text-center">
                <span className="font-serif text-5xl font-light text-gold-400 block mb-2">{stat}</span>
                <span className="text-xs tracking-widest uppercase text-stone-400">{label}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 text-center bg-ivory-100">
        <ScrollReveal className="max-w-xl mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-6">Ready to Begin?</p>
          <h2 className="font-serif text-5xl font-light text-stone-900 mb-4">Find your piece</h2>
          <span className="gold-divider" />
          <p className="text-stone-500 mb-10 leading-relaxed">
            Every HoON collection is an invitation to wear something that matters.
          </p>
          <Link href="/shop" className="btn-primary">Explore Collections</Link>
        </ScrollReveal>
      </section>
    </>
  )
}

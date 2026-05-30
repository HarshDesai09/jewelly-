'use client'
import { useState } from 'react'
import Link from 'next/link'
import ScrollReveal from '../../../components/ScrollReveal'
import ProductCard from '../../../components/ProductCard'

const SIZES = ['XS / 5', 'S / 6', 'M / 7', 'L / 8', 'XL / 9']

const RELATED = [
  { id: '2', name: 'Lumière Pendant', category: 'Necklaces', price: '$2,150', isNew: false },
  { id: '3', name: 'Éclat Earrings', category: 'Earrings', price: '$890', isNew: true },
  { id: '4', name: 'Aube Bracelet', category: 'Bracelets', price: '$1,640', isNew: false },
  { id: '5', name: 'Crépuscule Ring', category: 'Rings', price: '$3,200', isNew: false },
]

const THUMB_GRADIENTS = [
  'from-stone-200 to-amber-100',
  'from-amber-100 to-stone-300',
  'from-ivory-100 to-stone-200',
  'from-stone-300 to-amber-200',
]

export default function ProductPage({ params }) {
  const [selectedSize, setSelectedSize] = useState(null)
  const [activeThumb, setActiveThumb] = useState(0)
  const [added, setAdded] = useState(false)

  function handleAdd() {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <>
      {/* Breadcrumb */}
      <div className="pt-28 pb-0 px-6 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-xs text-stone-400 tracking-wider">
          <Link href="/" className="hover:text-stone-700 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-stone-700 transition-colors">Collections</Link>
          <span>/</span>
          <span className="text-stone-700">Soleil Ring</span>
        </nav>
      </div>

      {/* Product */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-16">
        {/* Images */}
        <div className="flex gap-4">
          {/* Thumbnails */}
          <div className="flex flex-col gap-3 w-20">
            {THUMB_GRADIENTS.map((g, i) => (
              <button
                key={i}
                onClick={() => setActiveThumb(i)}
                className={`aspect-square bg-gradient-to-br ${g} cursor-pointer
                  transition-all duration-200
                  ${activeThumb === i ? 'ring-1 ring-gold-500 ring-offset-2' : 'opacity-60 hover:opacity-100'}`}
              />
            ))}
          </div>

          {/* Main image */}
          <div className={`flex-1 aspect-[4/5] bg-gradient-to-br ${THUMB_GRADIENTS[activeThumb]} relative overflow-hidden transition-all duration-500`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 160 160" className="w-32 h-32 opacity-25 animate-float" fill="none">
                <circle cx="80" cy="80" r="56" stroke="#C9A84C" strokeWidth="2" />
                <circle cx="80" cy="80" r="36" stroke="#C9A84C" strokeWidth="1.5" />
                <circle cx="80" cy="80" r="16" stroke="#C9A84C" strokeWidth="1" />
                <circle cx="80" cy="80" r="6" fill="#C9A84C" />
              </svg>
            </div>
            {/* Gold corner accent */}
            <div className="absolute top-0 right-0 w-16 h-px bg-gold-500" />
            <div className="absolute top-0 right-0 w-px h-16 bg-gold-500" />
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-3">The Soleil Collection</p>
          <h1 className="font-serif text-5xl font-light text-stone-900 mb-2">Soleil Ring</h1>
          <p className="text-2xl text-stone-700 font-light mb-6">$1,280</p>
          <span className="gold-divider !mx-0 !mb-8" />

          <p className="text-stone-500 leading-relaxed mb-8">
            The Soleil Ring draws its form from the geometry of early morning light — concentric circles in 18-carat yellow gold, set with a single round-brilliant diamond at its centre. Designed to be stacked or worn alone.
          </p>

          {/* Details */}
          <ul className="text-xs text-stone-400 tracking-wide space-y-2 mb-10">
            <li className="flex gap-3"><span className="text-gold-500">—</span> 18-carat yellow gold</li>
            <li className="flex gap-3"><span className="text-gold-500">—</span> 0.35ct brilliant-cut diamond, VS1, F colour</li>
            <li className="flex gap-3"><span className="text-gold-500">—</span> Ethically sourced, certified stone</li>
            <li className="flex gap-3"><span className="text-gold-500">—</span> Complimentary engraving available</li>
          </ul>

          {/* Size selector */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs tracking-wider uppercase text-stone-600">Select Size</p>
              <button className="text-xs text-gold-600 underline underline-offset-2 cursor-pointer hover:text-gold-700 transition-colors">
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {SIZES.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2.5 text-xs tracking-wider border cursor-pointer transition-all duration-200
                    ${selectedSize === size
                      ? 'bg-stone-900 text-ivory-50 border-stone-900'
                      : 'border-stone-200 text-stone-600 hover:border-stone-400'
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleAdd}
              className={`btn-primary text-center transition-all duration-300
                ${added ? '!bg-gold-600' : ''}`}
            >
              {added ? 'Added to Bag ✓' : 'Add to Bag'}
            </button>
            <button className="btn-outline text-center">Save to Wishlist</button>
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-6 mt-8 pt-8 border-t border-stone-100">
            {[
              { icon: '◈', label: 'Free Shipping' },
              { icon: '◇', label: 'Returns within 30 days' },
              { icon: '○', label: 'Lifetime Resize' },
            ].map(({ icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <span className="text-gold-500 text-lg">{icon}</span>
                <span className="text-[10px] text-stone-400 tracking-wider text-center leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-ivory-100 py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-4">Continue Exploring</p>
            <h2 className="font-serif text-4xl font-light text-stone-900">You May Also Love</h2>
            <span className="gold-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {RELATED.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 100}>
                <ProductCard product={p} index={i + 1} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

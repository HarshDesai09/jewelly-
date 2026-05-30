'use client'
import { useState } from 'react'
import ScrollReveal from '../../components/ScrollReveal'
import ProductCard from '../../components/ProductCard'

const ALL_PRODUCTS = [
  { id: '1',  name: 'Soleil Ring',         category: 'Rings',     price: '$1,280', isNew: true  },
  { id: '2',  name: 'Lumière Pendant',     category: 'Necklaces', price: '$2,150', isNew: false },
  { id: '3',  name: 'Éclat Earrings',      category: 'Earrings',  price: '$890',   isNew: true  },
  { id: '4',  name: 'Aube Bracelet',       category: 'Bracelets', price: '$1,640', isNew: false },
  { id: '5',  name: 'Crépuscule Ring',     category: 'Rings',     price: '$3,200', isNew: false },
  { id: '6',  name: 'Rosée Necklace',      category: 'Necklaces', price: '$1,890', isNew: true  },
  { id: '7',  name: 'Minuit Drops',        category: 'Earrings',  price: '$1,100', isNew: false },
  { id: '8',  name: 'Horizon Cuff',        category: 'Bracelets', price: '$2,400', isNew: true  },
  { id: '9',  name: 'Aurore Stacker',      category: 'Rings',     price: '$760',   isNew: false },
  { id: '10', name: 'Céleste Choker',      category: 'Necklaces', price: '$1,320', isNew: false },
  { id: '11', name: 'Pluie Studs',         category: 'Earrings',  price: '$680',   isNew: true  },
  { id: '12', name: 'Voile Bangle',        category: 'Bracelets', price: '$980',   isNew: false },
]

const FILTERS = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets']
const SORTS = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Newest']

export default function ShopPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeSort, setActiveSort] = useState('Featured')

  const filtered = ALL_PRODUCTS.filter(p =>
    activeFilter === 'All' || p.category === activeFilter
  )

  return (
    <>
      {/* Page header */}
      <section className="pt-40 pb-20 px-6 text-center bg-ivory-100">
        <p className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-4">Explore</p>
        <h1 className="font-serif text-6xl md:text-7xl font-light text-stone-900 mb-4">Collections</h1>
        <span className="gold-divider" />
        <p className="text-stone-400 text-sm max-w-md mx-auto leading-relaxed">
          Discover pieces crafted to be worn across a lifetime — from quiet mornings to golden evenings.
        </p>
      </section>

      {/* Filters & Sort */}
      <section className="sticky top-[64px] z-40 bg-ivory-50/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Category filters */}
          <div className="flex items-center gap-1 flex-wrap justify-center">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 text-xs tracking-widest uppercase transition-all duration-200 cursor-pointer
                  ${activeFilter === f
                    ? 'bg-stone-900 text-ivory-50'
                    : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100'
                  }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={activeSort}
            onChange={e => setActiveSort(e.target.value)}
            className="text-xs tracking-wider text-stone-600 border border-stone-200 px-4 py-2 bg-transparent
                       focus:outline-none focus:border-gold-500 cursor-pointer"
          >
            {SORTS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </section>

      {/* Product grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <p className="text-xs text-stone-400 tracking-wider mb-10">{filtered.length} pieces</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {filtered.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 60}>
              <ProductCard product={product} index={i} />
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  )
}

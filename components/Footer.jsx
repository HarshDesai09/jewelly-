import Link from 'next/link'
import NewsletterForm from './NewsletterForm'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-ivory-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-stone-800">
          {/* Brand */}
          <div className="md:col-span-1">
            <span className="font-serif text-2xl tracking-[0.25em] text-ivory-50 block mb-4">HoON</span>
            <p className="text-xs text-stone-400 leading-relaxed max-w-[200px]">
              Fine jewellery crafted with intention. Each piece tells a timeless story.
            </p>
            <span className="gold-divider !mx-0 !mt-6" />
            <div className="flex gap-4 mt-2">
              {['Instagram', 'Pinterest'].map(s => (
                <a key={s} href="#" className="text-xs text-stone-400 hover:text-gold-400 transition-colors duration-200 tracking-wider uppercase cursor-pointer">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xs tracking-widest uppercase text-stone-400 mb-6">Collections</h3>
            <ul className="space-y-3">
              {['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'New Arrivals'].map(item => (
                <li key={item}>
                  <Link href="/shop" className="text-sm text-stone-300 hover:text-gold-400 transition-colors duration-200 cursor-pointer">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs tracking-widest uppercase text-stone-400 mb-6">Company</h3>
            <ul className="space-y-3">
              {[['Our Story', '/about'], ['Craftsmanship', '/about'], ['Sustainability', '/about'], ['Press', '#']].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-stone-300 hover:text-gold-400 transition-colors duration-200 cursor-pointer">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xs tracking-widest uppercase text-stone-400 mb-6">Stay Connected</h3>
            <p className="text-sm text-stone-400 leading-relaxed mb-6">
              Receive curated stories, early access, and exclusive offers.
            </p>
            <NewsletterForm dark />
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-500">© 2025 HoON Fine Jewellery. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Returns'].map(item => (
              <a key={item} href="#" className="text-xs text-stone-500 hover:text-stone-300 transition-colors duration-200 cursor-pointer">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

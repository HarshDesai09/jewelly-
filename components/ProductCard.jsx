import Link from 'next/link'

const PALETTE = [
  'from-stone-200 to-stone-300',
  'from-amber-100 to-stone-200',
  'from-ivory-100 to-amber-100',
  'from-stone-300 to-stone-400',
]

export default function ProductCard({ product, index = 0 }) {
  const gradient = PALETTE[index % PALETTE.length]

  return (
    <Link href={`/product/${product.id}`} className="group block cursor-pointer">
      {/* Image container */}
      <div className="relative overflow-hidden bg-ivory-100 aspect-[3/4]">
        <div className={`w-full h-full bg-gradient-to-br ${gradient} transition-transform duration-700 ease-luxury group-hover:scale-105`} />

        {/* Jewellery SVG placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 80 80" className="w-20 h-20 opacity-30 transition-opacity duration-300 group-hover:opacity-50" fill="none">
            <circle cx="40" cy="40" r="28" stroke="#C9A84C" strokeWidth="1.5" />
            <circle cx="40" cy="40" r="18" stroke="#C9A84C" strokeWidth="1" />
            <circle cx="40" cy="40" r="5" fill="#C9A84C" />
            <path d="M40 12 L40 22 M40 58 L40 68 M12 40 L22 40 M58 40 L68 40" stroke="#C9A84C" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </div>

        {/* Quick actions overlay */}
        <div className="absolute inset-x-0 bottom-0 flex justify-center pb-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-luxury">
          <button className="btn-primary text-[10px] px-6 py-2.5">Quick View</button>
        </div>

        {product.isNew && (
          <span className="absolute top-4 left-4 text-[10px] tracking-widest uppercase bg-stone-900 text-ivory-50 px-3 py-1">
            New
          </span>
        )}
      </div>

      {/* Info */}
      <div className="pt-4">
        <h3 className="font-serif text-lg font-light text-stone-900 group-hover:text-gold-600 transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-xs text-stone-400 tracking-wider uppercase mt-1">{product.category}</p>
        <p className="text-sm text-stone-700 mt-2 font-medium">{product.price}</p>
      </div>
    </Link>
  )
}

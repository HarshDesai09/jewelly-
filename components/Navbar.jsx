'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-luxury
        ${scrolled
          ? 'bg-ivory-50/95 backdrop-blur-md shadow-sm py-4'
          : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Left nav */}
        <nav className="hidden md:flex items-center gap-10">
          <Link href="/shop" className="nav-link">Collections</Link>
          <Link href="/shop" className="nav-link">New Arrivals</Link>
        </nav>

        {/* Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="font-serif text-2xl font-light tracking-[0.25em] text-stone-900 hover:text-gold-600 transition-colors duration-300">
            HoON
          </span>
        </Link>

        {/* Right nav */}
        <nav className="hidden md:flex items-center gap-10">
          <Link href="/about" className="nav-link">Our Story</Link>
          <button className="nav-link relative" aria-label="Shopping bag">
            <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none stroke-[1.5]" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
            </svg>
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden ml-auto p-2 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-px bg-stone-900 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <span className={`block w-6 h-px bg-stone-900 mt-1.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-stone-900 mt-1.5 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-luxury ${menuOpen ? 'max-h-64' : 'max-h-0'}`}>
        <nav className="bg-ivory-50/98 backdrop-blur-md flex flex-col items-center gap-6 py-8 border-t border-stone-200">
          <Link href="/shop" onClick={() => setMenuOpen(false)} className="nav-link">Collections</Link>
          <Link href="/shop" onClick={() => setMenuOpen(false)} className="nav-link">New Arrivals</Link>
          <Link href="/about" onClick={() => setMenuOpen(false)} className="nav-link">Our Story</Link>
        </nav>
      </div>
    </header>
  )
}

'use client'

export default function NewsletterForm({ dark = false }) {
  function handleSubmit(e) {
    e.preventDefault()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
      <input
        type="email"
        placeholder="Your email address"
        className={`flex-1 border px-5 py-4 text-sm placeholder-stone-400
                   focus:outline-none focus:border-gold-500 bg-white transition-colors duration-200
                   ${dark ? 'bg-stone-800 border-stone-700 text-ivory-50 placeholder-stone-500' : 'border-stone-300 text-stone-900'}`}
      />
      <button type="submit" className="btn-primary whitespace-nowrap">Join</button>
    </form>
  )
}

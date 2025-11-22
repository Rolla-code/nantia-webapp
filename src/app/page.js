import Link from 'next/link'
import { ArrowRight, Footprints } from 'lucide-react'

export default function Home() {
  const highlights = [
    { icon: '🤝', label: 'Volunteer' },
    { icon: '✈️', label: 'Travel' },
    { icon: '🎭', label: 'Culture' },
    { icon: '🏠', label: 'Family' },
    { icon: '🌍', label: 'Adventure' },
  ]

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative h-[650px] overflow-hidden bg-gradient-to-br from-amber-400 to-orange-500">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <Footprints size={80} className="mx-auto mb-6 text-amber-400" />
            <h1 className="text-6xl md:text-7xl font-bold mb-4">Where Culture Connects</h1>
            <p className="text-xl md:text-2xl mb-8 text-amber-100 max-w-3xl mx-auto leading-relaxed">
              At Nantia, we believe travel is more than movement — it&apos;s connection. Explore Ghana
              through authentic experiences that bring people and cultures together.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/programs"
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-10 py-4 rounded-full font-semibold text-lg flex items-center gap-2 transition-all shadow-xl"
              >
                Explore Programs <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all border-2 border-white/50"
              >
                Join Nantia
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Highlights */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8">
            {highlights.map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl mb-2">{item.icon}</div>
                <p className="text-gray-800 font-semibold">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Package Preview */}
      <section className="bg-gradient-to-r from-orange-500 to-amber-500 py-16 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Your Dose of Ghana</h2>
          <p className="text-xl mb-6">Explore our immersive experiences</p>
          <Link
            href="/packages"
            className="inline-block bg-white text-orange-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg"
          >
            View Packages
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-8 text-gray-800">What Our Guests Say</h3>
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <p className="text-xl text-gray-700 italic mb-6">
              &quot;Nantia gave me more than a trip — it gave me a family. The warmth and
              authenticity are unforgettable.&quot;
            </p>
            <p className="text-gray-600 font-semibold">- Sarah, USA</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to experience Ghana the Nantia way?
          </h2>
          <Link
            href="/contact"
            className="inline-block bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-12 py-5 rounded-full font-semibold text-xl transition-all shadow-xl"
          >
            Start Your Journey
          </Link>
        </div>
      </section>
    </div>
  )
}

import { ArrowRight, Zap, MapPin, Clock, Star } from 'lucide-react'

export default function Home({ setCurrentPage }) {
  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Get Your Packages to Your <span className="text-primary">Dorm Fast</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              No more trips to the cafeteria. We pick up your parcels and deliver them straight to your room in under 2 hours.
            </p>
            <button
              onClick={() => setCurrentPage('order')}
              className="bg-primary hover:bg-indigo-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition flex items-center gap-2 inline-flex"
            >
              Order Now
              <ArrowRight size={20} />
            </button>
          </div>
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-8 aspect-square flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">📦</div>
              <p className="text-lg font-semibold text-gray-700">Your package, your room, fast delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Why ParcelBuddy?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <Zap className="text-secondary mb-4" size={40} />
              <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
              <p className="text-gray-600">Delivered within 2 hours of your order. No waiting around.</p>
            </div>
            <div className="p-8 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <MapPin className="text-primary mb-4" size={40} />
              <h3 className="text-xl font-bold mb-3">Right to Your Room</h3>
              <p className="text-gray-600">We know all the dorms. Just tell us your building and room number.</p>
            </div>
            <div className="p-8 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <Star className="text-amber-500 mb-4" size={40} />
              <h3 className="text-xl font-bold mb-3">Affordable</h3>
              <p className="text-gray-600">Rates starting at just $1. Fair pricing based on distance and package size.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Stop Wasting Time</h2>
          <p className="text-xl text-white/90 mb-8">Let ParcelBuddy handle your package delivery while you focus on studying.</p>
          <button
            onClick={() => setCurrentPage('order')}
            className="bg-white text-primary hover:bg-slate-100 px-8 py-4 rounded-lg font-bold text-lg transition"
          >
            Get Started
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-primary mb-2">2h</div>
              <p className="text-gray-600 font-semibold">Average Delivery</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <p className="text-gray-600 font-semibold">Packages Delivered</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">4.9★</div>
              <p className="text-gray-600 font-semibold">Customer Rating</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">24/7</div>
              <p className="text-gray-600 font-semibold">Support Available</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
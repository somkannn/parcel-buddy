import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'

export default function Order() {
  const [formData, setFormData] = useState({
    packageLocation: 'cafeteria',
    packageSize: 'small',
    packageDescription: '',
    dormBuilding: '',
    roomNumber: '',
    phoneNumber: '',
    email: '',
    paymentMethod: 'card',
    specialInstructions: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const pricing = {
    small: 1.50,
    medium: 2.50,
    large: 4.00
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Order submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        packageLocation: 'cafeteria',
        packageSize: 'small',
        packageDescription: '',
        dormBuilding: '',
        roomNumber: '',
        phoneNumber: '',
        email: '',
        paymentMethod: 'card',
        specialInstructions: ''
      })
    }, 3000)
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Order Now</h1>
          <p className="text-xl text-gray-600">Tell us about your package and where to deliver it.</p>
        </div>
      </section>

      {/* Order Form */}
      <section className="max-w-3xl mx-auto px-4 py-20">
        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-green-700 mb-2">Order Submitted!</h2>
            <p className="text-green-600">We've received your order. Check your email for tracking details.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Package Information */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <ShoppingCart className="text-primary" size={28} />
                Package Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Package Location *
                  </label>
                  <select
                    name="packageLocation"
                    value={formData.packageLocation}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="cafeteria">Cafeteria</option>
                    <option value="postal">Postal Office</option>
                    <option value="maingate">Main Gate</option>
                    <option value="reception">Reception</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Package Size *
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {Object.entries(pricing).map(([size, price]) => (
                      <label key={size} className="cursor-pointer">
                        <input
                          type="radio"
                          name="packageSize"
                          value={size}
                          checked={formData.packageSize === size}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className={`p-4 border-2 rounded-lg text-center transition ${
                          formData.packageSize === size
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-300 hover:border-primary'
                        }`}>
                          <div className="font-semibold capitalize mb-1">{size}</div>
                          <div className="text-sm text-gray-600">${price.toFixed(2)}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Package Description (optional)
                  </label>
                  <textarea
                    name="packageDescription"
                    value={formData.packageDescription}
                    onChange={handleChange}
                    placeholder="E.g., Online order - books, fragile items, etc."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    rows="3"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Information */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h2 className="text-2xl font-bold mb-6">Delivery Information</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Dorm Building *
                  </label>
                  <input
                    type="text"
                    name="dormBuilding"
                    value={formData.dormBuilding}
                    onChange={handleChange}
                    placeholder="E.g., Building A, North Hall"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Room Number *
                  </label>
                  <input
                    type="text"
                    name="roomNumber"
                    value={formData.roomNumber}
                    onChange={handleChange}
                    placeholder="E.g., 304"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 mt-4">
                  Special Instructions (optional)
                </label>
                <textarea
                  name="specialInstructions"
                  value={formData.specialInstructions}
                  onChange={handleChange}
                  placeholder="E.g., Leave at door, knock loudly, etc."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  rows="3"
                />
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Your phone number"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h2 className="text-2xl font-bold mb-6">Payment Method</h2>

              <div className="space-y-3">
                {[
                  { value: 'card', label: 'Credit/Debit Card' },
                  { value: 'ewallet', label: 'E-Wallet (Prompt Pay, etc.)' },
                  { value: 'bank', label: 'Bank Transfer' }
                ].map(method => (
                  <label key={method.value} className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.value}
                      checked={formData.paymentMethod === method.value}
                      onChange={handleChange}
                      className="mr-3"
                    />
                    <span className="font-medium">{method.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Summary and Submit */}
            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-8 rounded-lg border border-gray-200">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-gray-600 mb-2">Delivery Fee:</p>
                  <p className="text-3xl font-bold text-primary">
                    ${pricing[formData.packageSize].toFixed(2)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-2">Estimated Delivery:</p>
                  <p className="text-lg font-bold">Within 2 hours</p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-indigo-700 text-white font-bold py-4 rounded-lg transition text-lg"
              >
                Confirm Order & Pay
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  )
}
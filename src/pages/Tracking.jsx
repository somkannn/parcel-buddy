import { useState } from 'react'
import { Search, MapPin, Clock, CheckCircle } from 'lucide-react'

export default function Tracking() {
  const [trackingId, setTrackingId] = useState('')
  const [trackingResult, setTrackingResult] = useState(null)

  // Mock tracking data
  const mockTrackingData = {
    'PB001': {
      id: 'PB001',
      status: 'delivered',
      fromLocation: 'Cafeteria',
      toLocation: 'Building A, Room 304',
      orderDate: 'Dec 28, 2024',
      deliveryDate: 'Dec 28, 2024',
      time: '14:35',
      timeline: [
        { status: 'Order Placed', time: '12:30', icon: '📋' },
        { status: 'Package Picked Up', time: '12:45', icon: '📦' },
        { status: 'On The Way', time: '13:10', icon: '🚴' },
        { status: 'Delivered', time: '14:35', icon: '✅' }
      ]
    },
    'PB002': {
      id: 'PB002',
      status: 'on_way',
      fromLocation: 'Postal Office',
      toLocation: 'Building B, Room 201',
      orderDate: 'Dec 28, 2024',
      deliveryDate: 'Dec 28, 2024',
      time: '15:45 (est)',
      timeline: [
        { status: 'Order Placed', time: '14:00', icon: '📋', completed: true },
        { status: 'Package Picked Up', time: '14:20', icon: '📦', completed: true },
        { status: 'On The Way', time: '14:40', icon: '🚴', completed: true },
        { status: 'Arriving Soon', time: '15:45', icon: '⏱️', completed: false }
      ]
    },
    'PB003': {
      id: 'PB003',
      status: 'pending',
      fromLocation: 'Main Gate',
      toLocation: 'North Hall, Room 512',
      orderDate: 'Dec 28, 2024',
      deliveryDate: 'Dec 28, 2024',
      time: '16:30 (est)',
      timeline: [
        { status: 'Order Placed', time: '15:00', icon: '📋', completed: true },
        { status: 'Package Picked Up', time: 'Soon', icon: '📦', completed: false },
        { status: 'On The Way', time: 'Soon', icon: '🚴', completed: false },
        { status: 'Delivered', time: '16:30', icon: '✅', completed: false }
      ]
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const result = mockTrackingData[trackingId.toUpperCase()]
    if (result) {
      setTrackingResult(result)
    } else {
      setTrackingResult(null)
      alert('Tracking ID not found. Try: PB001, PB002, or PB003')
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'delivered':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'on_way':
        return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-300'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch(status) {
      case 'delivered':
        return 'Delivered'
      case 'on_way':
        return 'On The Way'
      case 'pending':
        return 'Pending Pickup'
      default:
        return 'Unknown'
    }
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Track Your Package</h1>
          <p className="text-xl text-gray-600">Enter your tracking ID to see real-time delivery status.</p>
        </div>
      </section>

      {/* Search Section */}
      <section className="max-w-3xl mx-auto px-4 py-12">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="Enter tracking ID (e.g., PB001)"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
            />
          </div>
          <button
            type="submit"
            className="bg-primary hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-bold transition"
          >
            Track
          </button>
        </form>
      </section>

      {/* Tracking Result */}
      {trackingResult && (
        <section className="max-w-3xl mx-auto px-4 pb-20">
          {/* Status Card */}
          <div className={`rounded-lg p-8 mb-8 border ${getStatusColor(trackingResult.status)}`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-3xl font-bold">Tracking ID: {trackingResult.id}</h2>
              <span className="text-sm font-bold px-4 py-2 bg-white rounded-lg">
                {getStatusText(trackingResult.status)}
              </span>
            </div>
            <p className="text-lg opacity-90">
              Last updated: {trackingResult.time}
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="font-bold text-gray-500 text-sm uppercase mb-3">From</h3>
              <div className="flex items-center gap-3">
                <MapPin className="text-primary" size={24} />
                <p className="text-xl font-semibold">{trackingResult.fromLocation}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="font-bold text-gray-500 text-sm uppercase mb-3">To</h3>
              <div className="flex items-center gap-3">
                <MapPin className="text-secondary" size={24} />
                <p className="text-xl font-semibold">{trackingResult.toLocation}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="font-bold text-gray-500 text-sm uppercase mb-3">Order Date</h3>
              <p className="text-xl font-semibold">{trackingResult.orderDate}</p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="font-bold text-gray-500 text-sm uppercase mb-3">Delivery Time</h3>
              <p className="text-xl font-semibold">{trackingResult.deliveryDate} {trackingResult.time}</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <h3 className="text-2xl font-bold mb-8">Delivery Timeline</h3>
            <div className="space-y-6">
              {trackingResult.timeline.map((event, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className={`text-3xl mb-2 ${event.completed ? 'opacity-100' : 'opacity-50'}`}>
                      {event.icon}
                    </div>
                    {index < trackingResult.timeline.length - 1 && (
                      <div className={`w-1 h-16 mb-2 ${event.completed ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                    )}
                  </div>
                  <div className={`pt-1 ${event.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                    <p className="font-bold text-lg">{event.status}</p>
                    <p className="text-sm">{event.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Example Tracking IDs */}
      {!trackingResult && (
        <section className="max-w-3xl mx-auto px-4 pb-20">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
            <h3 className="font-bold text-lg mb-4">Try these tracking IDs:</h3>
            <div className="space-y-2">
              <p className="text-gray-700"><span className="font-mono bg-blue-100 px-2 py-1 rounded">PB001</span> - Delivered ✅</p>
              <p className="text-gray-700"><span className="font-mono bg-blue-100 px-2 py-1 rounded">PB002</span> - On The Way 🚴</p>
              <p className="text-gray-700"><span className="font-mono bg-blue-100 px-2 py-1 rounded">PB003</span> - Pending Pickup 📦</p>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
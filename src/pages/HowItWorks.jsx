import { CheckCircle } from 'lucide-react'

export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Tell Us Your Package Location',
      description: 'Let us know where your package is waiting at the cafeteria or package room.'
    },
    {
      number: '2',
      title: 'Confirm Your Dorm & Room',
      description: 'Select your building and room number for delivery. We know all campus locations.'
    },
    {
      number: '3',
      title: 'Pay Securely Online',
      description: 'Choose your payment method - credit card, e-wallet, or bank transfer.'
    },
    {
      number: '4',
      title: 'We Pick It Up',
      description: 'Our delivery team goes to the package location and picks up your parcel.'
    },
    {
      number: '5',
      title: 'Real-Time Tracking',
      description: 'Follow your package in real-time. Get notifications when it\'s on the way.'
    },
    {
      number: '6',
      title: 'Package at Your Door',
      description: 'Your package arrives at your dorm room. Enjoy your delivery!'
    }
  ]

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">How It Works</h1>
          <p className="text-xl text-gray-600">Simple, fast, and reliable. Here's how we get your package to you.</p>
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-8">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center font-bold text-2xl mb-4 flex-shrink-0">
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-1 h-24 bg-primary/30 mt-4"></div>
                )}
              </div>
              <div className="pt-2 pb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-lg">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-20">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-2">How much does delivery cost?</h3>
              <p className="text-gray-600">Delivery costs start at $1 and vary based on package size and distance. You'll see the final price before confirming your order.</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-2">What areas do you deliver to?</h3>
              <p className="text-gray-600">We deliver to all on-campus dorms. If your dorm isn't listed, please contact our support team.</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-2">Can I track my package?</h3>
              <p className="text-gray-600">Yes! You'll receive real-time tracking updates via SMS and app notifications so you always know where your package is.</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-2">What if my package is damaged?</h3>
              <p className="text-gray-600">We handle packages carefully. If there's an issue, contact our support team within 24 hours with photos for a full refund or replacement.</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-2">Do you accept large packages?</h3>
              <p className="text-gray-600">We accept packages up to 30kg and dimensions of 60x40x40cm. Larger items may require special arrangement.</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-2">Can I schedule a delivery time?</h3>
              <p className="text-gray-600">Currently we offer 2-hour windows. Express delivery within 30 minutes is coming soon!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
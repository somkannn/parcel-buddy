import { Heart, Users, Target, Zap } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: <Zap size={40} className="text-secondary" />,
      title: 'Speed',
      description: 'We believe your time is valuable. Delivered in 2 hours or less.'
    },
    {
      icon: <Heart size={40} className="text-secondary" />,
      title: 'Reliability',
      description: 'You can count on us. Safe handling and accurate tracking every time.'
    },
    {
      icon: <Target size={40} className="text-secondary" />,
      title: 'Student-Focused',
      description: 'Built by students, for students. We understand what you need.'
    },
    {
      icon: <Users size={40} className="text-secondary" />,
      title: 'Community',
      description: 'Part of your campus community. Supporting local delivery partners.'
    }
  ]

  const team = [
    { name: 'Kanniphadee (ส้ม)', role: 'Founder & CEO', emoji: '👨‍💼' },
    { name: 'Co-founder', role: 'Coming Soon', emoji: '👩‍💼' },
    { name: 'Delivery Team', role: 'Campus Heroes', emoji: '🚴' }
  ]

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <h1 className="text-5xl font-bold mb-6">About ParcelBuddy</h1>
          <p className="text-xl opacity-90">Solving the campus delivery problem, one package at a time.</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <div className="bg-white rounded-lg p-12 border border-gray-200">
          <h2 className="text-4xl font-bold mb-8">Our Story</h2>
          <div className="space-y-6 text-lg text-gray-700">
            <p>
              ParcelBuddy was born from frustration. Like many university students, our founder kept getting packages delivered to the cafeteria or main gate—anywhere except the actual dorm room.
            </p>
            <p>
              The constant trips to collect parcels were eating into study time, workout time, and rest time. We thought: "There has to be a better way."
            </p>
            <p>
              So we built ParcelBuddy—a fast, affordable, and reliable delivery service designed specifically for students. Now, instead of leaving your room to collect packages, your packages come to you.
            </p>
            <p>
              What started as a solution to one person's problem has become a service that's helping hundreds of students save time and stress.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Our Core Values</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-8 rounded-lg border border-gray-200 hover:shadow-lg transition">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Meet the Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-lg p-8 border border-gray-200 text-center hover:shadow-lg transition">
              <div className="text-6xl mb-4">{member.emoji}</div>
              <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
          <p className="text-xl text-gray-700 mb-8">
            Questions, feedback, or want to partner with us? We'd love to hear from you.
          </p>
          <div className="space-y-4">
            <p className="text-lg">
              📧 <a href="mailto:hello@parcelbuddy.com" className="text-primary font-bold hover:underline">hello@parcelbuddy.com</a>
            </p>
            <p className="text-lg">
              📱 +1 (555) 123-4567
            </p>
            <p className="text-lg">
              📍 Campus Office - Building A, Room 101
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Our Impact</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <p className="text-gray-600">Packages Delivered</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">200+</div>
              <p className="text-gray-600">Happy Students</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">4.9★</div>
              <p className="text-gray-600">Average Rating</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">100h</div>
              <p className="text-gray-600">Time Saved</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary to-secondary py-20">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Try ParcelBuddy?</h2>
          <p className="text-xl mb-8 opacity-90">Join hundreds of students who are saving time with faster delivery.</p>
          <button className="bg-white text-primary hover:bg-slate-100 px-8 py-4 rounded-lg font-bold text-lg transition">
            Order Now
          </button>
        </div>
      </section>
    </div>
  )
}
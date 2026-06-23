import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { allServices, formatPrice } from '../data/services'
import { stylists } from '../data/stylists'
import { images } from '../data/images'
import SectionHeading from './SectionHeading'
import AnimateIn from './AnimateIn'

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '1:00 PM',
  '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM',
  '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM',
  '5:30 PM', '6:00 PM',
]

function getMinDate() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
}

export default function Booking() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    service: '',
    stylist: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
  })

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }))

  const selectedService = allServices.find((s) => s.id === form.service)

  const canProceedStep1 = form.service && form.date && form.time
  const canProceedStep2 = form.name && form.email && form.phone

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="booking" className="py-24">
        <div className="max-w-lg mx-auto px-6 text-center">
          <div className="glass-card rounded-3xl p-12">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-rose-300 to-peach-400 flex items-center justify-center">
              <span className="text-2xl text-white">✓</span>
            </div>
            <h2 className="font-display text-3xl font-semibold text-stone-800 mb-3">
              Appointment Requested
            </h2>
            <p className="text-stone-500 mb-6">
              Thank you, {form.name}! We've received your booking request for{' '}
              <strong className="text-rose-400">{selectedService?.name}</strong> on{' '}
              {new Date(form.date + 'T12:00:00').toLocaleDateString('en-US', {
                weekday: 'long', month: 'long', day: 'numeric',
              })}{' '}
              at {form.time}. We'll confirm via WhatsApp or email within 2 hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false)
                setStep(1)
                setForm({ service: '', stylist: '', date: '', time: '', name: '', email: '', phone: '', notes: '' })
              }}
              className="text-sm text-rose-400 font-medium hover:text-rose-500"
            >
              Book another appointment
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="py-24 relative">
      <div className="glow-orb w-96 h-96 bg-rose-200/20 right-0 top-0" />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <AnimateIn>
          <SectionHeading
            label="Reserve Your Ritual"
            title="Book an Appointment"
            subtitle="No account needed — just choose your service, pick a time, and leave your contact details."
          />
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="relative rounded-2xl overflow-hidden mb-8 h-36">
            <img
              src={images.salon.interior}
              alt="Kia-n-Bir salon interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent" />
          </div>
        </AnimateIn>

        <div className="flex items-center justify-center gap-2 mb-10">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  step >= s
                    ? 'bg-gradient-to-r from-rose-300 to-peach-400 text-white'
                    : 'glass-card text-stone-400'
                }`}
              >
                {s}
              </div>
              <span className={`text-sm hidden sm:inline ${step >= s ? 'text-stone-700' : 'text-stone-400'}`}>
                {s === 1 ? 'Service & Time' : 'Your Details'}
              </span>
              {s < 2 && <div className="w-12 h-px bg-rose-200 mx-2" />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8">
          <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Select Service *
                </label>
                <select
                  value={form.service}
                  onChange={(e) => update('service', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/60 border border-rose-100 text-stone-700 focus:outline-none focus:ring-2 focus:ring-rose-200"
                  required
                >
                  <option value="">Choose a service...</option>
                  {allServices.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — {formatPrice(s.price)} ({s.duration})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Preferred Therapist (optional)
                </label>
                <select
                  value={form.stylist}
                  onChange={(e) => update('stylist', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/60 border border-rose-100 text-stone-700 focus:outline-none focus:ring-2 focus:ring-rose-200"
                >
                  <option value="">No preference</option>
                  {stylists.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — {s.specialty}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    min={getMinDate()}
                    onChange={(e) => update('date', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-rose-100 text-stone-700 focus:outline-none focus:ring-2 focus:ring-rose-200"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    Time *
                  </label>
                  <select
                    value={form.time}
                    onChange={(e) => update('time', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-rose-100 text-stone-700 focus:outline-none focus:ring-2 focus:ring-rose-200"
                    required
                  >
                    <option value="">Select time...</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {selectedService && (
                <div className="bg-rose-50/50 rounded-xl p-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-stone-800">{selectedService.name}</p>
                    <p className="text-sm text-stone-500">{selectedService.duration}</p>
                  </div>
                  <p className="font-display text-xl font-semibold text-rose-400">
                    {formatPrice(selectedService.price)}
                  </p>
                </div>
              )}

              <button
                type="button"
                disabled={!canProceedStep1}
                onClick={() => setStep(2)}
                className="w-full py-4 rounded-full bg-gradient-to-r from-rose-300 to-peach-400 text-white font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-rose-200/30 transition-all"
              >
                Continue to Details →
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-rose-100 text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-rose-100 text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="you@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/60 border border-rose-100 text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Special Requests (optional)
                </label>
                <textarea
                  value={form.notes}
                  onChange={(e) => update('notes', e.target.value)}
                  placeholder="Allergies, skin concerns, or preferences..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-white/60 border border-rose-100 text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-rose-200 resize-none"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-4 rounded-full glass-card text-stone-600 font-medium hover:bg-white/80 transition-all"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={!canProceedStep2}
                  className="flex-1 py-4 rounded-full bg-gradient-to-r from-rose-300 to-peach-400 text-white font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-rose-200/30 transition-all"
                >
                  Confirm Booking
                </button>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  )
}

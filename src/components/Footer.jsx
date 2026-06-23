import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="border-t border-rose-100/60 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <span className="block mb-4 group">
              <Logo size="sm" />
            </span>
            <p className="text-sm text-stone-500 leading-relaxed">
              India's premier Korean wellness, beauty & cosmetic salon.
              Authentic K-Beauty rituals crafted for Indian skin in an atmosphere of serene luxury.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-stone-800 mb-4">Hours</h4>
            <div className="text-sm text-stone-500 space-y-2">
              <p>Mon – Sat: 10:00 AM – 8:00 PM</p>
              <p>Sunday: 11:00 AM – 6:00 PM</p>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-stone-800 mb-4">Visit Us</h4>
            <div className="text-sm text-stone-500 space-y-2">
              <p>42, Khan Market, First Floor</p>
              <p>New Delhi, Delhi 110003</p>
              <p className="text-rose-400">+91 98765 43210</p>
              <p className="text-rose-400">hello@kianbir.in</p>
            </div>
          </div>
        </div>

        <div className="border-t border-rose-100/40 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-stone-400">
            © 2026 Kia-n-Bir. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Instagram', 'WhatsApp', 'Pinterest'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-stone-400 hover:text-rose-400 transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

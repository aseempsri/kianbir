import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Logo, { LogoFrame } from './Logo'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#products', label: 'K-Beauty' },
  { href: '#team', label: 'Our Team' },
  { href: '#testimonials', label: 'Results' },
  { href: '#booking', label: 'Book Now' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-strong shadow-sm py-3' : 'bg-transparent py-2 md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className={`group shrink-0 min-w-0 transition-opacity duration-300 ${
            scrolled ? 'block' : 'hidden md:block'
          }`}
        >
          <span className="md:hidden">
            <Logo size="sm" />
          </span>
          <LogoFrame className="hidden md:block" padding="px-6 py-2.5">
            <Logo size={scrolled ? 'sm' : 'md'} />
          </LogoFrame>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-600 hover:text-rose-400 transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-400 transition-all group-hover:w-full" />
            </a>
          ))}
          <motion.a
            href="#booking"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-300 to-peach-400 text-white text-sm font-medium shadow-md shadow-rose-200/30"
          >
            Book Appointment
          </motion.a>
        </div>
      </div>
    </motion.nav>
  )
}

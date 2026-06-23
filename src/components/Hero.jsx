import { motion } from 'framer-motion'
import { images } from '../data/images'
import HeroAmbient from './HeroAmbient'
import AnimateIn from './AnimateIn'

export default function Hero() {
  return (
    <section className="relative min-h-screen dewy-gradient overflow-hidden flex items-center">
      <HeroAmbient />

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <AnimateIn>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
            <span className="text-xs font-medium tracking-wider uppercase text-rose-500">
              India's Premium K-Beauty Salon
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl font-semibold leading-[1.1] text-stone-800 mb-6"
          >
            Where Korean
            <br />
            <span className="text-gradient italic">Beauty</span>
            <br />
            Meets Indian Grace
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-lg text-stone-500 leading-relaxed max-w-lg mb-8"
          >
            Experience authentic K-Beauty rituals with premium Korean products —
            Sulwhasoo, Laneige, COSRX & more — crafted for Indian skin by
            Seoul-certified therapists in the heart of Delhi.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#booking"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-400 to-peach-400 text-white font-medium hover:shadow-xl hover:shadow-rose-200/40 transition-all hover:-translate-y-0.5"
            >
              Book Your Ritual
            </a>
            <a
              href="#services"
              className="px-8 py-4 rounded-full glass-card text-stone-700 font-medium hover:bg-white/80 transition-all"
            >
              Explore Services
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex gap-8 mt-12 pt-8 border-t border-rose-200/40"
          >
            {[
              { value: '12+', label: 'K-Beauty Brands' },
              { value: '4.9★', label: 'Client Rating' },
              { value: '3K+', label: 'Happy Clients' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="font-display text-2xl font-semibold text-stone-800">
                  {stat.value}
                </div>
                <div className="text-sm text-stone-500">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </AnimateIn>

        <AnimateIn delay={0.2} direction="right" className="relative hidden lg:block">
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-card rounded-3xl p-3"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="aspect-[4/5] rounded-2xl relative overflow-hidden">
              <img
                src={images.hero.main}
                alt="Indian woman with radiant glass skin in traditional attire at Kia-n-Bir"
                className="absolute inset-0 w-full h-full object-cover object-[center_30%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/30 via-transparent to-peach-100/20" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-display text-2xl text-white italic drop-shadow">
                  Glass Skin Ritual
                </p>
                <p className="text-white/80 mt-1 text-sm">7-step Korean facial</p>
              </div>
              <div className="absolute top-4 right-4 glass rounded-xl px-3 py-2">
                <span className="text-xs font-medium text-rose-500">★ Featured</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-4 -right-4 glass-card rounded-2xl p-4"
          >
            <p className="text-xs text-stone-500">Next available</p>
            <p className="text-sm font-medium text-rose-500">Today, 2:30 PM</p>
          </motion.div>
        </AnimateIn>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { images } from '../data/images'
import HeroAmbient from './HeroAmbient'
import AnimateIn from './AnimateIn'
import Logo from './Logo'

function HeroBrandLockup({ className = '' }) {
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col items-center ${className}`}
    >
      <div className="relative">
        <div
          className="absolute -inset-2 bg-gradient-to-r from-rose-300/30 via-peach-200/25 to-rose-200/30 rounded-3xl blur-xl"
          aria-hidden="true"
        />
        <div className="relative glass-card rounded-2xl px-10 py-4 shimmer-border shadow-lg shadow-rose-200/25">
          <Logo size="hero" className="mx-auto" />
        </div>
      </div>
      <p className="mt-3 text-[10px] tracking-[0.28em] uppercase text-rose-400/90 font-medium">
        Delhi · Khan Market
      </p>
    </motion.a>
  )
}

function HeroVisual({ compact = false }) {
  return (
    <div className="relative w-full overflow-hidden">
      {compact && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-rose-300/35 via-peach-200/25 to-rose-100/20 rounded-[2rem] blur-2xl -z-10 scale-95"
          aria-hidden="true"
        />
      )}

      <motion.div
        animate={{ y: [0, compact ? -8 : -12, 0] }}
        transition={{ duration: compact ? 5 : 6, repeat: Infinity, ease: 'easeInOut' }}
        className={`glass-card rounded-3xl ${compact ? 'p-2 shimmer-border' : 'p-3'}`}
        style={compact ? undefined : { transformStyle: 'preserve-3d' }}
      >
        <div
          className={`rounded-2xl relative overflow-hidden ${
            compact ? 'aspect-[5/6] max-h-[min(52vh,420px)]' : 'aspect-[4/5]'
          }`}
        >
          <img
            src={images.hero.main}
            alt="Indian woman with radiant glass skin in traditional attire at Kia-n-Bir"
            className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rose-900/55 via-rose-900/10 to-peach-100/15" />
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
            <p className="font-display text-xl sm:text-2xl text-white italic drop-shadow">
              Glass Skin Ritual
            </p>
            <p className="text-white/85 mt-0.5 text-xs sm:text-sm">7-step Korean facial</p>
          </div>
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 glass rounded-xl px-3 py-1.5 sm:py-2">
            <span className="text-xs font-medium text-rose-500">★ Featured</span>
          </div>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 glass-card rounded-2xl p-3 sm:p-4 shadow-lg shadow-rose-200/20"
          >
            <p className="text-[10px] sm:text-xs text-stone-500">Next available</p>
            <p className="text-xs sm:text-sm font-medium text-rose-500">Today, 2:30 PM</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] lg:min-h-screen dewy-gradient overflow-hidden flex items-start lg:items-center">
      <HeroAmbient />

      <div className="max-w-7xl mx-auto w-full px-5 sm:px-6 pt-8 sm:pt-10 lg:pt-32 pb-14 lg:pb-20 flex flex-col lg:grid lg:grid-cols-2 gap-4 lg:gap-12 lg:items-center relative z-10">
        <AnimateIn delay={0.05} className="lg:hidden w-full order-1">
          <HeroBrandLockup className="mb-4" />
          <HeroVisual compact />
        </AnimateIn>

        <AnimateIn className="order-2 lg:order-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass-card rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-6 mx-auto lg:mx-0"
          >
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
            <span className="text-[10px] sm:text-xs font-medium tracking-wider uppercase text-rose-500">
              India's Premium K-Beauty Salon
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-[2.35rem] leading-[1.08] sm:text-5xl md:text-7xl font-semibold text-stone-800 mb-4 sm:mb-6"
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
            className="text-[0.95rem] sm:text-lg text-stone-500 leading-relaxed max-w-lg mb-6 sm:mb-8 mx-auto lg:mx-0"
          >
            <span className="lg:hidden">
              Seoul-certified K-Beauty rituals with Sulwhasoo, Laneige & COSRX —
              crafted for Indian skin in Delhi.
            </span>
            <span className="hidden lg:inline">
              Experience authentic K-Beauty rituals with premium Korean products —
              Sulwhasoo, Laneige, COSRX & more — crafted for Indian skin by
              Seoul-certified therapists in the heart of Delhi.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="flex flex-row flex-nowrap gap-2 sm:flex-wrap sm:gap-4 justify-center lg:justify-start"
          >
            <a
              href="#booking"
              className="flex-1 text-center px-3 py-3 text-sm rounded-full bg-gradient-to-r from-rose-400 to-peach-400 text-white font-medium hover:shadow-xl hover:shadow-rose-200/40 transition-all hover:-translate-y-0.5 sm:flex-none sm:px-8 sm:py-4 sm:text-base"
            >
              Book Your Ritual
            </a>
            <a
              href="#services"
              className="flex-1 text-center px-3 py-3 text-sm rounded-full glass-card text-stone-700 font-medium hover:bg-white/80 transition-all sm:flex-none sm:px-8 sm:py-4 sm:text-base"
            >
              Explore Services
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 sm:mt-8"
          >
            <div className="grid grid-cols-3 gap-1 p-3.5 glass-card rounded-2xl lg:hidden">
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
                  className="text-center"
                >
                  <div className="font-display text-lg font-semibold text-stone-800">
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-stone-500 leading-tight">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="hidden lg:flex gap-8 mt-12 pt-8 border-t border-rose-200/40">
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
            </div>
          </motion.div>
        </AnimateIn>

        <AnimateIn delay={0.2} direction="right" className="relative hidden lg:block order-3">
          <HeroVisual />
        </AnimateIn>
      </div>
    </section>
  )
}

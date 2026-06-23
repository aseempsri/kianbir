import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { serviceCategories, formatPrice } from '../data/services'
import { serviceImages, categoryImages } from '../data/images'
import SectionHeading from './SectionHeading'
import AnimateIn, { StaggerChildren, StaggerItem } from './AnimateIn'
import TiltCard from './TiltCard'

const categoryImagePosition = {
  facial: 'object-center',
  wellness: 'object-center',
  cosmetic: 'object-center',
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState(serviceCategories[0].id)

  const current = serviceCategories.find((c) => c.id === activeCategory)

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-72 h-72 bg-peach-200/30 -right-20 top-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimateIn>
          <SectionHeading
            label="Our Services"
            title="Premium Rituals"
            subtitle="Curated treatments blending authentic Korean techniques with care tailored for Indian skin."
          />
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="relative rounded-3xl overflow-hidden mb-12 h-48 md:h-64">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0"
              >
                <picture>
                  <source
                    media="(min-width: 768px)"
                    srcSet={categoryImages[activeCategory].desktop}
                  />
                  <img
                    src={categoryImages[activeCategory].mobile}
                    alt={current.name}
                    className={`absolute inset-0 w-full h-full object-cover ${categoryImagePosition[activeCategory]}`}
                  />
                </picture>
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-rose-900/50 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-white/80 text-sm">{current.icon} {current.name}</p>
              <p className="text-white font-display text-2xl">{current.description}</p>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {serviceCategories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-rose-300 to-peach-400 text-white shadow-lg shadow-rose-200/30'
                    : 'glass-card text-stone-600 hover:bg-white/80'
                }`}
              >
                <span className="mr-2">{cat.icon}</span>
                {cat.name}
              </motion.button>
            ))}
          </div>
        </AnimateIn>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <StaggerChildren className="grid md:grid-cols-2 gap-6" stagger={0.08}>
              {current.services.map((service) => (
                <StaggerItem key={service.id}>
                  <TiltCard className="h-full">
                    <div className="glass-card rounded-2xl overflow-hidden h-full group hover:shadow-lg hover:shadow-rose-100/30 transition-shadow">
                      <div className="h-40 overflow-hidden relative">
                        <img
                          src={serviceImages[service.id]}
                          alt={service.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />
                      </div>
                      <div className="p-6 -mt-4 relative">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-display text-xl font-semibold text-stone-800 group-hover:text-rose-500 transition-colors">
                            {service.name}
                          </h3>
                          <span className="text-lg font-semibold text-rose-400">
                            {formatPrice(service.price)}
                          </span>
                        </div>
                        <p className="text-stone-500 text-sm leading-relaxed mb-4">
                          {service.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-stone-400 tracking-wide uppercase">
                            {service.duration}
                          </span>
                          <a
                            href="#booking"
                            className="text-sm font-medium text-rose-400 hover:text-rose-500 transition-colors"
                          >
                            Book this →
                          </a>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { testimonials, beforeAfterGallery } from '../data/testimonials'
import SectionHeading from './SectionHeading'
import AnimateIn, { StaggerChildren, StaggerItem } from './AnimateIn'

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          className={i < rating ? 'text-rose-400' : 'text-stone-300'}
        >
          ★
        </motion.span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [activeGallery, setActiveGallery] = useState(0)
  const [sliderPos, setSliderPos] = useState(50)

  const gallery = beforeAfterGallery[activeGallery]

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-transparent via-peach-50/40 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <AnimateIn>
          <SectionHeading
            label="Client Love"
            title="Testimonials & Results"
            subtitle="Real transformations from our K-Beauty rituals — see why clients across India keep coming back."
          />
        </AnimateIn>

        <div className="grid lg:grid-cols-2 gap-12">
          <StaggerChildren className="space-y-4" stagger={0.1}>
            {testimonials.map((t) => (
              <StaggerItem key={t.id}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="glass-card rounded-2xl p-6 flex gap-4"
                >
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover shrink-0 ring-2 ring-rose-100"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-medium text-stone-800">{t.name}</p>
                        <p className="text-xs text-rose-400">{t.service}</p>
                      </div>
                      <StarRating rating={t.rating} />
                    </div>
                    <p className="text-stone-600 text-sm leading-relaxed italic">
                      "{t.text}"
                    </p>
                    <p className="text-xs text-stone-400 mt-3">{t.date}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerChildren>

          <AnimateIn direction="right" delay={0.2} className="hidden md:block">
            <h3 className="font-display text-2xl font-semibold text-stone-800 mb-6">
              Before & After Gallery
            </h3>

            <div className="flex flex-wrap gap-2 mb-6">
              {beforeAfterGallery.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => { setActiveGallery(i); setSliderPos(50) }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    activeGallery === i
                      ? 'bg-rose-300 text-white'
                      : 'glass-card text-stone-600 hover:bg-white/80'
                  }`}
                >
                  {item.title}
                </motion.button>
              ))}
            </div>

            <div className="glass-card rounded-2xl p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGallery}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-ew-resize select-none bg-stone-200">
                    <img
                      src={gallery.image}
                      alt={`Before: ${gallery.beforeLabel}`}
                      className={`absolute inset-0 w-full h-full object-cover object-[center_25%] ${gallery.beforeClass}`}
                    />
                    <div className="absolute bottom-4 left-4 z-10">
                      <span className="text-xs font-medium text-white bg-black/40 backdrop-blur px-3 py-1 rounded-full">
                        Before — {gallery.beforeLabel}
                      </span>
                    </div>

                    <div
                      className="absolute inset-0"
                      style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
                    >
                      <img
                        src={gallery.image}
                        alt={`After: ${gallery.afterLabel}`}
                        className={`absolute inset-0 w-full h-full object-cover object-[center_25%] ${gallery.afterClass}`}
                      />
                      <div className="absolute bottom-4 right-4">
                        <span className="text-xs font-medium text-white bg-rose-500/70 backdrop-blur px-3 py-1 rounded-full">
                          After — {gallery.afterLabel}
                        </span>
                      </div>
                    </div>

                    <div
                      className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
                      style={{ left: `${sliderPos}%` }}
                    >
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center">
                        <span className="text-rose-400 text-sm">⟷</span>
                      </div>
                    </div>

                    <input
                      type="range"
                      min="10"
                      max="90"
                      value={sliderPos}
                      onChange={(e) => setSliderPos(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                      aria-label="Before and after comparison slider"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex justify-between items-center">
                <div>
                  <p className="font-medium text-stone-800 text-sm">{gallery.title}</p>
                  <p className="text-xs text-stone-500">{gallery.treatment}</p>
                </div>
                <span className="text-xs text-rose-400 font-medium">{gallery.duration}</span>
              </div>
            </div>

            <p className="text-xs text-stone-400 mt-3 text-center">
              Drag the slider to compare results
            </p>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}

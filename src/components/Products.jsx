import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { productBrands } from '../data/products'
import { productImages, images } from '../data/images'
import SectionHeading from './SectionHeading'
import AnimateIn from './AnimateIn'
import TiltCard from './TiltCard'

export default function Products() {
  const [activeBrand, setActiveBrand] = useState(productBrands[0].id)

  const brand = productBrands.find((b) => b.id === activeBrand)

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-transparent via-rose-50/50 to-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <AnimateIn>
          <SectionHeading
            label="K-Beauty Collection"
            title="Authentic Korean Products"
            subtitle="Premium Korean brands imported directly — the same formulas trusted in Seoul's top salons, now in India."
          />
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="relative rounded-3xl overflow-hidden mb-10 h-40 md:h-44 hidden md:block">
            <img
              src={images.products.shelf}
              alt="Premium K-Beauty skincare products"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-cream/60 via-transparent to-rose-50/20" />
          </div>
        </AnimateIn>

        <div className="grid lg:grid-cols-12 gap-8">
          <AnimateIn direction="left" className="lg:col-span-4 space-y-3">
            {productBrands.map((b) => (
              <motion.button
                key={b.id}
                onClick={() => setActiveBrand(b.id)}
                whileHover={{ x: 4 }}
                className={`w-full text-left p-5 rounded-2xl transition-all flex items-center gap-4 ${
                  activeBrand === b.id
                    ? 'glass-strong shadow-md'
                    : 'hover:bg-white/40'
                }`}
              >
                <img
                  src={productImages[b.id]}
                  alt={b.name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div>
                  <h3 className={`font-display text-xl font-semibold ${
                    activeBrand === b.id ? 'text-rose-500' : 'text-stone-700'
                  }`}>
                    {b.name}
                  </h3>
                  <p className="text-sm text-stone-500 mt-0.5">{b.tagline}</p>
                </div>
              </motion.button>
            ))}
          </AnimateIn>

          <AnimateIn direction="right" delay={0.15} className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBrand}
                initial={{ opacity: 0, rotateY: -8 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: 8 }}
                transition={{ duration: 0.5 }}
                style={{ perspective: 1000 }}
              >
                <TiltCard intensity={8}>
                  <div className={`glass-card rounded-3xl p-8 bg-gradient-to-br ${brand.heroColor}`}>
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="md:w-2/5">
                        <motion.div
                          animate={{ rotate: [0, 2, -2, 0] }}
                          transition={{ duration: 8, repeat: Infinity }}
                          className="aspect-square rounded-2xl overflow-hidden shadow-lg"
                        >
                          <img
                            src={productImages[brand.id]}
                            alt={`${brand.name} products`}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                      </div>

                      <div className="md:w-3/5">
                        <p className="text-stone-600 leading-relaxed mb-6">
                          {brand.description}
                        </p>

                        <h4 className="text-xs font-medium tracking-wider uppercase text-rose-400 mb-4">
                          Featured in Our Treatments
                        </h4>

                        <div className="space-y-3">
                          {brand.products.map((product, i) => (
                            <motion.div
                              key={product.name}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="bg-white/50 backdrop-blur rounded-xl p-4 flex items-center justify-between"
                            >
                              <div>
                                <p className="font-medium text-stone-800 text-sm">
                                  {product.name}
                                </p>
                                <p className="text-xs text-stone-500">{product.type}</p>
                              </div>
                              <span className="text-xs text-rose-400 font-medium whitespace-nowrap ml-4">
                                {product.benefit}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </AnimatePresence>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}

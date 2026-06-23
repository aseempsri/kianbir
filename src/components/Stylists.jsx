import { motion } from 'framer-motion'
import { stylists } from '../data/stylists'
import SectionHeading from './SectionHeading'
import AnimateIn, { StaggerChildren, StaggerItem } from './AnimateIn'
import TiltCard from './TiltCard'

export default function Stylists() {
  return (
    <section id="team" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-80 h-80 bg-rose-100/40 -left-20 bottom-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimateIn>
          <SectionHeading
            label="Meet Our Team"
            title="Seoul-Certified Experts"
            subtitle="Indian beauty professionals trained in Korea — bringing authentic K-Beauty expertise home."
          />
        </AnimateIn>

        <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.12}>
          {stylists.map((stylist) => (
            <StaggerItem key={stylist.id}>
              <TiltCard className="h-full">
                <div className="glass-card rounded-2xl overflow-hidden h-full group hover:shadow-lg hover:shadow-rose-100/30 transition-shadow">
                  <div className="h-64 sm:h-56 relative overflow-hidden">
                    <motion.img
                      src={stylist.image}
                      alt={stylist.name}
                      className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${stylist.imagePosition ?? ''}`}
                      whileHover={{ scale: 1.05 }}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t from-rose-900/40 via-transparent to-transparent`} />
                    <div className="absolute bottom-3 right-3 glass rounded-full px-3 py-1">
                      <span className="text-xs font-medium text-stone-600">
                        {stylist.experience}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-stone-800">
                      {stylist.name}
                    </h3>
                    <p className="text-sm text-rose-400 font-medium mt-1">
                      {stylist.role}
                    </p>
                    <p className="text-xs text-stone-500 mt-2 mb-3">
                      {stylist.specialty}
                    </p>
                    <p className="text-sm text-stone-500 leading-relaxed mb-4">
                      {stylist.bio}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {stylist.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="text-xs bg-rose-50 text-rose-400 px-2.5 py-1 rounded-full"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  )
}

import { useMemo } from 'react'
import { motion } from 'framer-motion'

function Sparkle({ style, delay, duration }) {
  return (
    <motion.span
      className="absolute rounded-full bg-rose-300/60"
      style={style}
      animate={{ opacity: [0.15, 0.7, 0.15], scale: [0.8, 1.2, 0.8] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

function Petal({ left, delay, duration, size }) {
  return (
    <motion.div
      className="absolute rounded-full bg-gradient-to-br from-rose-200/30 to-peach-200/20 blur-[1px]"
      style={{ left, width: size, height: size * 1.4 }}
      initial={{ y: '110vh', rotate: 0, opacity: 0 }}
      animate={{ y: '-10vh', rotate: 180, opacity: [0, 0.5, 0.5, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    />
  )
}

export default function HeroAmbient() {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 18 }, () => ({
        left: `${8 + Math.random() * 84}%`,
        top: `${10 + Math.random() * 80}%`,
        size: 2 + Math.random() * 2.5,
        delay: Math.random() * 4,
        duration: 2.5 + Math.random() * 3,
      })),
    []
  )

  const petals = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        left: `${12 + i * 16 + Math.random() * 10}%`,
        delay: i * 3 + Math.random() * 2,
        duration: 14 + Math.random() * 8,
        size: 6 + Math.random() * 8,
      })),
    []
  )

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Soft aurora wash */}
      <div className="hero-aurora absolute inset-0" />

      {/* Gentle light pools */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-rose-200/15 blur-[100px] -top-32 -right-32"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full bg-peach-200/12 blur-[90px] bottom-0 left-1/4"
        animate={{ x: [0, -25, 0], y: [0, -15, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Delicate sparkles */}
      {sparkles.map((s, i) => (
        <Sparkle
          key={i}
          style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
          delay={s.delay}
          duration={s.duration}
        />
      ))}

      {/* Slow drifting petals */}
      {petals.map((p, i) => (
        <Petal key={i} {...p} />
      ))}
    </div>
  )
}

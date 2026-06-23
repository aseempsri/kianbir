export const serviceCategories = [
  {
    id: 'facial',
    name: 'K-Beauty Facials',
    icon: '✨',
    description: 'Authentic Korean skincare rituals for radiant, glass-skin results — tailored for Indian skin.',
    services: [
      { id: 'glass-skin', name: 'Glass Skin Facial', duration: '75 min', price: 4999, description: 'Multi-step hydration ritual with essences, ampoules & sheet mask.' },
      { id: 'hanbang', name: 'Hanbang Heritage Facial', duration: '90 min', price: 6499, description: 'Traditional herbal ingredients inspired by Sulwhasoo & History of Whoo.' },
      { id: 'led-therapy', name: 'LED Glow Therapy', duration: '60 min', price: 3999, description: 'Light therapy paired with COSRX snail mucin & centella treatments.' },
      { id: 'oxygen', name: 'Oxygen Infusion Facial', duration: '60 min', price: 4499, description: 'Pressurized oxygen delivery for instant luminosity and plumpness.' },
    ],
  },
  {
    id: 'wellness',
    name: 'Wellness Rituals',
    icon: '🌸',
    description: 'Holistic body treatments blending Korean wellness with Ayurvedic relaxation.',
    services: [
      { id: 'jjimjilbang', name: 'Jjimjilbang Body Scrub', duration: '45 min', price: 2999, description: 'Korean-style exfoliation with milk & rice bran for silky smooth skin.' },
      { id: 'aromatherapy', name: 'Aromatherapy Massage', duration: '60 min', price: 3499, description: 'Custom-blended essential oils with gentle Korean massage techniques.' },
      { id: 'hot-stone', name: 'Volcanic Hot Stone', duration: '75 min', price: 4499, description: 'Heated stones with ginseng-infused body oil for deep relaxation.' },
      { id: 'scalp', name: 'Scalp Detox Ritual', duration: '45 min', price: 2499, description: 'Deep cleanse & massage with Korean scalp care products.' },
    ],
  },
  {
    id: 'cosmetic',
    name: 'Cosmetic Artistry',
    icon: '💄',
    description: 'Premium makeup and beauty enhancements with K-Beauty techniques for Indian brides.',
    services: [
      { id: 'k-makeup', name: 'K-Beauty Makeup', duration: '60 min', price: 2999, description: 'Soft, dewy Korean makeup look with premium Laneige & Hera products.' },
      { id: 'brow-lash', name: 'Brow & Lash Design', duration: '45 min', price: 1999, description: 'Precision shaping and tinting for naturally defined features.' },
      { id: 'bridal', name: 'Bridal Glow Package', duration: '120 min', price: 14999, description: 'Full bridal prep: facial, makeup & touch-up kit with K-Beauty products.' },
      { id: 'lip-blush', name: 'Lip Blush Tint', duration: '30 min', price: 1799, description: 'Semi-permanent lip tinting for a naturally flushed Korean lip look.' },
    ],
  },
]

export const allServices = serviceCategories.flatMap((cat) =>
  cat.services.map((s) => ({ ...s, category: cat.name }))
)

export function formatPrice(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

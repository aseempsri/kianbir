// All images are local, unique, and curated for an Indian K-Beauty salon.
// People-facing photos use Indian/South Asian models; product shots have no faces.

import { assetUrl } from '../utils/assetUrl'

export const images = {
  hero: {
    main: assetUrl('/images/hero/main.jpg'),
  },
  categories: {
    facial: {
      mobile: assetUrl('/images/categories/facial-mobile.jpg'),
      desktop: assetUrl('/images/categories/facial-desktop.jpg'),
    },
    wellness: {
      mobile: assetUrl('/images/categories/wellness-mobile.jpg'),
      desktop: assetUrl('/images/categories/wellness-desktop.jpg'),
    },
    cosmetic: {
      mobile: assetUrl('/images/categories/cosmetic-mobile.jpg'),
      desktop: assetUrl('/images/categories/cosmetic-desktop.jpg'),
    },
  },
  services: {
    'glass-skin': assetUrl('/images/services/glass-skin.jpg'),
    hanbang: assetUrl('/images/services/hanbang.jpg'),
    'led-therapy': assetUrl('/images/services/led-therapy.jpg'),
    oxygen: assetUrl('/images/services/oxygen.jpg'),
    jjimjilbang: assetUrl('/images/services/jjimjilbang.jpg'),
    aromatherapy: assetUrl('/images/services/aromatherapy.jpg'),
    'hot-stone': assetUrl('/images/services/hot-stone.jpg'),
    scalp: assetUrl('/images/services/scalp.jpg'),
    'k-makeup': assetUrl('/images/services/k-makeup.jpg'),
    'brow-lash': assetUrl('/images/services/brow-lash.jpg'),
    bridal: assetUrl('/images/services/bridal.jpg'),
    'lip-blush': assetUrl('/images/services/lip-blush.jpg'),
  },
  products: {
    sulwhasoo: assetUrl('/images/products/sulwhasoo.jpg'),
    laneige: assetUrl('/images/products/laneige.jpg'),
    cosrx: assetUrl('/images/products/cosrx.jpg'),
    hera: assetUrl('/images/products/hera.jpg'),
    shelf: assetUrl('/images/products/shelf.jpg'),
  },
  salon: {
    interior: assetUrl('/images/salon/interior.jpg'),
    treatment: assetUrl('/images/salon/treatment.jpg'),
  },
  team: {
    priya: assetUrl('/images/team/priya.jpg'),
    ananya: assetUrl('/images/team/ananya.jpg'),
    meera: assetUrl('/images/team/meera.jpg'),
    riya: assetUrl('/images/team/riya.jpg'),
  },
  clients: {
    aisha: assetUrl('/images/clients/aisha.jpg'),
    divya: assetUrl('/images/clients/divya.jpg'),
    neha: assetUrl('/images/clients/neha.jpg'),
    kavya: assetUrl('/images/clients/kavya.jpg'),
  },
  beforeAfter: {
    glassSkin: assetUrl('/images/before-after/glass-skin.jpg'),
    acne: assetUrl('/images/before-after/acne.jpg'),
    bridal: assetUrl('/images/before-after/bridal.jpg'),
    antiAging: assetUrl('/images/before-after/anti-aging.jpg'),
  },
}

export const serviceImages = images.services

export const productImages = {
  sulwhasoo: images.products.sulwhasoo,
  laneige: images.products.laneige,
  cosrx: images.products.cosrx,
  hera: images.products.hera,
}

export const categoryImages = images.categories

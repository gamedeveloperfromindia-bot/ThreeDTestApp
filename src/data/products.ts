/**
 * Catalogue for the showroom. `model` picks which procedural mesh the R3F
 * layer renders, so adding a product never requires touching the 3D code.
 */

export type ModelKind =
  | 'refrigerator'
  | 'smartphone'
  | 'washer'
  | 'microwave'
  | 'tv'
  | 'blender'
  | 'speaker'
  | 'ac'

export type SectionId = 'refrigerators' | 'smartphones' | 'kitchen' | 'more'

export type VariantGroup = {
  /** Shown above the chips, e.g. "Storage" or "Color". */
  label: string
  kind: 'chip' | 'swatch'
  options: { id: string; label: string; hex?: string }[]
}

export type Product = {
  id: string
  name: string
  /** Short label used in basket rows and order summaries. */
  shortName: string
  price: number
  rating: number
  reviews: number
  model: ModelKind
  section: SectionId
  /** Fallback 3D colour when no swatch is chosen. */
  baseColor: string
  features: string[]
  variants: VariantGroup[]
  /** Extra angles for the thumbnail rail — each renders the same model rotated. */
  thumbAngles: number[]
}

const storage = (...labels: string[]): VariantGroup => ({
  label: 'Storage',
  kind: 'chip',
  options: labels.map((l) => ({ id: l.toLowerCase(), label: l })),
})

const colors = (...opts: [string, string][]): VariantGroup => ({
  label: 'Color',
  kind: 'swatch',
  options: opts.map(([label, hex]) => ({ id: label.toLowerCase().replace(/\s+/g, '-'), label, hex })),
})

const PHONE_ANGLES = [0.26, 0, -0.5, 3.14]
const BOX_ANGLES = [0.45, 0, -0.55, 3.14]

export const PRODUCTS: Product[] = [
  /* ------------------------------------------------------- refrigerators */
  {
    id: 'fridge-samsung-550l',
    name: 'Samsung 550L Frost Free Double Door Refrigerator',
    shortName: 'Samsung 550L Frost Free Double Door Refrigerator',
    price: 899,
    rating: 4.6,
    reviews: 128,
    model: 'refrigerator',
    section: 'refrigerators',
    baseColor: '#c9ccd2',
    features: [
      'Spacious 550L Capacity',
      'Digital Inverter Compressor',
      'Twin Cooling Plus™',
      'Frost Free Technology',
      '1 Year Comprehensive Warranty',
    ],
    variants: [
      colors(['Stainless Steel', '#c9ccd2'], ['Graphite', '#33343a'], ['Champagne', '#e0cbaa']),
    ],
    thumbAngles: BOX_ANGLES,
  },
  {
    id: 'fridge-lg-495l',
    name: 'LG 495L Side-by-Side Refrigerator',
    shortName: 'LG 495L Side-by-Side Refrigerator',
    price: 1049,
    rating: 4.5,
    reviews: 86,
    model: 'refrigerator',
    section: 'refrigerators',
    baseColor: '#5b5e66',
    features: [
      '495L Side-by-Side Capacity',
      'Linear Inverter Compressor',
      'Door-in-Door Access',
      'Hygiene Fresh+ Filter',
      '10 Year Compressor Warranty',
    ],
    variants: [colors(['Matte Black', '#3a3c42'], ['Graphite', '#5b5e66'], ['Steel', '#c9ccd2'])],
    thumbAngles: BOX_ANGLES,
  },
  {
    id: 'fridge-bosch-380l',
    name: 'Bosch 380L Bottom Freezer Refrigerator',
    shortName: 'Bosch 380L Bottom Freezer Refrigerator',
    price: 749,
    rating: 4.4,
    reviews: 61,
    model: 'refrigerator',
    section: 'refrigerators',
    baseColor: '#eceef1',
    features: [
      '380L Bottom Freezer Layout',
      'VitaFresh Crisper Drawers',
      'Whisper-Quiet 35dB Operation',
      'A+++ Energy Rating',
      '2 Year Comprehensive Warranty',
    ],
    variants: [colors(['White', '#eceef1'], ['Steel', '#c9ccd2'])],
    thumbAngles: BOX_ANGLES,
  },
  {
    id: 'fridge-whirlpool-610l',
    name: 'Whirlpool 610L French Door Refrigerator',
    shortName: 'Whirlpool 610L French Door Refrigerator',
    price: 1199,
    rating: 4.6,
    reviews: 110,
    model: 'refrigerator',
    section: 'refrigerators',
    baseColor: '#b7babf',
    features: [
      'Huge 610L French Door Capacity',
      '6th Sense Adaptive Cooling',
      'In-Door Water & Ice Dispenser',
      'Flexi Freeze Convertible Zone',
      '1 Year Comprehensive Warranty',
    ],
    variants: [colors(['Steel', '#b7babf'], ['Graphite', '#3f4148'])],
    thumbAngles: BOX_ANGLES,
  },

  /* --------------------------------------------------------- smartphones */
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro (256GB)',
    shortName: 'iPhone 15 Pro (256GB)',
    price: 1199,
    rating: 4.7,
    reviews: 256,
    model: 'smartphone',
    section: 'smartphones',
    baseColor: '#b9b6ae',
    features: [
      'A17 Pro chip',
      '6.1-inch Super Retina XDR display',
      'Titanium design',
      '48MP Main camera',
      'Up to 23 hours video playback',
    ],
    variants: [
      storage('128GB', '256GB', '512GB', '1TB'),
      colors(
        ['Natural Titanium', '#b9b6ae'],
        ['Blue Titanium', '#5f6d7e'],
        ['Black Titanium', '#3b3b3d'],
      ),
    ],
    thumbAngles: PHONE_ANGLES,
  },
  {
    id: 'galaxy-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra (512GB)',
    shortName: 'Galaxy S24 Ultra (512GB)',
    price: 1419,
    rating: 4.6,
    reviews: 198,
    model: 'smartphone',
    section: 'smartphones',
    baseColor: '#4a4d55',
    features: [
      'Snapdragon 8 Gen 3 chip',
      '6.8-inch QHD+ Dynamic AMOLED 2X',
      'Built-in S Pen',
      '200MP Wide camera',
      '5000mAh all-day battery',
    ],
    variants: [
      storage('256GB', '512GB', '1TB'),
      colors(['Titanium Gray', '#4a4d55'], ['Titanium Violet', '#6b6480'], ['Titanium Black', '#2b2c30']),
    ],
    thumbAngles: PHONE_ANGLES,
  },
  {
    id: 'pixel-8-pro',
    name: 'Google Pixel 8 Pro (256GB)',
    shortName: 'Pixel 8 Pro (256GB)',
    price: 999,
    rating: 4.5,
    reviews: 142,
    model: 'smartphone',
    section: 'smartphones',
    baseColor: '#d9d3c4',
    features: [
      'Google Tensor G3 chip',
      '6.7-inch Super Actua display',
      'Best Take & Magic Editor',
      '50MP Octa PD Wide camera',
      '7 years of OS updates',
    ],
    variants: [
      storage('128GB', '256GB', '512GB'),
      colors(['Porcelain', '#d9d3c4'], ['Bay', '#8fa8c6'], ['Obsidian', '#33343a']),
    ],
    thumbAngles: PHONE_ANGLES,
  },
  {
    id: 'oneplus-12',
    name: 'OnePlus 12 (256GB)',
    shortName: 'OnePlus 12 (256GB)',
    price: 799,
    rating: 4.4,
    reviews: 96,
    model: 'smartphone',
    section: 'smartphones',
    baseColor: '#2f5f52',
    features: [
      'Snapdragon 8 Gen 3 chip',
      '6.82-inch ProXDR 120Hz display',
      '100W SUPERVOOC fast charging',
      'Hasselblad triple camera',
      '5400mAh battery',
    ],
    variants: [
      storage('256GB', '512GB'),
      colors(['Flowy Emerald', '#2f5f52'], ['Silky Black', '#26272b']),
    ],
    thumbAngles: PHONE_ANGLES,
  },
  {
    id: 'xiaomi-14-ultra',
    name: 'Xiaomi 14 Ultra (512GB)',
    shortName: 'Xiaomi 14 Ultra (512GB)',
    price: 1099,
    rating: 4.3,
    reviews: 77,
    model: 'smartphone',
    section: 'smartphones',
    baseColor: '#2a2c31',
    features: [
      'Snapdragon 8 Gen 3 chip',
      '6.73-inch WQHD+ AMOLED display',
      'Leica quad camera system',
      '1-inch LYT-900 main sensor',
      '90W HyperCharge',
    ],
    variants: [storage('512GB', '1TB'), colors(['Black', '#2a2c31'], ['White', '#e9eaec'])],
    thumbAngles: PHONE_ANGLES,
  },
  {
    id: 'nothing-phone-2a',
    name: 'Nothing Phone (2a) (128GB)',
    shortName: 'Nothing Phone (2a) (128GB)',
    price: 349,
    rating: 4.2,
    reviews: 63,
    model: 'smartphone',
    section: 'smartphones',
    baseColor: '#e7e8ea',
    features: [
      'Dimensity 7200 Pro chip',
      '6.7-inch flexible AMOLED display',
      'Glyph Interface lighting',
      'Dual 50MP rear cameras',
      '45W fast charging',
    ],
    variants: [storage('128GB', '256GB'), colors(['White', '#e7e8ea'], ['Black', '#303136'])],
    thumbAngles: PHONE_ANGLES,
  },

  /* --------------------------------------------------- kitchen appliances */
  {
    id: 'microwave-samsung-32l',
    name: 'Samsung 32L Convection Microwave Oven',
    shortName: 'Samsung 32L Convection Microwave',
    price: 279,
    rating: 4.4,
    reviews: 74,
    model: 'microwave',
    section: 'kitchen',
    baseColor: '#3a3d44',
    features: [
      '32L Family-Size Capacity',
      'Slim Fry Technology',
      'Ceramic Enamel Interior',
      '20 Auto Cook Programmes',
      '1 Year Comprehensive Warranty',
    ],
    variants: [colors(['Black', '#3a3d44'], ['Steel', '#c2c5cb'])],
    thumbAngles: BOX_ANGLES,
  },
  {
    id: 'blender-philips-1000w',
    name: 'Philips 1000W High-Speed Blender',
    shortName: 'Philips 1000W Blender',
    price: 129,
    rating: 4.3,
    reviews: 52,
    model: 'blender',
    section: 'kitchen',
    baseColor: '#1e2025',
    features: [
      '1000W ProBlend Motor',
      '2L Shatterproof Jar',
      'Titanium-Coated Blades',
      'Dishwasher-Safe Parts',
      '2 Year Warranty',
    ],
    variants: [],
    thumbAngles: BOX_ANGLES,
  },
  {
    id: 'washer-bosch-8kg',
    name: 'Bosch 8kg Front Load Washing Machine',
    shortName: 'Bosch 8kg Front Load Washer',
    price: 649,
    rating: 4.5,
    reviews: 91,
    model: 'washer',
    section: 'kitchen',
    baseColor: '#f2f3f5',
    features: [
      '8kg Drum Capacity',
      'EcoSilence Drive Motor',
      'ActiveWater Plus Load Sensing',
      '15 Wash Programmes',
      '10 Year Motor Warranty',
    ],
    variants: [],
    thumbAngles: BOX_ANGLES,
  },

  /* ------------------------------------------------------------ tv, audio */
  {
    id: 'tv-lg-oled-55',
    name: 'LG 55" OLED evo 4K Smart TV',
    shortName: 'LG 55" OLED evo 4K TV',
    price: 1299,
    rating: 4.8,
    reviews: 164,
    model: 'tv',
    section: 'more',
    baseColor: '#1a1c20',
    features: [
      '55-inch Self-Lit OLED evo Panel',
      'α9 AI Processor 4K Gen7',
      'Dolby Vision & Atmos',
      '120Hz VRR for Gaming',
      '1 Year Comprehensive Warranty',
    ],
    variants: [],
    thumbAngles: BOX_ANGLES,
  },
  {
    id: 'speaker-sonos-era',
    name: 'Sonos Era 300 Smart Speaker',
    shortName: 'Sonos Era 300 Speaker',
    price: 449,
    rating: 4.6,
    reviews: 88,
    model: 'speaker',
    section: 'more',
    baseColor: '#26282e',
    features: [
      'Spatial Audio with Dolby Atmos',
      'Six Class-D Digital Amplifiers',
      'Wi-Fi, Bluetooth & Line-In',
      'Trueplay Room Tuning',
      '2 Year Warranty',
    ],
    variants: [colors(['Black', '#26282e'], ['White', '#e8e9eb'])],
    thumbAngles: BOX_ANGLES,
  },
  {
    id: 'ac-daikin-15t',
    name: 'Daikin 1.5 Ton 5 Star Inverter Split AC',
    shortName: 'Daikin 1.5 Ton Inverter AC',
    price: 599,
    rating: 4.4,
    reviews: 70,
    model: 'ac',
    section: 'more',
    baseColor: '#fbfbfc',
    features: [
      '1.5 Ton Cooling Capacity',
      '5 Star Inverter Efficiency',
      'PM 2.5 Filter',
      'Coanda Airflow',
      '10 Year Compressor Warranty',
    ],
    variants: [],
    thumbAngles: BOX_ANGLES,
  },
]

export const productById = (id: string) =>
  PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0]

export const productsInSection = (section: SectionId) =>
  PRODUCTS.filter((p) => p.section === section)

export const FRIDGE = PRODUCTS[0]
export const PHONE = productById('iphone-15-pro')

/** Variant selections are stored per product *and* per group. */
export const variantKey = (productId: string, groupLabel: string) =>
  `${productId}:${groupLabel}`

export const chosenVariant = (
  product: Product,
  group: VariantGroup,
  variants: Record<string, string>,
) => variants[variantKey(product.id, group.label)] ?? group.options[0].id

/** The colour the 3D model should render in, given the current selection. */
export function colorFor(product: Product, variants: Record<string, string>) {
  const group = product.variants.find((v) => v.kind === 'swatch')
  if (!group) return product.baseColor
  const id = chosenVariant(product, group, variants)
  return group.options.find((o) => o.id === id)?.hex ?? product.baseColor
}

/**
 * Sections are laid out down the aisle in this order; `z` is where the bay
 * sits in the 3D showroom and the camera parks a few metres in front of it.
 */
export const SHOWROOM_SECTIONS: {
  id: SectionId
  label: string
  z: number
  /** Horizontal gap between display slots, sized to the bay's biggest product. */
  span: number
  /** What Ava calls the things in this bay. */
  noun: string
}[] = [
  { id: 'refrigerators', label: 'Refrigerators', z: -8, span: 2.4, noun: 'refrigerator' },
  { id: 'smartphones', label: 'Smartphones', z: -22, span: 1.55, noun: 'phone' },
  { id: 'kitchen', label: 'Kitchen Appliances', z: -36, span: 2.5, noun: 'appliance' },
  { id: 'more', label: 'More', z: -50, span: 2.7, noun: 'product' },
]

export const sectionById = (id: SectionId) =>
  SHOWROOM_SECTIONS.find((s) => s.id === id) ?? SHOWROOM_SECTIONS[0]

/** Category rail on the "Continue shopping" screen. */
export const CATEGORIES: {
  id: string
  label: string
  section: SectionId
  models: ModelKind[]
}[] = [
  {
    id: 'kitchen',
    label: 'Kitchen Appliances',
    section: 'kitchen',
    models: ['refrigerator', 'microwave', 'blender'],
  },
  { id: 'phones', label: 'Smartphones', section: 'smartphones', models: ['smartphone'] },
  { id: 'tv', label: 'TV & Audio', section: 'more', models: ['tv'] },
  { id: 'small', label: 'Small Appliances', section: 'kitchen', models: ['blender', 'speaker'] },
  { id: 'ac', label: 'Air Conditioners', section: 'more', models: ['ac'] },
]

export const NEED_CHIPS = [
  'Price',
  'Features',
  'Brand',
  'Energy Efficient',
  'Latest Technology',
]

export const TAX_RATE = 0.080467

export const CUSTOMER = {
  fullName: 'John Doe',
  phone: '+1 234 567 8900',
  address: '123 Main Street,\nNew York, NY 10001, USA',
  email: 'john.doe@email.com',
  card: { brand: 'VISA', last4: '4242' },
  deliveryMethod: 'Standard Delivery (Free)',
}

export const ORDER = {
  id: 'ASRA48729',
  estimatedDelivery: '25 May 2025',
  window: '3 – 5 Business Days',
}

/** Sample live-tracking state for the delivery map. */
export const TRACKING = {
  status: 'Out for delivery',
  /** How far along the mapped route the courier is, 0–1. */
  progress: 0.62,
  eta: '3:40 – 4:10 PM',
  distance: '4.2 km away',
  stopsBefore: 3,
  courier: { name: 'Alex M.', vehicle: 'Delivery van · NJ-4821', rating: 4.9 },
  from: 'Newark Distribution Centre',
  to: '123 Main Street, NY 10001',
  steps: [
    { label: 'Order Placed', at: '20 May, 10:24 AM', done: true },
    { label: 'Packed at Warehouse', at: '21 May, 6:10 PM', done: true },
    { label: 'Shipped', at: '22 May, 8:02 AM', done: true },
    { label: 'Out for Delivery', at: '25 May, 9:15 AM', done: true, current: true },
    { label: 'Delivered', at: 'Estimated by 4:10 PM', done: false },
  ],
} as const

export const KEY_FEATURES = [
  { icon: 'chat', title: 'AI Assistant Chat', body: 'Get instant help anytime' },
  {
    icon: 'cube',
    title: '3D Showroom Navigation',
    body: 'Guided tour to find products easily',
  },
  { icon: 'pin', title: 'Smart Recommendations', body: 'Personalized just for you' },
  { icon: 'lock', title: 'Secure Payments', body: '100% safe & encrypted' },
  { icon: 'truck', title: 'Order Tracking', body: 'Real-time order updates' },
  { icon: 'sparkle', title: 'Seamless Experience', body: 'From discovery to delivery' },
] as const

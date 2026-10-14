/**
 * Central content configuration for Winsora Trading.
 * Update placeholders and claims here as company details are verified.
 */

export const brand = {
  name: 'Winsora Trading',
  tagline: 'Freshness Without Borders.',
  logoTagline: 'Where trust meets global trade.',
  location: 'Dubai, United Arab Emirates',
  supportingMessage:
    'Connecting global farms to the heart of Dubai through trusted sourcing, exceptional quality, and reliable fresh food distribution.',
  logoSrc: '/logo.png',
  logoStackedSrc: '/logo-stacked.png',
}

export const contactPlaceholders = {
  email: '[Business email to be confirmed]',
  phone: '[Phone number to be confirmed]',
  address: '[Office address to be confirmed], Dubai, UAE',
  hours: '[Business hours to be confirmed]',
}

/** Set VITE_FORM_ENDPOINT in .env to enable live enquiry submission. */
export const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim() || ''

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Our Sourcing', href: '#sourcing' },
  { label: 'Quality & Logistics', href: '#quality' },
  { label: 'Contact', href: '#contact' },
] as const

export const productCategories = [
  {
    id: 'fresh-fruits',
    name: 'Fresh Fruits',
    description: 'Seasonal and year-round fruits selected for commercial supply discussions.',
    image: '/images/hero-produce.jpg',
    alt: 'Abundant fresh fruits including citrus, grapes, and tropical produce',
  },
  {
    id: 'fresh-vegetables',
    name: 'Fresh Vegetables',
    description: 'Everyday and specialty vegetables for retail, hospitality, and catering buyers.',
    image: '/images/vegetables.jpg',
    alt: 'Fresh colourful vegetables arranged in abundance',
  },
  {
    id: 'leafy-greens',
    name: 'Leafy Greens & Herbs',
    description: 'Delicate greens and herbs for menus that depend on freshness and presentation.',
    image: '/images/greens.jpg',
    alt: 'Fresh leafy greens and herbs with natural texture',
  },
  {
    id: 'exotic-seasonal',
    name: 'Exotic & Seasonal Produce',
    description: 'Limited and seasonal selections discussed according to availability and demand.',
    image: '/images/exotic.jpg',
    alt: 'Tropical and exotic fresh produce with rich natural colour',
  },
] as const

export const sourcingSteps = [
  {
    title: 'Source',
    description: 'Identify suitable origins and product options aligned with your requirements.',
  },
  {
    title: 'Select',
    description: 'Review produce against agreed specifications and commercial expectations.',
  },
  {
    title: 'Coordinate',
    description: 'Align ordering, timing, and fulfilment details with clear communication.',
  },
  {
    title: 'Deliver',
    description: 'Support dependable supply discussions for Dubai and broader market needs.',
  },
] as const

export const qualityPrinciples = [
  {
    title: 'Careful Sourcing',
    description: 'A focus on suitable suppliers and product requirements for each buyer conversation.',
  },
  {
    title: 'Quality-Focused Selection',
    description: 'Attention to product condition and agreed specifications before supply discussions progress.',
  },
  {
    title: 'Reliable Coordination',
    description: 'Clear communication around ordering, timing, and fulfilment expectations.',
  },
  {
    title: 'Business-First Service',
    description: 'Supply discussions shaped around the buyer’s volume, frequency, and operational needs.',
  },
] as const

export const partnershipPoints = [
  'Sourcing aligned with business requirements',
  'Product selection based on agreed specifications',
  'Clear communication and quotation processes',
  'Flexible discussions around volume and frequency',
  'A relationship-focused approach to trade',
] as const

export const businessTypes = [
  'Supermarket / Grocery Retail',
  'Hotel / Hospitality',
  'Restaurant / Catering',
  'Food Distributor / Wholesaler',
  'Fresh Food Retailer',
  'Other Commercial Buyer',
] as const

export const images = {
  hero: {
    src: '/images/hero-produce.jpg',
    alt: 'Cinematic arrangement of fresh produce including citrus, peppers, and leafy greens',
  },
  heroDetail: {
    src: '/images/hero-detail.jpg',
    alt: 'Close-up of fresh strawberries with natural lighting',
  },
  avocado: {
    src: '/images/avocado.jpg',
    alt: 'Fresh avocados with rich green texture',
  },
  citrus: {
    src: '/images/citrus-detail.jpg',
    alt: 'Fresh citrus fruit with vibrant colour',
  },
  intro: {
    src: '/images/intro-market.jpg',
    alt: 'Fresh market produce arranged in wooden crates',
  },
  sourcingOrigin: {
    src: '/images/sourcing-origin.jpg',
    alt: 'Agricultural fields representing trusted produce origins',
  },
  sourcingHarvest: {
    src: '/images/sourcing-harvest.jpg',
    alt: 'Crop fields under open sky during harvest season',
  },
  sourcingPack: {
    src: '/images/sourcing-pack.jpg',
    alt: 'Produce prepared and packed for wholesale distribution',
  },
  quality: {
    src: '/images/quality-detail.jpg',
    alt: 'Fresh tomatoes highlighting careful product selection',
  },
  partner: {
    src: '/images/partner.jpg',
    alt: 'Fresh ingredients prepared for professional food service',
  },
} as const

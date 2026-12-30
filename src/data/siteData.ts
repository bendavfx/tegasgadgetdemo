export const BRAND = {
  name: 'TEGAS GADGETS',
  shortName: 'TEGAS',
  accentName: 'GADGETS',
  phoneDisplay: '0907 585 6555',
  phoneHref: 'tel:+2349075856555',
  email: 'support@tegasgadgets.com',
  emailHref: 'mailto:support@tegasgadgets.com',
  address: 'No. 10 Pepple Street, Suite C4, Goodness Plaza (Opposite Keystone Bank), Ikeja, Lagos State.',
  addressShort: 'Suite C4, Goodness Plaza, Pepple St, Ikeja',
  hours: 'Mon – Sat, 9:00 AM – 6:30 PM',
};

export const ASSETS = {
  headphones: '/src/assets/images/earbuds_pro_studio_1798625015959.jpg',
  smartwatch: '/src/assets/images/novatech_smartwatch_1796413529244.jpg',
  laptop: '/src/assets/images/laptop_macbook_hp_studio_1798625015362.jpg',
  smartphone: '/src/assets/images/iphone_flagship_studio_1798625013637.jpg',
  samsungUltra: '/src/assets/images/samsung_ultra_studio_1798625014492.jpg',
  foldFlip: '/src/assets/images/samsung_fold_flip_studio_1798625015269.jpg',
  redmagic: '/src/assets/images/redmagic_gaming_studio_1798625015184.jpg',
  tablet: '/src/assets/images/novatech_tablet_1796413530966.jpg',
  accessories: '/src/assets/images/earbuds_pro_studio_1798625015959.jpg',
};

export const formatNGN = (value: number | string | undefined | null, maximumFractionDigits = 0): string =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits,
  }).format(Number(value) || 0);

export interface HeroSlide {
  id: number;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  category: string;
  link: string;
  ctaLabel: string;
  number: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    eyebrow: 'Flagship Series',
    title: 'iPhone 15 to 18',
    highlight: 'Pro Max.',
    description:
      'Sealed and inspected titanium iPhone lineups alongside Galaxy S20–S26 Ultra, Z Fold, Z Flip, and RedMagic 10–12 Pro in Ikeja.',
    image: ASSETS.smartphone,
    category: 'Smartphones',
    link: '/shop/categories/smartphones',
    ctaLabel: 'Shop Smartphones',
    number: '01',
  },
  {
    id: 2,
    eyebrow: 'Foldables & Gaming',
    title: 'Galaxy Z Fold &',
    highlight: 'RedMagic Pro.',
    description:
      'Ultra-thin foldable screens for executives and active-cooled gaming flagships ready for pickup at Goodness Plaza, Pepple Street.',
    image: ASSETS.foldFlip,
    category: 'Foldables & Ultra',
    link: '/shop/categories/smartphones',
    ctaLabel: 'Explore Foldables',
    number: '02',
  },
  {
    id: 3,
    eyebrow: 'Computing & iPads',
    title: 'MacBook M4/M5 &',
    highlight: 'HP Spectre.',
    description:
      'Precision-built Apple MacBook Air & Pro, HP Envy & Spectre OLED laptops, and the latest M4 iPads backed by store warranty.',
    image: ASSETS.laptop,
    category: 'Laptops & Tablets',
    link: '/shop/categories/laptops',
    ctaLabel: 'Shop Laptops',
    number: '03',
  },
];

export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
  link: string;
  image: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 1,
    name: 'Smartphones',
    slug: 'smartphones',
    link: '/shop/categories/smartphones',
    image: ASSETS.samsungUltra,
  },
  {
    id: 2,
    name: 'Laptops',
    slug: 'laptops',
    link: '/shop/categories/laptops',
    image: ASSETS.laptop,
  },
  {
    id: 3,
    name: 'Tablets & iPads',
    slug: 'tablets',
    link: '/shop/categories/tablets',
    image: ASSETS.tablet,
  },
  {
    id: 4,
    name: 'Pods & Audio',
    slug: 'mobile-accessories',
    link: '/shop/categories/mobile-accessories',
    image: ASSETS.accessories,
  },
  {
    id: 5,
    name: "Men's Watches",
    slug: 'mens-watches',
    link: '/shop/categories/mens-watches',
    image: ASSETS.smartwatch,
  },
  {
    id: 6,
    name: "Women's Watches",
    slug: 'womens-watches',
    link: '/shop/categories/womens-watches',
    image: ASSETS.smartwatch,
  },
];

export interface CategoryMeta {
  subtitle: string;
  description: string;
  eyebrow: string;
  color: string;
  accent: string;
  seoTitle: string;
}

export const CATEGORY_META: Record<string, CategoryMeta> = {
  smartphones: {
    subtitle: 'Flagship & everyday phones.',
    description: 'Factory-checked smartphones with solid cameras, reliable batteries, and clear warranty terms.',
    eyebrow: '01. Mobile',
    color: 'bg-[#F2F2F2]',
    accent: 'text-coral',
    seoTitle: 'Shop Smartphones',
  },
  laptops: {
    subtitle: 'Built for serious work.',
    description: 'Portable ultrabooks and workstation laptops ready for office tasks, coding, and study.',
    eyebrow: '02. Computing',
    color: 'bg-[#F2F2F2]',
    accent: 'text-coral',
    seoTitle: 'Shop Laptops',
  },
  tablets: {
    subtitle: 'Screens that travel light.',
    description: 'Crisp tablets suited for reading, sketching, note-taking, and video on the move.',
    eyebrow: '03. Tablets',
    color: 'bg-[#F2F2F2]',
    accent: 'text-coral',
    seoTitle: 'Shop Tablets',
  },
  'mobile-accessories': {
    subtitle: 'Chargers, audio & extras.',
    description: 'Durable cables, headphones, cases, and everyday power accessories stocked in Ikeja.',
    eyebrow: '04. Accessories',
    color: 'bg-[#F2F2F2]',
    accent: 'text-coral',
    seoTitle: 'Shop Mobile Accessories',
  },
  'mens-watches': {
    subtitle: 'Clean, dependable finishing.',
    description: 'Classic and contemporary timepieces suited for both daily office wear and formal outings.',
    eyebrow: "05. Men's Watches",
    color: 'bg-[#F2F2F2]',
    accent: 'text-coral',
    seoTitle: "Shop Men's Watches",
  },
  'womens-watches': {
    subtitle: 'Refined everyday timepieces.',
    description: 'Thoughtfully proportioned watches with clean dials and comfortable straps.',
    eyebrow: "06. Women's Watches",
    color: 'bg-[#F2F2F2]',
    accent: 'text-coral',
    seoTitle: "Shop Women's Watches",
  },
};

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  product: string;
  review: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Daniel Okafor',
    role: 'Ikeja, Lagos',
    product: 'Wireless Headphones',
    review:
      'Picked up my headphones straight from Goodness Plaza. Sound is clear, mic works well on calls, and pricing was straightforward with no hidden stories.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    role: 'Surulere, Lagos',
    product: 'Smartphone',
    review:
      'The phone came sealed, battery health was intact, and delivery arrived same day. Glad to have a gadget shop I can actually visit on Pepple Street.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Michael Adeyemi',
    role: 'Abuja',
    product: 'Laptop',
    review:
      'Ordered a laptop for work and had it shipped outside Lagos. Everything matched the spec sheet and arrived neatly packaged.',
    rating: 4,
  },
  {
    id: 4,
    name: 'Grace Williams',
    role: 'Yaba, Lagos',
    product: 'Smart Watch',
    review:
      'Responsive team on phone and in store. They helped me compare two watch models before I decided, and the finishing looks great.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Emmanuel James',
    role: 'Ogba, Lagos',
    product: 'Mobile Accessories',
    review:
      'Reliable chargers and audio gear at fair prices. TEGAS GADGETS is my first stop anytime I need phone accessories.',
    rating: 5,
  },
];

export const POPULAR_SEARCHES = ['Headphones', 'Smartphones', 'Laptops', 'Watches', 'Tablets'];

export const FOOTER_CUSTOMER_LINKS = [
  { name: 'Contact & Store', link: '/contact' },
  { name: 'My Account', link: '/account' },
  { name: 'Wishlist', link: '/wishlist' },
  { name: 'FAQs', link: '/faq' },
];

export const FOOTER_LEGAL_LINKS = [
  { name: 'Privacy Policy', link: '/privacy-policy' },
  { name: 'Terms of Service', link: '/terms' },
];

export const FAQS = [
  {
    question: 'Where is your physical store located?',
    answer:
      'You can visit us at No. 10 Pepple Street, Suite C4, Goodness Plaza (Opposite Keystone Bank), Ikeja, Lagos State. Walk-ins are welcome Monday to Saturday, 9:00 AM – 6:30 PM.',
    iconName: 'shield' as const,
  },
  {
    question: 'How can I track my order?',
    answer:
      'Once your order is confirmed and dispatched, we share tracking details using your phone number or email. You can also call 0907 585 6555 with your TG order reference.',
    iconName: 'truck' as const,
  },
  {
    question: 'What if I receive a damaged or faulty item?',
    answer:
      'Reach out immediately with your order reference or bring the item back to Suite C4, Goodness Plaza, Ikeja so our team can inspect it and arrange a repair, swap, or refund per the product warranty.',
    iconName: 'headphones' as const,
  },
  {
    question: 'How fast does your team respond to enquiries?',
    answer:
      'Phone calls to 0907 585 6555 are answered during business hours. Written enquiries via our contact form are answered within 24 hours on business days.',
    iconName: 'clock' as const,
  },
];

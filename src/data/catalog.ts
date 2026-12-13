import { images } from '@/data/stitch';

export type CityId = 'faisalabad' | 'lahore' | 'islamabad' | 'karachi';

export type PlanId = 'starter' | 'coffee-lover' | 'premium' | 'duo';

export type MenuItem = {
  id: string;
  name: string;
  cafeId: string;
  kind: 'coffee' | 'snack';
  image: string;
  blurb: string;
  retail: number;
  eligible: boolean;
};

export type Cafe = {
  id: string;
  name: string;
  city: CityId;
  neighborhood: string;
  rating: number;
  reviews: number;
  km: number;
  hours: string;
  image: string;
  tags: string[];
  category: 'specialty' | 'snacks' | 'work';
  amenities: string[];
  specialties: string;
  open: boolean;
};

export const cities: { id: CityId; name: string; code: string }[] = [
  { id: 'faisalabad', name: 'Faisalabad', code: 'FSB' },
  { id: 'lahore', name: 'Lahore', code: 'LHR' },
  { id: 'islamabad', name: 'Islamabad', code: 'ISB' },
  { id: 'karachi', name: 'Karachi', code: 'KHI' },
];

export const plans: {
  id: PlanId;
  name: string;
  price: number;
  drinks: number;
  snacks: number;
  blurb: string;
  perks: string[];
  featured?: boolean;
}[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 1499,
    drinks: 3,
    snacks: 0,
    blurb: 'Three café visits a month.',
    perks: ['3 included drinks', 'Partner cafés in your city', 'Skip the queue with QR'],
  },
  {
    id: 'coffee-lover',
    name: 'Coffee Lover',
    price: 3999,
    drinks: 8,
    snacks: 2,
    blurb: 'The everyday membership most people keep.',
    perks: ['8 coffees', '2 snacks', 'All partner cafés'],
    featured: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 6999,
    drinks: 15,
    snacks: 4,
    blurb: 'More cups, plus tasting experiences.',
    perks: ['15 coffees', '4 snacks', 'Monthly tasting invite'],
  },
  {
    id: 'duo',
    name: 'Duo',
    price: 9999,
    drinks: 20,
    snacks: 6,
    blurb: 'Share one membership with someone you love coffee with.',
    perks: ['20 coffees to share', '6 snacks', 'Two membership IDs'],
  },
];

export const cafes: Cafe[] = [
  {
    id: 'brew-lab',
    name: 'Brew Lab Roastery',
    city: 'faisalabad',
    neighborhood: 'Kohinoor City',
    rating: 4.9,
    reviews: 214,
    km: 0.6,
    hours: 'Open today 7:30 AM – 11:30 PM',
    image: images.brewLab,
    tags: ['Specialty Coffee', 'Work From Café'],
    category: 'specialty',
    amenities: ['Fast Wi-Fi', 'Power Outlets', 'Patio Seating'],
    specialties: 'Espresso, Cold Brew',
    open: true,
  },
  {
    id: 'coffee-wagera',
    name: 'Coffee Wagera',
    city: 'faisalabad',
    neighborhood: "People's Colony",
    rating: 4.7,
    reviews: 162,
    km: 1.1,
    hours: 'Open until 11:00 PM',
    image: images.coffeeWagera,
    tags: ['Coffee & Snacks'],
    category: 'snacks',
    amenities: ['Wi-Fi'],
    specialties: 'Karak Chai, Latte',
    open: true,
  },
  {
    id: 'second-cup',
    name: 'Second Cup Coffee Co.',
    city: 'faisalabad',
    neighborhood: 'D-Ground',
    rating: 4.7,
    reviews: 189,
    km: 1.4,
    hours: 'Open until 12:00 AM',
    image: images.secondCup,
    tags: ['Coffee & Snacks', 'Work From Café'],
    category: 'work',
    amenities: ['Outdoor Seating', 'Wi-Fi'],
    specialties: 'Flat White, Cold Brew, Brownie',
    open: true,
  },
  {
    id: 'gloria-jeans',
    name: "Gloria Jean's",
    city: 'karachi',
    neighborhood: 'Clifton',
    rating: 4.4,
    reviews: 301,
    km: 2.4,
    hours: 'Open until 11:00 PM',
    image: images.secondCup,
    tags: ['Coffee & Snacks'],
    category: 'snacks',
    amenities: ['Wi-Fi'],
    specialties: 'Vanilla Latte, Hazelnut',
    open: true,
  },
  {
    id: 'coffee-bean',
    name: 'The Coffee Bean',
    city: 'lahore',
    neighborhood: 'Gulberg',
    rating: 4.6,
    reviews: 240,
    km: 1.8,
    hours: 'Open until 10:30 PM',
    image: images.brewLab,
    tags: ['Work From Café'],
    category: 'work',
    amenities: ['Fast Wi-Fi', 'Power Outlets'],
    specialties: 'Iced Latte, Piccolo',
    open: true,
  },
  {
    id: 'espresso-house',
    name: 'Espresso House',
    city: 'islamabad',
    neighborhood: 'F-7',
    rating: 4.5,
    reviews: 128,
    km: 2.1,
    hours: 'Open until 11:00 PM',
    image: images.coffeeWagera,
    tags: ['Work From Café'],
    category: 'work',
    amenities: ['Fast Wi-Fi', 'Power Outlets'],
    specialties: 'Espresso, Filter',
    open: true,
  },
];

export const menu: MenuItem[] = [
  {
    id: 'spanish-latte',
    name: 'Iced Spanish Latte',
    cafeId: 'brew-lab',
    kind: 'coffee',
    image: images.spanishLatte,
    blurb: 'Double ristretto pulled over sweet condensed milk and cold milk on ice.',
    retail: 790,
    eligible: true,
  },
  {
    id: 'cappuccino',
    name: 'Classic Cappuccino',
    cafeId: 'brew-lab',
    kind: 'coffee',
    image: images.cappuccino,
    blurb: 'Velvety microfoam, house roast.',
    retail: 650,
    eligible: true,
  },
  {
    id: 'croissant',
    name: 'French Butter Croissant',
    cafeId: 'brew-lab',
    kind: 'snack',
    image: images.croissant,
    blurb: 'Flaky laminated pastry, baked fresh.',
    retail: 550,
    eligible: true,
  },
  {
    id: 'hot-spanish',
    name: 'Hot Spanish Latte',
    cafeId: 'coffee-wagera',
    kind: 'coffee',
    image: images.cappuccino,
    blurb: 'Condensed milk latte, served hot.',
    retail: 720,
    eligible: true,
  },
];

export function formatPkr(amount: number) {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function cityName(id: CityId) {
  return cities.find((c) => c.id === id)?.name ?? id;
}

export function cafeById(id: string) {
  return cafes.find((c) => c.id === id);
}

export function itemById(id: string) {
  return menu.find((m) => m.id === id);
}

export function itemByName(name: string) {
  return menu.find((m) => m.name === name);
}

export function menuForCafe(cafeId: string) {
  return menu.filter((m) => m.cafeId === cafeId);
}

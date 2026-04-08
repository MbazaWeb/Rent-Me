export type PropertyType = 'Lodge' | 'Hotel' | 'Airbnb' | 'Room';

export interface Listing {
  id: string;
  title: string;
  type: PropertyType;
  price: number;
  location: string;
  area: string;
  description: string;
  images: string[];
  phone: string;
  whatsapp: string;
  lat: number;
  lng: number;
  approved: boolean;
  vendorId: string;
}

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'Serene Ocean View Suite',
    type: 'Hotel',
    price: 85000,
    location: 'Masaki, Dar es Salaam',
    area: 'Masaki',
    description: 'Luxurious ocean-facing suite with modern amenities, king-size bed, and private balcony. Perfect for business travelers seeking comfort and style in the heart of Masaki.',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d955f49ed?w=800&q=80',
    ],
    phone: '+255712345678',
    whatsapp: '255712345678',
    lat: -6.7494,
    lng: 39.2676,
    approved: true,
    vendorId: 'v1',
  },
  {
    id: '2',
    title: 'Cozy Mikocheni Apartment',
    type: 'Airbnb',
    price: 45000,
    location: 'Mikocheni B, Dar es Salaam',
    area: 'Mikocheni',
    description: 'Fully furnished apartment in quiet Mikocheni neighborhood. Features AC, WiFi, hot water, and secure parking. Walking distance to shops and restaurants.',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    ],
    phone: '+255765432109',
    whatsapp: '255765432109',
    lat: -6.7625,
    lng: 39.2456,
    approved: true,
    vendorId: 'v2',
  },
  {
    id: '3',
    title: 'Budget Kariakoo Lodge',
    type: 'Lodge',
    price: 15000,
    location: 'Kariakoo, Dar es Salaam',
    area: 'Kariakoo',
    description: 'Affordable lodge in the vibrant Kariakoo market area. Clean rooms with fan, shared bathroom. Ideal for budget-conscious travelers.',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
    ],
    phone: '+255654321098',
    whatsapp: '255654321098',
    lat: -6.8181,
    lng: 39.2714,
    approved: true,
    vendorId: 'v3',
  },
  {
    id: '4',
    title: 'Modern Sinza Room',
    type: 'Room',
    price: 20000,
    location: 'Sinza, Dar es Salaam',
    area: 'Sinza',
    description: 'Spacious private room in shared house. Includes AC, private bathroom, and kitchen access. Quiet neighborhood with easy transport access.',
    images: [
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
      'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800&q=80',
    ],
    phone: '+255687654321',
    whatsapp: '255687654321',
    lat: -6.7875,
    lng: 39.2389,
    approved: true,
    vendorId: 'v1',
  },
  {
    id: '5',
    title: 'Upanga Heritage Hotel',
    type: 'Hotel',
    price: 120000,
    location: 'Upanga, Dar es Salaam',
    area: 'Upanga',
    description: 'Heritage boutique hotel with colonial charm and modern comfort. Restaurant, pool, and 24/7 reception. Minutes from the city center.',
    images: [
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
    ],
    phone: '+255723456789',
    whatsapp: '255723456789',
    lat: -6.8059,
    lng: 39.2870,
    approved: true,
    vendorId: 'v2',
  },
  {
    id: '6',
    title: 'Mbezi Beach Guesthouse',
    type: 'Lodge',
    price: 35000,
    location: 'Mbezi Beach, Dar es Salaam',
    area: 'Mbezi',
    description: 'Charming guesthouse near the beach. Clean, comfortable rooms with ocean breeze. Breakfast included. Great for weekend getaways.',
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80',
    ],
    phone: '+255734567890',
    whatsapp: '255734567890',
    lat: -6.7105,
    lng: 39.2108,
    approved: true,
    vendorId: 'v3',
  },
  {
    id: '7',
    title: 'Kijitonyama Studio',
    type: 'Airbnb',
    price: 30000,
    location: 'Kijitonyama, Dar es Salaam',
    area: 'Kijitonyama',
    description: 'Modern studio apartment, fully self-contained. Perfect for solo travelers or couples. High-speed WiFi and workspace included.',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80',
    ],
    phone: '+255745678901',
    whatsapp: '255745678901',
    lat: -6.7734,
    lng: 39.2501,
    approved: true,
    vendorId: 'v1',
  },
  {
    id: '8',
    title: 'Luxury Oyster Bay Villa',
    type: 'Airbnb',
    price: 200000,
    location: 'Oyster Bay, Dar es Salaam',
    area: 'Oyster Bay',
    description: 'Stunning 3-bedroom villa with private pool, garden, and sea views. Full staff including cook and housekeeper. Ultimate luxury experience.',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    ],
    phone: '+255756789012',
    whatsapp: '255756789012',
    lat: -6.7450,
    lng: 39.2780,
    approved: true,
    vendorId: 'v2',
  },
];

export function formatTZS(amount: number): string {
  return `${amount.toLocaleString('en-TZ')} TZS`;
}

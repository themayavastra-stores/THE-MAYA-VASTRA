import type { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl ?? '';

export const mockProducts: Product[] = [
  {
    id: '1',
    code: 'MV-TS-001',
    name: 'Vedic Glitch Tee',
    description: 'A comfortable cotton tee featuring a glitched Sanskrit calligraphy design. A fusion of ancient text and modern digital decay.',
    price: 1499,
    category: 'T-Shirts',
    images: {
      'Black': [getImage('tshirt-black-front'), getImage('tshirt-black-back')],
      'Neon Green': [getImage('tshirt-green-front'), getImage('tshirt-green-back')],
    },
    colors: ['Black', 'Neon Green'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '2',
    code: 'MV-HD-001',
    name: 'Cyber-Mandala Hoodie',
    description: 'Heavyweight fleece hoodie with an intricate cyber-mandala design on the back. Perfect for navigating the digital and spiritual realms.',
    price: 2999,
    category: 'Hoodies',
    images: {
      'Black': [getImage('tshirt-black-front'), getImage('tshirt-black-back')],
      'Purple': [getImage('hoodie-purple-front'), getImage('hoodie-purple-back')],
    },
    colors: ['Black', 'Purple'],
    sizes: ['S', 'M', 'L', 'XL'],
    isEarlyAccess: false,
  },
  {
    id: '3',
    code: 'MV-TS-002',
    name: 'Third Eye Tee',
    description: 'A premium tee with a stylized third eye graphic, symbolizing perception beyond ordinary sight. Woven from 100% organic cotton.',
    price: 1799,
    category: 'T-Shirts',
     images: {
      'Black': [getImage('tshirt-black-front'), getImage('tshirt-black-back')],
    },
    colors: ['Black'],
    sizes: ['M', 'L'],
  },
  {
    id: '4',
    code: 'MV-HD-002-EA',
    name: 'Astra Protocol Hoodie',
    description: 'Early Access: The Astra Protocol Hoodie, encoded with luminescent patterns that react to UV light. A statement piece for the initiated.',
    price: 3499,
    category: 'Hoodies',
    images: {
      'Purple': [getImage('hoodie-purple-front'), getImage('hoodie-purple-back')],
    },
    colors: ['Purple'],
    sizes: ['L', 'XL'],
    isEarlyAccess: true,
    launchDate: new Date('2024-11-20T00:00:00Z').toISOString(),
  }
];

export const mockCategories = [
    { id: '1', name: 'All'},
    { id: '2', name: 'T-Shirts'},
    { id: '3', name: 'Hoodies'},
    { id: '4', name: 'Early Access'},
]

export const mockSiteSettings = {
    hero: { title: "DROP 1: CYBER-VEDA", description: "Ancient wisdom meets dystopian future. Limited pieces available for those who seek." },
    earlyAccess: { password: "MAYA", launchDate: new Date("2024-11-20T00:00:00Z") }
};

import type { Stay, StayCategory } from '../types';

export const stayCategories: StayCategory[] = ['2 Star', '3 Star', 'Resort'];

/**
 * Pexels CDN by photo id. Their canonical form never hotlink-blocks, unlike
 * the hotel-booking CDNs these images used to come from — several of those
 * were returning nothing at all.
 */
const pic = (id: number, w = 1000) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/**
 * Images are interiors only — rooms, pools, terraces, dining. Street-side
 * shots of the building were dropping the whole page flat, and the cards no
 * longer name the property anyway.
 */
export const stays: Stay[] = [
  {
    id: 1,
    name: 'Hotel Emerald Inn',
    category: '2 Star',
    location: 'Munnar, Kerala',
    images: [pic(35261473), pic(3688261)],
    rating: 4.2,
    price: 2400,
    amenities: ['Free WiFi', 'Parking', 'Restaurant'],
    description: 'Comfortable budget accommodation with mountain views.',
  },
  {
    id: 2,
    name: 'Astoria Residency',
    category: '2 Star',
    location: 'Ooty, Tamil Nadu',
    images: [pic(34909685), pic(8134808)],
    rating: 4.0,
    price: 2100,
    amenities: ['Free WiFi', 'Hot Water', 'Garden View'],
    description: 'Cozy stay with scenic hill views and a peaceful atmosphere.',
  },
  {
    id: 3,
    name: 'The Magnifique Coorg',
    category: '2 Star',
    location: 'Coorg, Karnataka',
    images: [pic(36749692), pic(5953742)],
    rating: 4.1,
    price: 2650,
    amenities: ['Free WiFi', 'Parking', 'Plantation View'],
    description: 'Simple comfort amidst working coffee plantation gardens.',
  },
  {
    id: 4,
    name: 'The Hazeberg Munnar',
    category: '3 Star',
    location: 'Munnar, Kerala',
    images: [pic(34983175), pic(36617191)],
    rating: 4.5,
    price: 4800,
    amenities: ['Free WiFi', 'Restaurant', 'Room Service', 'Spa'],
    description: 'Elegant hotel with premium amenities and tea garden frontage.',
  },
  {
    id: 5,
    name: 'Hotel Sepoy Grande',
    category: '3 Star',
    location: 'Mysore, Karnataka',
    images: [pic(29090531), pic(6394617)],
    rating: 4.4,
    price: 4200,
    amenities: ['Free WiFi', 'Pool', 'Restaurant', 'Conference Hall'],
    description: 'Traditional architecture paired with modern comfort.',
  },
  {
    id: 6,
    name: 'Hotel Apple Valley',
    category: '3 Star',
    location: 'Kodaikanal, Tamil Nadu',
    images: [pic(28347480), pic(14746036)],
    rating: 4.6,
    price: 5100,
    amenities: ['Free WiFi', 'Restaurant', 'Valley View', 'Bonfire'],
    description: 'Beautiful valley views with attentive local hospitality.',
  },
  {
    id: 7,
    name: 'Pagoda Resorts',
    category: 'Resort',
    location: 'Alleppey, Kerala',
    images: [pic(37610710), pic(14025909)],
    rating: 4.8,
    price: 9500,
    amenities: ['Pool', 'Spa', 'Multiple Restaurants', 'Water Sports'],
    description: 'Luxury backwater resort with world-class facilities.',
  },
  {
    id: 8,
    name: 'Blooms Resort',
    category: 'Resort',
    location: 'Wayanad, Kerala',
    images: [pic(37530964), pic(30816307)],
    rating: 4.7,
    price: 8700,
    amenities: ['Infinity Pool', 'Spa', 'Adventure Sports', 'Wildlife Safari'],
    description: 'Premium resort surrounded by lush protected forest.',
  },
  {
    id: 9,
    name: 'Country Club Kovalam',
    category: 'Resort',
    location: 'Kovalam, Kerala',
    images: [pic(6821435), pic(26569523)],
    rating: 4.9,
    price: 11200,
    amenities: ['Beach Access', 'Spa', 'Multiple Restaurants', 'Yoga Center'],
    description: 'Beachfront luxury with an Ayurvedic wellness centre.',
  },
];

export const staysByCategory = (category: StayCategory) =>
  stays.filter((s) => s.category === category);

export type StateName = 'Kerala' | 'Karnataka' | 'Tamil Nadu';

export type PackageCategory =
  | 'south-india'
  | 'group'
  | 'honeymoon'
  | 'goa';

export type StayCategory = '2 Star' | '3 Star' | 'Resort';

export interface Destination {
  id: number;
  slug: string;
  name: string;
  state: StateName;
  image: string;
  description: string;
  bestTime: string;
  tag: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

export interface TourPackage {
  id: number;
  slug: string;
  name: string;
  region: string;
  shortDescription: string;
  images: string[];
  days: number;
  nights: number;
  price: number;
  rating: number;
  reviewCount: number;
  groupSize: string;
  category: PackageCategory[];
  tags: string[];
  featured: boolean;
  highlights: string[];
  culture: string;
  popularDestinations: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
}

export interface Stay {
  id: number;
  name: string;
  category: StayCategory;
  location: string;
  images: string[];
  rating: number;
  price: number;
  amenities: string[];
  description: string;
}

export interface Experience {
  id: number;
  name: string;
  image: string;
  description: string;
  category: 'Celebration' | 'Adventure' | 'Dining' | 'Photography';
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  initials: string;
  rating: number;
  text: string;
  trip: string;
  date: string;
  /** Photograph from the trip itself — not a portrait of the reviewer. */
  image: string;
  /** Place label shown on the photo. */
  place: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  to: string;
  children?: { label: string; to: string; description?: string }[];
}

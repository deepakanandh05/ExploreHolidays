import type { Testimonial } from '../types';

// PLACEHOLDER reviews — replace with the client's real ones before launch.
//
// `image` is a photograph *from the trip*, not a portrait of the reviewer, and
// `initials` still stands in for a face. That distinction matters: these are
// real, identifiable customers in the company's own photos, and the review text
// beside them is invented. Keep it that way until the real reviews land.
export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Ananya Ravi',
    location: 'Trichy',
    initials: 'AR',
    rating: 5,
    text: 'Twelve of us went to Munnar and it worked out cheaper per head than anything else we were quoted. Pick-up from the station was on time and the hotel was better than we expected for the price.',
    trip: 'Munnar Getaway',
    date: 'March 2026',
    image: '/gallery/wp8.jpg',
    place: 'Munnar',
  },
  {
    id: 2,
    name: 'Karthik Menon',
    location: 'Chennai',
    initials: 'KM',
    rating: 5,
    text: 'The houseboat night in Alleppey was the highlight. Food on board was unlimited and genuinely good, and the village walk the next morning was not something we would have found on our own.',
    trip: 'Alleppey Backwaters',
    date: 'February 2026',
    image: '/gallery/wp6.jpg',
    place: 'Alleppey',
  },
  {
    id: 3,
    name: 'Pradeep Kumar',
    location: 'Ariyalur',
    initials: 'PK',
    rating: 5,
    text: 'Coorg with a group of fifteen. Everything was organised — coffee estate, Abbey Falls, rafting — and the driver knew the roads properly. No hidden charges at the end, which is rare.',
    trip: 'Coorg Coffee Trail',
    date: 'January 2026',
    image: '/gallery/wp2.jpg',
    place: 'Coorg',
  },
  {
    id: 4,
    name: 'Divya Shankar',
    location: 'Cuddalore',
    initials: 'DS',
    rating: 5,
    text: 'We took the couple package to Varkala. Private car throughout, quiet hotel on the cliff, and they arranged the massage without us chasing. Worth the higher per-head rate for two people.',
    trip: 'Varkala Couple Retreat',
    date: 'December 2025',
    image: '/gallery/wp9.jpg',
    place: 'Varkala',
  },
  {
    id: 5,
    name: 'Rahul Nair',
    location: 'Vriddhachalam',
    initials: 'RN',
    rating: 4,
    text: 'Wayanad was excellent — the safari and Chembra trek were well timed and the guide knew the forest. Only note is that day three ran long; otherwise no complaints.',
    trip: 'Wayanad Wildlife',
    date: 'November 2025',
    image: '/gallery/wp10.jpg',
    place: 'Wayanad',
  },
  {
    id: 6,
    name: 'Meera Iyer',
    location: 'Thanjavur',
    initials: 'MI',
    rating: 5,
    text: 'Took our parents to Ooty and Kodaikanal. The pace was judged well for them and the toy train was booked in advance so we did not queue at all. Small thing, but it made the day.',
    trip: 'Ooty & Kodaikanal',
    date: 'October 2025',
    image: '/gallery/wp7.jpg',
    place: 'Ooty',
  },
  {
    id: 7,
    name: 'Vignesh Balaji',
    location: 'Perambalur',
    initials: 'VB',
    rating: 5,
    text: 'Ran our college batch of eighty through Greentree. Budget per head was agreed upfront and they stuck to it. Staff rooming was kept separate as asked and a coordinator travelled with us.',
    trip: 'College & Institutional Tour',
    date: 'September 2025',
    image: '/gallery/wp1.jpg',
    place: 'Kodaikanal',
  },
  {
    id: 8,
    name: 'Sneha Prasad',
    location: 'Salem',
    initials: 'SP',
    rating: 5,
    text: 'Booked the Goa promotional package. For the price it was hard to fault — decent hotel, the cruise was included, and the North Goa circuit covered everything we wanted to see.',
    trip: 'Goa Special · 3D/2N',
    date: 'August 2025',
    image: '/gallery/wp3.jpg',
    place: 'Goa',
  },
  {
    id: 9,
    name: 'Arjun Thomas',
    location: 'Madurai',
    initials: 'AT',
    rating: 4,
    text: 'Kanyakumari and Rameswaram over four days. A lot of driving, but they were upfront about that and broke it up sensibly. Sunrise at the tip was worth the early start.',
    trip: 'Kanyakumari & Rameswaram',
    date: 'July 2025',
    image: '/gallery/wp4.jpg',
    place: 'Kanyakumari',
  },
];

export const averageRating =
  Math.round(
    (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length) *
      10
  ) / 10;

export const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => ({
  star,
  count: testimonials.filter((t) => t.rating === star).length,
}));

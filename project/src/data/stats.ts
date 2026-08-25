import type { Faq, Stat } from '../types';

/**
 * Every figure here is derived from what the company actually told us —
 * destinations covered, states, office hours, year founded. Nothing invented.
 */
export const stats: Stat[] = [
  { value: 21, suffix: '+', label: 'Destinations covered' },
  { value: 3, suffix: '', label: 'States across South India' },
  { value: 24, suffix: '/7', label: 'Office hours' },
  { value: 2018, suffix: '', label: 'Operating since' },
];

export const trustMarkers = [
  {
    title: 'Budget kept low by design',
    body: 'Pricing is tiered by group size, so the bigger your group the less each person pays. The standard tier starts at ₹3,239 a head.',
  },
  {
    title: 'Everything bundled in',
    body: 'Railway pick-up and drop, breakfast and dinner daily, hotel rooms, sightseeing fees, driver bata, tolls and parking — all inside the quoted price.',
  },
  {
    title: 'Built around your group',
    body: 'FIT packages shaped to what you actually want to see, whether that is a college batch of eighty or a family of four.',
  },
];

export const milestones = [
  {
    year: '2018',
    title: 'Started in Ariyalur',
    body: 'Set up as a tour operator running budget group trips into Kerala from central Tamil Nadu.',
  },
  {
    year: '2020',
    title: 'Group tiers introduced',
    body: 'Moved to headcount-based pricing so larger groups genuinely paid less per person.',
  },
  {
    year: '2022',
    title: 'Karnataka added',
    body: 'Coorg, Chikkamagalur and Dandeli joined the routes, alongside our own transport arrangements.',
  },
  {
    year: '2025',
    title: 'Goa desk',
    body: 'Launched a dedicated Goa operation with its own promotional 3D/2N package.',
  },
  {
    year: '2026',
    title: 'Greentree Holidays',
    body: 'Rebranded as Greentree Holidays, running everything from the office at Sendurai, Ariyalur.',
  },
];

export const faqs: Faq[] = [
  {
    question: 'Why does the price change with group size?',
    answer:
      'Because transport and guide costs are shared. Seven or more people is our standard tier and starts at ₹3,239 per head. Four to six starts at ₹4,399, and one to three — where you get a private vehicle — starts at ₹5,499.',
  },
  {
    question: 'What is included in the package price?',
    answer:
      'Pick-up and drop from the nearest railway station, daily unlimited buffet breakfast and dinner, standard or 3-star hotel rooms, local sightseeing entry fees, driver allowance, highway tolls and parking. Jeep safaris are included on routes where the terrain needs them.',
  },
  {
    question: 'What is not included?',
    answer:
      'Train or air fare to the starting point, lunch, personal expenses, and any entry fee not listed on the itinerary. We put the full inclusions list in writing before you pay anything.',
  },
  {
    question: 'Do you pick us up from the railway station?',
    answer:
      'Yes — transit pick-up and drop from the closest railway station is part of every package. Tell us your train and arrival time and we will have a vehicle waiting.',
  },
  {
    question: 'Are the rooms air-conditioned?',
    answer:
      'On specific routes, yes. Hill stations like Munnar, Ooty and Kodaikanal are cool enough that most properties there do not have or need AC. We will tell you which applies to your route before you book.',
  },
  {
    question: 'Can you customise the itinerary?',
    answer:
      'Almost every trip we run is modified in some way. Send us the package closest to what you want along with your dates and headcount, and we will send back a revised plan and price.',
  },
  {
    question: 'Do you handle college and corporate groups?',
    answer:
      'Yes — student batches, friend groups and corporate teams are a large part of what we do. We agree a per-head budget upfront, arrange coach transport, and send a coordinator with larger groups.',
  },
  {
    question: 'How far in advance should we book?',
    answer:
      'For peak season — October through February, plus the April–May summer window in the hill stations — six to eight weeks is comfortable. Outside those months two to three weeks is usually enough.',
  },
  {
    question: 'Do you arrange transport separately?',
    answer:
      'We do. Rental cars, cabs and local jeeps can be booked on their own if you already have your stay sorted and just need movement between sites.',
  },
];

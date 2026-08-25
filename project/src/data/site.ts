import type { NavItem } from '../types';

export const site = {
  name: 'Greentree Holidays',
  shortName: 'Greentree',
  tagline: 'Explore · Relax · Reconnect',
  businessType: 'Tour Operator & Travel Agency',
  specialty:
    'Budget-friendly, customizable group and family tours across South India',
  blurb:
    'A tour operator based in Ariyalur, planning budget-friendly, fully customizable group and family holidays across Kerala, Karnataka and Tamil Nadu.',
  established: 2018,

  phone: '+91 97915 81708',
  phoneHref: 'tel:+919791581708',
  phoneAlt: '+91 82204 88983',
  phoneAltHref: 'tel:+918220488983',
  phoneAltLabel: 'Goa bookings',
  whatsapp: '919791581708',

  /** Single office. Phone and WhatsApp are the only other ways in — there is
      no public email address, so nothing on the site should offer one. */
  office: {
    name: 'Ariyalur',
    lines: [
      '753H CH5, KK Nagar',
      'Udayarpalayam Anakarai Main Road',
      'Sendurai (PO & TK)',
      'Ariyalur (DT) – 621714, Tamil Nadu',
    ],
    hours: 'Open 24 hours',
    /** Geocoded via OpenStreetMap Nominatim for the 621714 PIN. */
    lat: 11.2538986,
    lon: 79.1771548,
  },

  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/greentree_holidays' },
  ],
};

/**
 * Office map embed — OpenStreetMap, not Google.
 *
 * `google.com/maps?q=...&output=embed` is dead: it now answers 404 *and* sends
 * `X-Frame-Options: SAMEORIGIN`, so no site but Google's own can frame it. That
 * is what put a browser error page in the footer and contact page. Google's
 * supported replacement is the Maps Embed API, which needs a billed API key;
 * OSM needs nothing and is free to frame.
 *
 * `mapLink` still sends people to Google Maps for directions — that is a
 * top-level navigation, which Google allows.
 */
const bbox = (d: number) =>
  [site.office.lon - d, site.office.lat - d * 0.6, site.office.lon + d, site.office.lat + d * 0.6].join(',');

export const mapEmbed =
  `https://www.openstreetmap.org/export/embed.html?bbox=${bbox(0.012)}` +
  `&layer=mapnik&marker=${site.office.lat},${site.office.lon}`;

export const mapLink =
  `https://www.google.com/maps/search/?api=1&query=${site.office.lat},${site.office.lon}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Packages', to: '/packages' },
  // Hidden from the nav for now. The /stay route and page are untouched —
  // uncomment this line to put the tab back.
  // { label: 'Stays', to: '/stay' },
  { label: 'Experiences', to: '/experiences' },
  // Hidden from the nav for now, same as Stays above. The /reviews route and
  // page are untouched — uncomment this line to put the tab back.
  // { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
];

export const footerLinks = {
  explore: [
    { label: 'Destinations', to: '/destinations' },
    { label: 'All Packages', to: '/packages' },
    { label: 'Stays', to: '/stay' },
    { label: 'Experiences', to: '/experiences' },
  ],
  company: [
    { label: 'About Us', to: '/about' },
    { label: 'Reviews', to: '/reviews' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Contact', to: '/contact' },
  ],
  journeys: [
    { label: 'Group & College Tours', to: '/group-tours' },
    { label: 'Couples & Honeymoon', to: '/honeymoon' },
    { label: 'Goa Special', to: '/goa' },
  ],
};

/** What the company actually sells. */
export const services = [
  {
    title: 'Custom holiday packages',
    body: 'FIT packages built around your choices rather than a fixed departure — you pick the pace, the stops and the standard of stay.',
  },
  {
    title: 'Group & institutional travel',
    body: 'Large group tours, college and school trips, friend groups and corporate teams, priced to keep the per-head cost down.',
  },
  {
    title: 'Destination management',
    body: 'Ground handling for domestic bookings and select outbound trips, including our Goa operation.',
  },
  {
    title: 'Transport management',
    body: 'Rental cars, cabs and local jeeps arranged so movement between sites is one less thing to think about.',
  },
  {
    title: 'Accommodation booking',
    body: 'Standard and 3-star hotel rooms bundled into the package, with AC variants on the routes that offer them.',
  },
];

/** Group-size pricing tiers — the smaller the group, the higher the per-head. */
export const pricingTiers = [
  {
    name: 'Standard group',
    size: 'Minimum 7 people',
    from: 3239,
    note: 'Our best per-head rate. Built for college groups, friend circles and extended families.',
    featured: true,
  },
  {
    name: 'Small group',
    size: '4 – 6 people',
    from: 4399,
    note: 'Same itineraries, smaller vehicle, more flexibility on timings.',
    featured: false,
  },
  {
    name: 'Private / couple',
    size: '1 – 3 people',
    from: 5499,
    note: 'A private vehicle and a schedule that is entirely yours.',
    featured: false,
  },
  {
    name: 'Goa special · 3D/2N',
    size: 'B2B / limited booking',
    from: 3800,
    note: 'A promotional Goa package run through our Goa desk.',
    featured: false,
  },
];

/** Applies to every package unless the itinerary says otherwise. */
export const standardInclusions = [
  'Pick-up and drop from the nearest railway station',
  'Daily meals — unlimited buffet breakfast and dinner',
  'Standard or 3-star hotel rooms (AC variants on select routes)',
  'Local sightseeing entry fees',
  'Driver allowance (bata), highway tolls and parking',
  'Jeep safaris on terrain routes where required',
];

export const standardExclusions = [
  'Train and air fare to the starting point',
  'Lunch and personal expenses',
  'Entry fees not listed in the itinerary',
  'Travel insurance',
  'Anything not listed under inclusions',
];

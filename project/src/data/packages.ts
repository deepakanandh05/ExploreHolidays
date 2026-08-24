import type { PackageCategory, TourPackage } from '../types';
import { standardExclusions, standardInclusions } from './site';

/**
 * Prices are the "from" rate at the standard group tier (7+ people).
 * Smaller groups pay more per head — see `pricingTiers` in site.ts.
 */
export const packages: TourPackage[] = [
  {
    id: 1,
    slug: 'munnar-getaway',
    name: 'Munnar Getaway',
    region: 'Munnar, Kerala',
    shortDescription:
      'Tea gardens, Top Station at sunrise and the high range at an unhurried pace.',
    images: [
      'https://i.pinimg.com/1200x/5c/b5/50/5cb550a6daf2350a9faac45d29f15ca6.jpg',
      'https://i.pinimg.com/1200x/8e/5c/23/8e5c23612699a41561772b5b83f4e72a.jpg',
      'https://i.pinimg.com/1200x/a8/d5/0b/a8d50bb91d2304532c963465b3a19936.jpg',
    ],
    days: 3,
    nights: 2,
    price: 3239,
    rating: 4.8,
    reviewCount: 126,
    groupSize: '7+ people',
    category: ['south-india', 'group'],
    tags: ['Hill Station', 'Tea Estates', 'Budget'],
    featured: true,
    highlights: [
      'Tea plantation and museum tour',
      'Sunrise at Top Station',
      'Mattupetty Dam and Echo Point',
      'Spice garden visit',
    ],
    culture:
      'Munnar sits in the Western Ghats at around 1,600 metres, surrounded by tea plantations first laid out in the late nineteenth century. It is also the gateway to Eravikulam National Park, home to the Nilgiri tahr, and to Anamudi — the highest peak in South India.',
    popularDestinations: [
      'Top Station',
      'Mattupetty Dam',
      'Echo Point',
      'Tea Museum',
      'Eravikulam National Park',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival and local sightseeing',
        activities: [
          'Pick-up from Aluva / Ernakulam railway station',
          'Drive to Munnar via Cheeyappara waterfalls',
          'Check-in and Tea Museum visit',
          'Dinner at the hotel',
        ],
      },
      {
        day: 2,
        title: 'The high range',
        activities: [
          'Early drive to Top Station for sunrise',
          'Mattupetty Dam and boating',
          'Echo Point and Kundala Lake',
          'Spice garden tour on the way back',
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          'Eravikulam National Park',
          'Shopping for tea, spices and homemade chocolate',
          'Drop at the railway station',
        ],
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
  },
  {
    id: 2,
    slug: 'alleppey-backwaters',
    name: 'Alleppey Backwaters',
    region: 'Alleppey, Kerala',
    shortDescription:
      'A houseboat night on the Vembanad canals, with village walks and food cooked on board.',
    images: [
      'https://i.pinimg.com/1200x/62/06/a7/6206a783955bb85b66b12b3c359c7846.jpg',
      'https://i.pinimg.com/1200x/ef/20/b1/ef20b1e840bbb7d5872355800a99ffbf.jpg',
      'https://i.pinimg.com/736x/f5/f2/01/f5f20125a273a227b9c83ffc93139c27.jpg',
    ],
    days: 3,
    nights: 2,
    price: 3499,
    rating: 4.9,
    reviewCount: 184,
    groupSize: '7+ people',
    category: ['south-india', 'group', 'honeymoon'],
    tags: ['Backwaters', 'Houseboat', 'Budget'],
    featured: true,
    highlights: [
      'Houseboat cruise on Vembanad Lake',
      'Village and coir-making walk',
      'Traditional Kerala meals on board',
      'Marari beach visit',
    ],
    culture:
      'Alappuzha sits on a network of lagoons, canals and paddy fields reclaimed below sea level. The kettuvallam houseboats were originally rice barges; converting them for travellers is what turned the backwaters into Kerala’s best-known landscape.',
    popularDestinations: [
      'Vembanad Lake',
      'Marari Beach',
      'Pathiramanal Island',
      'Alleppey Beach',
      'Krishnapuram Palace',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival and houseboat',
        activities: [
          'Pick-up from Alleppey railway station',
          'Houseboat boarding and welcome lunch',
          'Afternoon cruise through the canals',
          'Overnight on board',
        ],
      },
      {
        day: 2,
        title: 'Village life',
        activities: [
          'Sunrise on Vembanad Lake',
          'Village walk and coir-making demonstration',
          'Check-in to hotel',
          'Evening at Alleppey beach',
        ],
      },
      {
        day: 3,
        title: 'Beach and departure',
        activities: [
          'Marari beach morning',
          'Shopping for local handicrafts',
          'Drop at the railway station',
        ],
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
  },
  {
    id: 3,
    slug: 'coorg-coffee-trail',
    name: 'Coorg Coffee Trail',
    region: 'Coorg, Karnataka',
    shortDescription:
      'Coffee estates, Abbey Falls and Kodava food — our most-booked group route.',
    images: [
      'https://i.pinimg.com/1200x/c3/d2/d9/c3d2d90a3f6a07ce774744840aedc7a1.jpg',
      'https://i.pinimg.com/1200x/47/4c/08/474c08520cf1aadaa6ae631598bcc347.jpg',
      'https://i.pinimg.com/736x/ae/bc/b1/aebcb1b880ec93d197f6bef8ead34707.jpg',
    ],
    days: 3,
    nights: 2,
    price: 3299,
    rating: 4.7,
    reviewCount: 98,
    groupSize: '7+ people',
    category: ['south-india', 'group'],
    tags: ['Plantations', 'Adventure', 'Budget'],
    featured: true,
    highlights: [
      'Coffee plantation walk and tasting',
      'Abbey Falls and Raja’s Seat',
      'Dubare elephant camp',
      'River rafting at Barapole',
    ],
    culture:
      'Kodagu — Coorg — is coffee country in the Western Ghats, with a distinct Kodava culture, cuisine and martial tradition. Harvest season, roughly November to January, is when the estates are at their best and also when they book out first.',
    popularDestinations: [
      'Abbey Falls',
      'Raja’s Seat',
      'Dubare Elephant Camp',
      'Madikeri Fort',
      'Barapole River',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival and plantation',
        activities: [
          'Pick-up from Mysore railway station',
          'Drive to Madikeri and check-in',
          'Coffee plantation tour and tasting',
          'Sunset at Raja’s Seat',
        ],
      },
      {
        day: 2,
        title: 'Falls and river',
        activities: [
          'Abbey Falls in the morning',
          'Dubare elephant camp',
          'River rafting at Barapole',
          'Kodava dinner',
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          'Madikeri Fort and Omkareshwara temple',
          'Shopping for coffee, honey and spices',
          'Drop at the railway station',
        ],
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
  },
  {
    id: 4,
    slug: 'ooty-kodaikanal',
    name: 'Ooty & Kodaikanal',
    region: 'Nilgiris, Tamil Nadu',
    shortDescription:
      'Two hill stations in one run — the toy train, botanical gardens and Kodai lake.',
    images: [
      'https://i.pinimg.com/1200x/71/1a/b0/711ab002518de453eccb1d4c6a7d3f1a.jpg',
      'https://i.pinimg.com/1200x/0c/de/d9/0cded9eccbc4da2f1a61de6248f187ad.jpg',
      'https://i.pinimg.com/1200x/da/cb/91/dacb91131592ba255ce7f49ef6626c51.jpg',
    ],
    days: 4,
    nights: 3,
    price: 4399,
    rating: 4.6,
    reviewCount: 143,
    groupSize: '7+ people',
    category: ['south-india', 'group'],
    tags: ['Hill Station', 'Family', 'Budget'],
    featured: true,
    highlights: [
      'Nilgiri Mountain Railway toy train',
      'Botanical Gardens and Doddabetta',
      'Kodaikanal lake boating',
      'Pillar Rocks and pine forest',
    ],
    culture:
      'Ooty and Kodaikanal were both laid out as British hill stations in the nineteenth century, and both still run on that plan — a lake at the centre, gardens around it, and tea or eucalyptus on the slopes beyond.',
    popularDestinations: [
      'Botanical Gardens',
      'Doddabetta Peak',
      'Kodai Lake',
      'Pillar Rocks',
      'Coonoor',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Ooty',
        activities: [
          'Pick-up from Mettupalayam railway station',
          'Nilgiri Mountain Railway to Ooty',
          'Check-in and Botanical Gardens',
        ],
      },
      {
        day: 2,
        title: 'Ooty and Coonoor',
        activities: [
          'Doddabetta Peak',
          'Tea factory and Sim’s Park, Coonoor',
          'Lamb’s Rock and Dolphin’s Nose',
        ],
      },
      {
        day: 3,
        title: 'Drive to Kodaikanal',
        activities: [
          'Scenic drive across the Nilgiris',
          'Kodai Lake boating and cycling',
          'Evening at the main bazaar',
        ],
      },
      {
        day: 4,
        title: 'Kodai and departure',
        activities: [
          'Pillar Rocks and Green Valley View',
          'Pine forest and Bear Shola Falls',
          'Drop at the railway station',
        ],
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
  },
  {
    id: 5,
    slug: 'wayanad-wildlife',
    name: 'Wayanad Wildlife',
    region: 'Wayanad, Kerala',
    shortDescription:
      'Safari at first light, Edakkal caves, waterfalls and a peak trek that earns its view.',
    images: [
      'https://i.pinimg.com/1200x/13/d1/e5/13d1e5e742c59f83fcf9f28b9f47ac4a.jpg',
      'https://i.pinimg.com/1200x/c1/7a/72/c17a7204d4faa7f75c8a2d75095b5c46.jpg',
      'https://i.pinimg.com/1200x/db/74/39/db7439422d258fdc0b914458d11e09c0.jpg',
    ],
    days: 4,
    nights: 3,
    price: 4599,
    rating: 4.8,
    reviewCount: 111,
    groupSize: '7+ people',
    category: ['south-india', 'group'],
    tags: ['Wildlife', 'Trekking', 'Adventure'],
    featured: true,
    highlights: [
      'Wildlife sanctuary jeep safari',
      'Edakkal caves and rock art',
      'Soochipara falls trek',
      'Chembra Peak and the heart lake',
    ],
    culture:
      'Wayanad sits high on the Kerala side of the Ghats, bordering Bandipur and Mudumalai. Elephants move through the whole corridor, and the district also holds prehistoric rock carvings at Edakkal, cut long before anything else on this itinerary was built.',
    popularDestinations: [
      'Edakkal Caves',
      'Soochipara Falls',
      'Banasura Sagar Dam',
      'Chembra Peak',
      'Wayanad Wildlife Sanctuary',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival and caves',
        activities: [
          'Pick-up from Kozhikode railway station',
          'Drive up the ghat road to Wayanad',
          'Edakkal caves and rock art',
        ],
      },
      {
        day: 2,
        title: 'Safari day',
        activities: [
          'Early morning jeep safari',
          'Bamboo rafting',
          'Spice plantation tour',
        ],
      },
      {
        day: 3,
        title: 'Falls and dam',
        activities: [
          'Soochipara Falls trek',
          'Banasura Sagar Dam and speedboat',
          'Evening at the resort',
        ],
      },
      {
        day: 4,
        title: 'Peak and departure',
        activities: [
          'Chembra Peak trek to the heart-shaped lake',
          'Shopping for spices and coffee',
          'Drop at the railway station',
        ],
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
  },
  {
    id: 6,
    slug: 'vagamon-thekkady',
    name: 'Vagamon & Thekkady',
    region: 'Idukki, Kerala',
    shortDescription:
      'Open meadows, pine forest and Periyar lake — the quiet alternative to Munnar.',
    images: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Vagamon_meadows.JPG?width=1024',
      'https://i.pinimg.com/736x/a6/88/35/a68835737f00b554d543f47e9a3e4ba5.jpg',
      'https://i.pinimg.com/1200x/b9/74/0a/b9740a34ba67edb133591cb297723efa.jpg',
    ],
    days: 3,
    nights: 2,
    price: 3399,
    rating: 4.6,
    reviewCount: 64,
    groupSize: '7+ people',
    category: ['south-india', 'group'],
    tags: ['Hill Station', 'Plantations', 'Budget'],
    featured: false,
    highlights: [
      'Vagamon meadows and pine forest',
      'Paragliding (weather permitting)',
      'Periyar lake boat ride',
      'Spice plantation walk',
    ],
    culture:
      'Vagamon is a set of grass hills and pine plantations on the Idukki–Kottayam border, still far less visited than Munnar. Thekkady, two hours on, is the entry point to Periyar Tiger Reserve and the spice country around it.',
    popularDestinations: [
      'Vagamon Meadows',
      'Pine Forest',
      'Thangalpara',
      'Periyar Lake',
      'Kumily Spice Market',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Vagamon',
        activities: [
          'Pick-up from Kottayam railway station',
          'Drive to Vagamon and check-in',
          'Meadows and pine forest at sunset',
        ],
      },
      {
        day: 2,
        title: 'Vagamon to Thekkady',
        activities: [
          'Suicide Point and Thangalpara',
          'Drive to Thekkady',
          'Spice plantation tour and Kumily market',
        ],
      },
      {
        day: 3,
        title: 'Periyar and departure',
        activities: [
          'Early Periyar lake boat ride',
          'Bamboo rafting (optional)',
          'Drop at the railway station',
        ],
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
  },
  {
    id: 7,
    slug: 'varkala-couple-retreat',
    name: 'Varkala Couple Retreat',
    region: 'Varkala, Kerala',
    shortDescription:
      'Cliff-top sunsets, a quiet beach and an unhurried three days for two.',
    images: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Varkala_Beach,_Varkala,_Kerala.jpg?width=1024',
      'https://i.pinimg.com/1200x/2a/a8/30/2aa83095dcfcf05d84968f6494e02311.jpg',
      'https://i.pinimg.com/1200x/66/a9/81/66a981abef843afdf2a5aa782c12c08e.jpg',
    ],
    days: 3,
    nights: 2,
    price: 5499,
    rating: 4.9,
    reviewCount: 74,
    groupSize: '1 – 3 people',
    category: ['honeymoon'],
    tags: ['Beach', 'Couples', 'Private'],
    featured: true,
    highlights: [
      'Cliff-top sunset every evening',
      'Private vehicle throughout',
      'Ayurvedic massage session',
      'Kappil backwater and beach day',
    ],
    culture:
      'Varkala is built along a red laterite cliff that drops straight to the Arabian Sea — the only formation like it on the Kerala coast. The cliff path, the beach below and the Janardanaswamy temple have made it a slower, smaller alternative to Kovalam.',
    popularDestinations: [
      'Varkala Cliff',
      'Papanasam Beach',
      'Kappil Backwaters',
      'Janardanaswamy Temple',
      'Anjengo Fort',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival and the cliff',
        activities: [
          'Pick-up from Varkala railway station',
          'Check-in to a sea-facing room',
          'Sunset from the north cliff',
        ],
      },
      {
        day: 2,
        title: 'Beach and backwater',
        activities: [
          'Morning on Papanasam beach',
          'Kappil backwater boat ride',
          'Couples Ayurvedic massage',
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          'Slow breakfast',
          'Janardanaswamy temple visit',
          'Drop at the railway station',
        ],
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
  },
  {
    id: 8,
    slug: 'goa-special-3d2n',
    name: 'Goa Special · 3D/2N',
    region: 'North & South Goa',
    shortDescription:
      'Our promotional Goa run — beaches, old quarter and a night cruise, at a fixed low rate.',
    images: [
      'https://i.pinimg.com/1200x/66/a9/81/66a981abef843afdf2a5aa782c12c08e.jpg',
      'https://i.pinimg.com/1200x/2a/a8/30/2aa83095dcfcf05d84968f6494e02311.jpg',
      'https://i.pinimg.com/1200x/37/ea/24/37ea24ade5b606ce71e939509a6f88be.jpg',
    ],
    days: 3,
    nights: 2,
    price: 3800,
    rating: 4.6,
    reviewCount: 38,
    groupSize: 'B2B / limited booking',
    category: ['goa', 'group'],
    tags: ['Beach', 'Promotional', 'Budget'],
    featured: true,
    highlights: [
      'North Goa beach circuit',
      'Old Goa churches and Panjim',
      'Mandovi river sunset cruise',
      'Fixed promotional rate',
    ],
    culture:
      'Goa splits neatly in two: the north is beaches, markets and nightlife around Calangute and Baga, the south is quieter sand and the Portuguese churches of Old Goa. A three-day run covers one properly and samples the other.',
    popularDestinations: [
      'Calangute & Baga',
      'Fort Aguada',
      'Old Goa Churches',
      'Panjim Latin Quarter',
      'Mandovi River',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival and North Goa',
        activities: [
          'Pick-up from Madgaon railway station',
          'Check-in and Calangute / Baga beaches',
          'Evening at Anjuna',
        ],
      },
      {
        day: 2,
        title: 'Old Goa and the river',
        activities: [
          'Basilica of Bom Jesus and Se Cathedral',
          'Panjim Latin Quarter walk',
          'Mandovi sunset cruise',
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          'Fort Aguada',
          'Shopping at Mapusa market',
          'Drop at the railway station',
        ],
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
  },
  {
    id: 9,
    slug: 'college-group-tour',
    name: 'College & Institutional Tour',
    region: 'Route built to order',
    shortDescription:
      'Built for student batches — fixed budget per head, coordinated transport, staff briefed.',
    images: [
      'https://i.pinimg.com/736x/46/e2/d9/46e2d9363ede5ae20e6ae08707aced3b.jpg',
      'https://i.pinimg.com/736x/d2/b8/15/d2b81568c49658bf0244696360de60a9.jpg',
      'https://i.pinimg.com/1200x/40/d8/c7/40d8c72bb56ec9eca7083a5d8e1d41e6.jpg',
    ],
    days: 3,
    nights: 2,
    price: 3239,
    rating: 4.7,
    reviewCount: 92,
    groupSize: '20 – 200 people',
    category: ['group', 'south-india'],
    tags: ['Institutional', 'Students', 'Budget'],
    featured: false,
    highlights: [
      'Per-head budget agreed upfront',
      'Coach transport with verified drivers',
      'Separate staff and student rooming',
      'Coordinator travelling with the group',
    ],
    culture:
      'Student batches need different planning to families — headcounts change late, budgets are fixed by the institution, and someone has to be accountable for the group at every point. We run these routes to a written schedule that the college keeps a copy of.',
    popularDestinations: [
      'Coorg',
      'Ooty',
      'Wayanad',
      'Dandeli',
      'Chikkamagalur',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Departure and arrival',
        activities: [
          'Coach pick-up from campus or railway station',
          'Check-in and room allocation',
          'Orientation and evening activity',
        ],
      },
      {
        day: 2,
        title: 'Full sightseeing day',
        activities: [
          'Main sightseeing circuit for the chosen route',
          'Adventure activity where the terrain allows',
          'Campfire or DJ evening',
        ],
      },
      {
        day: 3,
        title: 'Return',
        activities: [
          'Remaining viewpoints',
          'Group photograph and shopping stop',
          'Coach back to campus',
        ],
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
  },
  {
    id: 10,
    slug: 'kanyakumari-rameswaram',
    name: 'Kanyakumari & Rameswaram',
    region: 'Coastal Tamil Nadu',
    shortDescription:
      'The southern tip and the pilgrim island — sunrise, sea and the Pamban crossing.',
    images: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Vivekananda_Rock_Memorial,_Kanyakumari.jpg?width=1024',
      'https://i.pinimg.com/1200x/b7/4c/0c/b74c0c83eaaadd8e32bcf86c98fb914c.jpg',
      'https://i.pinimg.com/1200x/27/1c/b1/271cb1ef524f3c6ddc8000b6e5d9775d.jpg',
    ],
    days: 4,
    nights: 3,
    price: 4499,
    rating: 4.5,
    reviewCount: 57,
    groupSize: '7+ people',
    category: ['south-india', 'group'],
    tags: ['Heritage', 'Coastal', 'Pilgrimage'],
    featured: false,
    highlights: [
      'Sunrise at the southern tip',
      'Vivekananda Rock and Thiruvalluvar statue',
      'Pamban bridge crossing',
      'Ramanathaswamy temple corridors',
    ],
    culture:
      'Kanyakumari is where the Bay of Bengal, the Arabian Sea and the Indian Ocean meet, and the only place in India you can watch sunrise and sunset over the sea from the same spot. Rameswaram, further up the coast, is reached across the Pamban bridge and holds one of the twelve Jyotirlinga temples.',
    popularDestinations: [
      'Vivekananda Rock Memorial',
      'Thiruvalluvar Statue',
      'Ramanathaswamy Temple',
      'Pamban Bridge',
      'Dhanushkodi',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Kanyakumari',
        activities: [
          'Pick-up from Nagercoil railway station',
          'Check-in and Gandhi Memorial',
          'Sunset over the sea',
        ],
      },
      {
        day: 2,
        title: 'The tip',
        activities: [
          'Sunrise at the confluence',
          'Ferry to Vivekananda Rock and Thiruvalluvar statue',
          'Suchindram temple',
        ],
      },
      {
        day: 3,
        title: 'Drive to Rameswaram',
        activities: [
          'Coastal drive north',
          'Pamban bridge crossing',
          'Ramanathaswamy temple evening',
        ],
      },
      {
        day: 4,
        title: 'Dhanushkodi and departure',
        activities: [
          'Dhanushkodi ghost town and the sand spit',
          'Abdul Kalam memorial',
          'Drop at the railway station',
        ],
      },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
  },
];

export const featuredPackages = packages.filter((p) => p.featured);

export const packagesByCategory = (category: PackageCategory) =>
  packages.filter((p) => p.category.includes(category));

export const getPackageBySlug = (slug?: string) =>
  packages.find((p) => p.slug === slug);

export const relatedPackages = (current: TourPackage, limit = 3) =>
  packages
    .filter(
      (p) =>
        p.id !== current.id &&
        p.category.some((c) => current.category.includes(c))
    )
    .slice(0, limit);

export const formatPrice = (value: number) =>
  `₹${value.toLocaleString('en-IN')}`;

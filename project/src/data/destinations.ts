import type { Destination, StateName } from '../types';

export const states: StateName[] = ['Kerala', 'Karnataka', 'Tamil Nadu'];

/**
 * Wikimedia Commons image by filename. Special:FilePath resolves to the right
 * thumbnail and clamps `width` to the original size — a direct /thumb/ URL
 * 404s when the requested width exceeds the source image.
 */
const wiki = (file: string, width = 1200) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=${width}`;

/** Pexels CDN by photo id — used where Commons only had a weak or tiny photo. */
const pic = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const destinations: Destination[] = [
  // ---------- Kerala ----------
  {
    id: 1,
    slug: 'munnar',
    name: 'Munnar',
    state: 'Kerala',
    image: 'https://i.pinimg.com/1200x/b9/74/0a/b9740a34ba67edb133591cb297723efa.jpg',
    description:
      'Rolling tea gardens and misty mountains. Cool all year, and the reason most first trips to Kerala start here.',
    bestTime: 'Sep – Mar',
    tag: 'Hill Station',
  },
  {
    id: 2,
    slug: 'vagamon',
    name: 'Vagamon',
    state: 'Kerala',
    image: wiki('Vagamon_meadows.JPG'),
    description:
      'Open meadows, pine forest and paragliding country. Quieter and greener than Munnar, and far less crowded.',
    bestTime: 'Aug – Mar',
    tag: 'Hill Station',
  },
  {
    id: 3,
    slug: 'wayanad',
    name: 'Wayanad',
    state: 'Kerala',
    image: 'https://i.pinimg.com/736x/7c/88/f9/7c88f9da83beb83c10a97193f9453b83.jpg',
    description:
      'Dense forest, prehistoric caves and waterfalls. The best wildlife odds in Kerala and a genuinely good peak trek.',
    bestTime: 'Oct – May',
    tag: 'Wildlife',
  },
  {
    id: 4,
    slug: 'varkala',
    name: 'Varkala',
    state: 'Kerala',
    image: wiki('Varkala_Beach,_Varkala,_Kerala.jpg'),
    description:
      'A red laterite cliff running straight down to the Arabian Sea, with a beach at the bottom and sunset from the top.',
    bestTime: 'Oct – Mar',
    tag: 'Beach',
  },
  {
    id: 5,
    slug: 'marayur',
    name: 'Marayur',
    state: 'Kerala',
    image: pic(35767974),
    description:
      'Sandalwood forest, dolmens and sugarcane country north of Munnar. Usually paired with the high range.',
    bestTime: 'Sep – Mar',
    tag: 'Heritage',
  },
  {
    id: 6,
    slug: 'alleppey',
    name: 'Alleppey',
    state: 'Kerala',
    image: 'https://i.pinimg.com/1200x/37/ea/24/37ea24ade5b606ce71e939509a6f88be.jpg',
    description:
      'The backwaters proper — houseboats, palm-lined canals and village life along the water’s edge.',
    bestTime: 'Nov – Feb',
    tag: 'Backwaters',
  },
  {
    id: 7,
    slug: 'thekkady',
    name: 'Thekkady',
    state: 'Kerala',
    image: 'https://i.pinimg.com/736x/a6/88/35/a68835737f00b554d543f47e9a3e4ba5.jpg',
    description:
      'Spice plantations and Periyar Lake. Boat rides at first light are the best chance of seeing elephants.',
    bestTime: 'Oct – Mar',
    tag: 'Plantations',
  },
  {
    id: 8,
    slug: 'kochi',
    name: 'Kochi',
    state: 'Kerala',
    image: pic(34174745),
    description:
      'Fort Kochi, Chinese fishing nets and Kathakali. The usual arrival point, and worth a day rather than an hour.',
    bestTime: 'Oct – Mar',
    tag: 'Heritage',
  },

  // ---------- Karnataka ----------
  {
    id: 9,
    slug: 'coorg',
    name: 'Coorg',
    state: 'Karnataka',
    image: 'https://i.pinimg.com/736x/46/e2/d9/46e2d9363ede5ae20e6ae08707aced3b.jpg',
    description:
      'Coffee estates, Abbey Falls and Kodava hospitality. Our most-booked destination for groups.',
    bestTime: 'Oct – Mar',
    tag: 'Plantations',
  },
  {
    id: 10,
    slug: 'chikkamagaluru',
    name: 'Chikkamagalur',
    state: 'Karnataka',
    image: 'https://i.pinimg.com/1200x/19/a0/72/19a072aab9eef61fd667760ccc46caf8.jpg',
    description:
      'Mullayanagiri, Karnataka’s highest peak, plus coffee country and some of the best trekking in the state.',
    bestTime: 'Sep – Mar',
    tag: 'Hill Station',
  },
  {
    id: 11,
    slug: 'gokarna',
    name: 'Gokarna',
    state: 'Karnataka',
    image: 'https://i.pinimg.com/1200x/66/a9/81/66a981abef843afdf2a5aa782c12c08e.jpg',
    description:
      'Temple town and a string of quiet beaches you walk between. Goa’s calmer, cheaper neighbour.',
    bestTime: 'Oct – Mar',
    tag: 'Beach',
  },
  {
    id: 12,
    slug: 'dandeli',
    name: 'Dandeli',
    state: 'Karnataka',
    image: 'https://i.pinimg.com/736x/d2/b8/15/d2b81568c49658bf0244696360de60a9.jpg',
    description:
      'White-water rafting on the Kali river and forest safaris. The adventure stop on most Karnataka circuits.',
    bestTime: 'Oct – May',
    tag: 'Adventure',
  },
  {
    id: 13,
    slug: 'mysore',
    name: 'Mysore',
    state: 'Karnataka',
    image: pic(37032417),
    description:
      'The palace, Chamundi Hill and Brindavan Gardens. Easy to combine with Coorg or Bangalore.',
    bestTime: 'Oct – Feb',
    tag: 'Heritage',
  },
  {
    id: 14,
    slug: 'bangalore',
    name: 'Bangalore',
    state: 'Karnataka',
    image: pic(30858643),
    description:
      'Where most Karnataka trips start. Gardens, breweries and the coach pickup point for Coorg and Chikkamagalur.',
    bestTime: 'Year round',
    tag: 'City',
  },
  {
    id: 15,
    slug: 'hampi',
    name: 'Hampi',
    state: 'Karnataka',
    image: 'https://i.pinimg.com/736x/c2/aa/76/c2aa76fa52c8d1128d41bfa7515dad69.jpg',
    description:
      'A UNESCO ruin field spread across a boulder landscape. Nothing else in South India looks like it.',
    bestTime: 'Nov – Feb',
    tag: 'Heritage',
  },
  {
    id: 16,
    slug: 'sakleshpur',
    name: 'Sakleshpur',
    state: 'Karnataka',
    image: wiki(
      'Places_in_western_ghat_karntataka_between_subramanya_and_sakleshpur_14.jpg'
    ),
    description:
      'Ghat country, coffee and cardamom estates, and the old railway trek. A short, easy weekend from Bangalore.',
    bestTime: 'Sep – Feb',
    tag: 'Plantations',
  },

  // ---------- Tamil Nadu ----------
  {
    id: 17,
    slug: 'ooty',
    name: 'Ooty',
    state: 'Tamil Nadu',
    image: 'https://i.pinimg.com/1200x/40/d8/c7/40d8c72bb56ec9eca7083a5d8e1d41e6.jpg',
    description:
      'Queen of the hill stations — the toy train, botanical gardens and Nilgiri tea estates.',
    bestTime: 'Oct – Jun',
    tag: 'Hill Station',
  },
  {
    id: 18,
    slug: 'kodaikanal',
    name: 'Kodaikanal',
    state: 'Tamil Nadu',
    image: 'https://i.pinimg.com/736x/34/13/52/341352ede2da3c6d40007fa898b5ecb6.jpg',
    description:
      'Star-shaped lake, pine forest and granite cliffs. Cooler and quieter than Ooty out of season.',
    bestTime: 'Oct – Jun',
    tag: 'Hill Station',
  },
  {
    id: 19,
    slug: 'yercaud',
    name: 'Yercaud',
    state: 'Tamil Nadu',
    image: wiki('Yercaud_lake.jpg'),
    description:
      'Coffee plantations and orange groves in the Shevaroy hills. The least crowded hill station on our list.',
    bestTime: 'Oct – May',
    tag: 'Plantations',
  },
  {
    id: 20,
    slug: 'rameswaram',
    name: 'Rameswaram',
    state: 'Tamil Nadu',
    image: 'https://i.pinimg.com/1200x/b7/4c/0c/b74c0c83eaaadd8e32bcf86c98fb914c.jpg',
    description:
      'A pilgrimage island reached by the Pamban bridge, with clear water and the Ramanathaswamy temple corridors.',
    bestTime: 'Oct – Apr',
    tag: 'Heritage',
  },
  {
    id: 21,
    slug: 'kanyakumari',
    name: 'Kanyakumari',
    state: 'Tamil Nadu',
    image: wiki('Vivekananda_Rock_Memorial,_Kanyakumari.jpg'),
    description:
      'The southern tip of India, where three seas meet. Worth staying overnight for the sunrise.',
    bestTime: 'Oct – Mar',
    tag: 'Heritage',
  },
];

export const destinationsByState = (state: StateName) =>
  destinations.filter((d) => d.state === state);

export const destinationTags = [
  'All',
  'Hill Station',
  'Backwaters',
  'Beach',
  'Wildlife',
  'Plantations',
  'Heritage',
  'Adventure',
  'City',
];

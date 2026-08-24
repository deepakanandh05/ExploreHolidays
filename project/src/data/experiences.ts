import type { Experience } from '../types';

export const experienceCategories = [
  'All',
  'Celebration',
  'Adventure',
  'Dining',
  'Photography',
] as const;

/**
 * Pexels CDN by photo id. These used to be scraped from blogs, a camp
 * operator's site and a stock-photo preview — most had gone dead, and the one
 * that still loaded was a 360px video thumbnail that looked soft in a card.
 *
 * Every photo with people in it is Indian, and shot in India where the source
 * allowed — the western stock crowd that replaced them first time round did
 * not look like anyone's actual trip. The campfire is Munnar and the trekkers
 * are on a Kerala ridge.
 */
const pic = (id: number, w = 1000) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const experiences: Experience[] = [
  {
    id: 1,
    name: 'DJ Camp Night',
    image: pic(8819336),
    description:
      'Dance under the stars with a professional DJ and sound system. Live music, dancing, and unforgettable night vibes in the open air.',
    category: 'Celebration',
  },
  {
    id: 2,
    name: 'Campfire Gathering',
    image: pic(35972835),
    description:
      'A traditional campfire evening with storytelling, music, and warm conversation around the crackling flames.',
    category: 'Celebration',
  },
  {
    id: 3,
    name: 'Celebration Cake Cutting',
    image: pic(19581397),
    description:
      'Special occasion celebrations with customised cakes in scenic outdoor settings. Made for birthdays and anniversaries.',
    category: 'Celebration',
  },
  {
    id: 4,
    name: 'Guided Nature Walk',
    image: pic(27328186),
    description:
      'Expert-led walks through pristine forest, learning about local flora, fauna, and the conservation work protecting them.',
    category: 'Adventure',
  },
  {
    id: 5,
    name: 'Colour Smoke Photography',
    image: pic(15196472),
    description:
      'Vibrant colour smoke sessions for striking photography against natural backdrops. Bring your own photographer or use ours.',
    category: 'Photography',
  },
  {
    id: 6,
    name: 'Candle Light Dinner',
    image: pic(30151915),
    description:
      'An intimate candlelit dining experience in a private setting, with a set gourmet menu and full ambience setup.',
    category: 'Dining',
  },
];

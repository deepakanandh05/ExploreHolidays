export interface HeroSlide {
  image: string;
  eyebrow: string;
  /** Rendered as a pull-quote, so keep it short and write it to be *said*. */
  quote: string;
  subtext: string;
  ctaLabel: string;
  ctaTo: string;
}

export const heroSlides: HeroSlide[] = [
  {
    image: 'https://images.pexels.com/photos/1287075/pexels-photo-1287075.jpeg',
    eyebrow: 'Kerala · Western Ghats',
    quote: 'The hills are quieter\nbefore seven',
    subtext:
      'Three days in Munnar from ₹3,239 a head — sunrise at Top Station and nothing you have to rush for.',
    ctaLabel: 'See the Munnar journey',
    ctaTo: '/packages/munnar-getaway',
  },
  {
    image:
      'https://images.pexels.com/photos/1144176/pexels-photo-1144176.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    eyebrow: 'Alleppey · Vembanad',
    quote: 'Three days\non moving water',
    subtext:
      'A houseboat through the canals, village walks at dusk, and food cooked on board. From ₹3,499.',
    ctaLabel: 'See the backwater journey',
    ctaTo: '/packages/alleppey-backwaters',
  },
  {
    image:
      'https://images.pexels.com/photos/1809644/pexels-photo-1809644.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    eyebrow: 'Wayanad · Western Ghats',
    quote: 'Forests that start\nwhere the road ends',
    subtext:
      'Safaris at first light, Edakkal caves, and a peak trek that earns its view. From ₹4,599.',
    ctaLabel: 'See the wildlife journey',
    ctaTo: '/packages/wayanad-wildlife',
  },
];

export const galleryImages = [
  'https://i.pinimg.com/1200x/b9/74/0a/b9740a34ba67edb133591cb297723efa.jpg',
  'https://i.pinimg.com/1200x/37/ea/24/37ea24ade5b606ce71e939509a6f88be.jpg',
  'https://i.pinimg.com/736x/46/e2/d9/46e2d9363ede5ae20e6ae08707aced3b.jpg',
  'https://i.pinimg.com/1200x/40/d8/c7/40d8c72bb56ec9eca7083a5d8e1d41e6.jpg',
  'https://i.pinimg.com/736x/7c/88/f9/7c88f9da83beb83c10a97193f9453b83.jpg',
  'https://i.pinimg.com/1200x/2a/a8/30/2aa83095dcfcf05d84968f6494e02311.jpg',
  'https://i.pinimg.com/736x/c2/aa/76/c2aa76fa52c8d1128d41bfa7515dad69.jpg',
  'https://i.pinimg.com/736x/34/13/52/341352ede2da3c6d40007fa898b5ecb6.jpg',
];

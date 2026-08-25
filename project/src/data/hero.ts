/**
 * The hero is a single statement, not a three-slide rotation.
 *
 * It went through a Pinterest embed first, which turned out to render the pin
 * as a small fixed-aspect card carrying Pinterest's Save button and the
 * pinner's attribution — nothing you can run full-bleed. This is the animated
 * GIF from `gif/` instead, re-encoded into `public/hero.gif`: the bottom 18px
 * were cropped off to remove a burned-in watermark, and all 28 frames share
 * one 128-colour palette, which is what keeps it to 1.25MB (per-frame palettes
 * defeat GIF's inter-frame compression and tripled it).
 *
 * Caveat: the source is 660x281, so it is upscaled roughly 2.7x across a
 * full-width hero. It gets away with it because the footage is soft and sits
 * under a scrim — a sharper clip at this size would not.
 */
export const hero = {
  eyebrow: 'Kerala · Western Ghats',
  /** Rendered as a pull-quote, so keep it short and write it to be *said*. */
  quote: 'The hills are quieter\nbefore seven',
  subtext:
    'Three days in Munnar from ₹3,239 a head — sunrise at Top Station and nothing you have to rush for.',
  ctaLabel: 'See the Munnar journey',
  ctaTo: '/packages/munnar-getaway',
  image: '/hero.gif',
};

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

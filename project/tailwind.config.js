/** @type {import('tailwindcss').Config} */

/**
 * Palette is derived from the ExploreKey logo — gold mountains on black.
 *
 * Canonical names are `brand` (gold), `ink` (near-black), `accent` (coral),
 * `sand`, `line`, `muted`. The legacy names below them (forest / terracotta /
 * shell / stone / slate / turmeric / moss) are ALIASES kept so existing markup
 * keeps working; they point at the same values. Prefer the canonical names in
 * new code.
 */
// Sampled from the logo's gradient: deep amber at the edges, bright
// yellow through the middle.
const brand = {
  DEFAULT: '#F5A524',
  400: '#FFD74A', // logo highlight
  600: '#DB8E0F',
  700: '#A86A08',
  50: '#FEF6E7',
};

const ink = {
  DEFAULT: '#12100E', // logo black
  800: '#1C1916',
  700: '#2A2622',
  600: '#3A342E',
  50: '#F5F1EA',
};

const accent = {
  DEFAULT: '#FF5C39', // CTAs — loud on purpose
  600: '#E8431F',
  50: '#FFEDE8',
};

const sand = '#FAF7F2';
const line = '#E8E0D4';
const muted = '#4A453D'; // darkened — the old #6B655C washed out on sand
const teal = '#12B5A0'; // cool contrast against all the warm

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand,
        ink,
        accent,
        sand,
        line,
        muted,
        teal,

        // --- legacy aliases (see note above) ---
        forest: ink,
        moss: ink[700],
        terracotta: accent,
        turmeric: brand.DEFAULT,
        shell: sand,
        stone: line,
        slate: muted,
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        /* Fraunces carries the italic. Two geometric sans faces gave the page
           no tonal contrast at all — this is the voice that breaks it up. */
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      borderRadius: {
        sm: '8px',
        md: '14px',
        lg: '22px',
        xl: '30px',
      },
      boxShadow: {
        card: '0 2px 14px rgba(18, 16, 14, 0.06)',
        'card-hover': '0 22px 48px rgba(18, 16, 14, 0.20)',
        glow: '0 0 0 4px rgba(255, 92, 57, 0.18)',
        gold: '0 10px 30px rgba(245, 165, 36, 0.28)',
      },
      letterSpacing: {
        eyebrow: '0.16em',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(26px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.12)' },
          '66%': { transform: 'translate(-25px, 20px) scale(0.94)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        kenburns: 'kenburns 9s ease-out both',
        marquee: 'marquee 28s linear infinite',
        float: 'float 6s ease-in-out infinite',
        blob: 'blob 18s ease-in-out infinite',
        shimmer: 'shimmer 2.4s linear infinite',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */

/**
 * Palette is sampled straight out of the Greentree Holidays logo — deep forest
 * wordmark, sunlit canopy, and the warm sunset behind the lighthouse.
 *
 * Canonical names are `brand` (canopy green), `ink` (forest near-black),
 * `accent` (sunset amber), `sand`, `line`, `muted`, `leaf`, `sun`. The legacy
 * names below them (forest / terracotta / shell / stone / slate / turmeric /
 * moss) are ALIASES kept so existing markup keeps working; they point at the
 * same values. Prefer the canonical names in new code.
 */
// Sampled from the logo's canopy (#347212) and the deep wordmark (#002904).
// `DEFAULT` is the workhorse: dark enough to carry white text at 5.3:1.
const brand = {
  DEFAULT: '#2F7A18',
  400: '#7FB43C', // sunlit top of the canopy
  600: '#1F5C12',
  700: '#123F0C',
  50: '#EEF6E8',
};

const ink = {
  DEFAULT: '#0A1F0E', // logo wordmark green-black
  800: '#123018',
  700: '#1B4022',
  600: '#2C5433',
  50: '#F0F5EE',
};

// The sunset behind the lighthouse. Now the *warm* note against all the green,
// which is the job the old coral was doing.
const accent = {
  DEFAULT: '#E07B1F',
  600: '#C4640F',
  50: '#FDF1E2',
};

const sand = '#F5F8F1';
const line = '#DFE7D8';
const muted = '#44503F'; // green-cast grey so body copy sits in the same family
const leaf = '#7FB43C'; // bright highlight — the tree's sunlit edge
const sun = '#F5B03C'; // logo sunset, for small warm accents
const teal = '#0E93A8'; // the lagoon — cool contrast that stays clear of green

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
        leaf,
        sun,
        teal,

        // --- legacy aliases (see note above) ---
        forest: ink,
        moss: ink[700],
        terracotta: accent,
        turmeric: sun,
        shell: sand,
        stone: line,
        slate: muted,
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        /* Headlines are Fraunces. The logo is hand-lettered and leafy; a
           geometric sans fought it. Fraunces has the same organic weight, and
           its optical-size axis keeps the serifs crisp at display sizes. */
        display: ['Fraunces', 'Georgia', 'serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        /* The logo's own brush lettering, for two or three emphasised words. */
        script: ['Yellowtail', 'Fraunces', 'cursive'],
      },
      borderRadius: {
        sm: '8px',
        md: '14px',
        lg: '22px',
        xl: '30px',
      },
      boxShadow: {
        card: '0 2px 14px rgba(10, 31, 14, 0.07)',
        'card-hover': '0 22px 48px rgba(10, 31, 14, 0.22)',
        glow: '0 0 0 4px rgba(224, 123, 31, 0.20)',
        brand: '0 10px 30px rgba(47, 122, 24, 0.30)',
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
        /* Steps, not a fade — a cursor blinks on and off. */
        caret: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        kenburns: 'kenburns 9s ease-out both',
        marquee: 'marquee 28s linear infinite',
        float: 'float 6s ease-in-out infinite',
        blob: 'blob 18s ease-in-out infinite',
        shimmer: 'shimmer 2.4s linear infinite',
        caret: 'caret 1.05s steps(1) infinite',
      },
    },
  },
  plugins: [],
};

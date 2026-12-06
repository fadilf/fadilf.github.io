/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/content/**/*.{md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Noir theme: near-black ground, warm-white type, warm greys.
        noir: {
          bg: '#0b0a09',      // page background
          panel: '#171513',   // image wells, code blocks
          raised: '#1d1b18',  // inline code, hover fills
          line: '#2e2b27',    // hairlines and borders
          strong: '#5a554d',  // stronger borders, button outlines
          text: '#f1ebe0',    // headings and primary text (warm white)
          body: '#d9d2c5',    // long-form body copy
          muted: '#bdb5a8',   // secondary text
          subtle: '#a8a196',  // dates, captions, metadata
          faint: '#8f887d',   // inactive controls, placeholders
        },
      },
      fontFamily: {
        sans: ['"Atkinson Hyperlegible Next Variable"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

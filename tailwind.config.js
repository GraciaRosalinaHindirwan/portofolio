/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        DeepSpace: '#0A1026', 
        MidnightBlue: '#142B52',
        ConstellationBlue: '#254A7A',
        MoonlightBlue: '#5D7EA8', 
        StarlightGold: '#D4B06A', 
        SoftGold: '#F0D79A',
        IvoryWhite: '#F8F6EE', 
        IndigoBlue: '#171B4A',
        CosmicPurple: '#6C4AB6',
        NebulaPink: '#E98BCB',
      },
      backgroundImage: {
        BackgroundGradient: 'linear-gradient(180deg, #0A1026 7%, #171B4A 50%)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],     // Judul
        mono: ['"JetBrains Mono"', 'monospace'],      // Subjudul / tag
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],  // Paragraf
      },
    },
  },
  plugins: [],
}